"use strict";

// Render fitted 3D Gaussian ellipsoids inside Cesium's own depth-tested translucent pass.
window.PlazaGaussianRenderer=(()=>{
  const vertex=`
    in vec2 corner;
    in float atom;
    uniform sampler2D cloud;
    out vec2 kernel;
    out vec4 tint;
    vec4 fetchAtom(int i){return texelFetch(cloud,ivec2(i%1024,i/1024),0);}
    void main(){
      int i=int(atom)*3;
      vec4 p=fetchAtom(i),a=fetchAtom(i+1),b=fetchAtom(i+2);
      vec4 eye=czm_modelView*vec4(p.xyz,1.0);
      float depth=-eye.z;
      kernel=corner*3.;
      uint rgb=uint(a.w);
      tint=vec4(vec3(float(rgb&255u),float((rgb>>8u)&255u),float((rgb>>16u)&255u))/255.,p.w);
      if(depth<.12){gl_Position=vec4(0.,0.,2.,1.);return;}
      mat3 cov=mat3(a.x,a.y,a.z,a.y,b.x,b.y,a.z,b.y,b.z);
      vec2 f=vec2(czm_projection[0][0],czm_projection[1][1])*czm_viewport.zw*.5;
      mat3 viewToLocal=transpose(mat3(czm_modelView));
      vec3 jx=viewToLocal*vec3(f.x/depth,0.,f.x*eye.x/(depth*depth));
      vec3 jy=viewToLocal*vec3(0.,f.y/depth,f.y*eye.y/(depth*depth));
      float xx=dot(jx,cov*jx)+.20,xy=dot(jx,cov*jy),yy=dot(jy,cov*jy)+.20;
      float halfTrace=.5*(xx+yy),spread=length(vec2(.5*(xx-yy),xy));
      float major=max(.00001,halfTrace+spread),minor=max(.00001,halfTrace-spread);
      vec2 u=abs(xy)>1.e-6?normalize(vec2(xy,major-xx)):(xx>=yy?vec2(1.,0.):vec2(0.,1.));
      vec2 delta=u*sqrt(major)*kernel.x+vec2(-u.y,u.x)*sqrt(minor)*kernel.y;
      vec4 clip=czm_projection*eye;
      clip.xy+=2.*clip.w*delta/czm_viewport.zw;
      gl_Position=clip;
      czm_vertexLogDepth();
    }`;
  const fragment=`
    uniform vec3 u_sceneLight;   // CampusEvening: splat colours are unlit
    in vec2 kernel;
    in vec4 tint;
    void main(){
      float r2=dot(kernel,kernel);if(r2>9.)discard;
      float alpha=tint.a*exp(-.5*r2);if(alpha<.004)discard;
      #ifdef SHRUB_LEAVES
        // Compact the soft Gaussian tails at each leaf margin and catch a brief midrib glint.
        alpha=tint.a*smoothstep(.22,.65,exp(-.5*r2));if(alpha<.006)discard;
        float rib=exp(-kernel.y*kernel.y*58.)*exp(-kernel.x*kernel.x*.85);
        out_FragColor=vec4(tint.rgb*u_sceneLight*(.96+.16*rib),alpha);
      #else
        out_FragColor=vec4(tint.rgb*u_sceneLight,alpha);
      #endif
      czm_writeLogDepth();
    }`;

  function expand(bytes,trees,radius,limit){
    if(!bytes.length||bytes.byteLength%32||!(radius>0))throw Error("Invalid Gaussian tree asset");
    const count=bytes.length/32,perTree=Math.min(count,Math.floor(limit/trees.length)),n=perTree*trees.length;
    const positions=new Float32Array(n*3),rows=Math.ceil(n*3/1024),pixels=new Float32Array(1024*rows*4);
    const d=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    const center=[0,0,0];
    for(const t of trees){center[0]+=t[0]/trees.length;center[1]+=t[1]/trees.length;center[2]+=(t[2]+t[4]*.5)/trees.length;}
    let reach=0;
    trees.forEach(([east,north,base,canopyRadius,height,yaw],tree)=>{
      const c=Math.cos(yaw),s=Math.sin(yaw),horizontal=canopyRadius/radius;
      for(let j=0;j<perTree;j++){
        const k=tree*perTree+j,src=Math.floor(j*count/perTree)*32,o=k*12;
        const x=d.getFloat32(src,true)*horizontal,y=d.getFloat32(src+4,true)*horizontal,z=d.getFloat32(src+8,true)*height;
        const px=east+c*x-s*y-center[0],py=north+s*x+c*y-center[1],pz=base+z-center[2];
        if(!Number.isFinite(px+py+pz))throw Error("Invalid Gaussian tree coordinates");
        pixels[o]=positions[k*3]=px;pixels[o+1]=positions[k*3+1]=py;pixels[o+2]=positions[k*3+2]=pz;
        reach=Math.max(reach,Math.hypot(px,py,pz));
        pixels[o+3]=bytes[src+27]/255;
        pixels[o+7]=bytes[src+24]+256*bytes[src+25]+65536*bytes[src+26];
        let w=bytes[src+28]-128,qx=bytes[src+29]-128,qy=bytes[src+30]-128,qz=bytes[src+31]-128;
        const norm=Math.hypot(w,qx,qy,qz)||1;
        w/=norm;qx/=norm;qy/=norm;qz/=norm;
        const R=[1-2*(qy*qy+qz*qz),2*(qx*qy-w*qz),2*(qx*qz+w*qy),
                 2*(qx*qy+w*qz),1-2*(qx*qx+qz*qz),2*(qy*qz-w*qx),
                 2*(qx*qz-w*qy),2*(qy*qz+w*qx),1-2*(qx*qx+qy*qy)];
        let xx=0,xy=0,xz=0,yy=0,yz=0,zz=0;
        for(let a=0;a<3;a++){
          const sigma=d.getFloat32(src+12+a*4,true);
          if(!Number.isFinite(sigma)||sigma<=0)throw Error("Invalid Gaussian scale");
          const ax=(c*R[a]-s*R[3+a])*horizontal*sigma;
          const ay=(s*R[a]+c*R[3+a])*horizontal*sigma,az=R[6+a]*height*sigma;
          xx+=ax*ax;xy+=ax*ay;xz+=ax*az;yy+=ay*ay;yz+=ay*az;zz+=az*az;
        }
        pixels[o+4]=xx;pixels[o+5]=xy;pixels[o+6]=xz;pixels[o+8]=yy;pixels[o+9]=yz;pixels[o+10]=zz;
      }
    });
    return {n,positions,pixels,rows,center,reach,perTree};
  }

  function create(C,scene,enu,bytes,trees,radius,limit,leafEdges=false){
    const cloud=expand(bytes,trees,radius,limit),n=cloud.n,context=scene.context;
    if(!context.webgl2||!context.floatingPointTexture)throw Error("WebGL 2 floating-point textures are unavailable");
    const matrix=C.Matrix4.multiplyByTranslation(enu,C.Cartesian3.fromArray(cloud.center),new C.Matrix4());
    const inverse=C.Matrix4.inverseTransformation(matrix,new C.Matrix4());
    const localDir=new C.Cartesian3(),previous=new C.Cartesian3();
    const scores=new Float32Array(n),bits=new Uint32Array(scores.buffer);
    const ids=new Uint32Array(n),tmp=new Uint32Array(n),hist=new Uint32Array(256),packed=new Float32Array(n);
    let texture,vao,program,order,quad,command,dead=false,sorts=0,lastSortMs=0,frames=0;
    function clean(){
      if(vao&&!vao.isDestroyed())vao.destroy();
      else{if(order&&!order.isDestroyed())order.destroy();if(quad&&!quad.isDestroyed())quad.destroy();}
      if(program&&!program.isDestroyed())program.destroy();
      if(texture&&!texture.isDestroyed())texture.destroy();
      dead=true;
    }
    try{
      texture=new C.Texture({context,width:1024,height:cloud.rows,pixelFormat:C.PixelFormat.RGBA,pixelDatatype:C.PixelDatatype.FLOAT,
        sampler:new C.Sampler({minificationFilter:C.TextureMinificationFilter.NEAREST,magnificationFilter:C.TextureMagnificationFilter.NEAREST}),
        flipY:false,source:{arrayBufferView:cloud.pixels}});
      quad=C.Buffer.createVertexBuffer({context,typedArray:new Float32Array([-1,-1,1,-1,-1,1,1,1]),usage:C.BufferUsage.STATIC_DRAW});
      order=C.Buffer.createVertexBuffer({context,sizeInBytes:packed.byteLength,usage:C.BufferUsage.DYNAMIC_DRAW});
      vao=new C.VertexArray({context,attributes:[
        {index:0,vertexBuffer:quad,componentsPerAttribute:2,componentDatatype:C.ComponentDatatype.FLOAT},
        {index:1,vertexBuffer:order,componentsPerAttribute:1,componentDatatype:C.ComponentDatatype.FLOAT,instanceDivisor:1}]});
      const fs=leafEdges?new C.ShaderSource({defines:["SHRUB_LEAVES"],sources:[fragment]}):fragment;
      program=C.ShaderProgram.fromCache({context,vertexShaderSource:vertex,fragmentShaderSource:fs,attributeLocations:{corner:0,atom:1}});
      void program.vertexAttributes;
      const bounds=new C.BoundingSphere(C.Matrix4.getTranslation(matrix,new C.Cartesian3()),cloud.reach+2);
      const unlit=new C.Cartesian3(1,1,1);   // pages without CampusEvening
      command=new C.DrawCommand({modelMatrix:matrix,boundingVolume:bounds,vertexArray:vao,shaderProgram:program,
        primitiveType:C.PrimitiveType.TRIANGLE_STRIP,count:4,instanceCount:n,pass:C.Pass.TRANSLUCENT,
        renderState:C.RenderState.fromCache({depthTest:{enabled:true},depthMask:false,blending:C.BlendingState.ALPHA_BLEND}),
        uniformMap:{cloud:()=>texture,u_sceneLight:()=>(typeof CampusEvening!=="undefined"&&CampusEvening.splatLight)||unlit},castShadows:false,receiveShadows:false});
    }catch(e){clean();throw e;}
    const gpuBytes=cloud.pixels.byteLength+packed.byteLength+32;
    cloud.pixels=null;
    function sort(dir){
      const start=performance.now(),p=cloud.positions;
      for(let i=0;i<n;i++){
        // Positive IEEE floats sort lexicographically. Ascending keys draw the farthest centers first.
        scores[i]=cloud.reach+1-(p[i*3]*dir.x+p[i*3+1]*dir.y+p[i*3+2]*dir.z);ids[i]=i;
      }
      let src=ids,dst=tmp;
      for(let shift=0;shift<32;shift+=8){
        hist.fill(0);
        for(let i=0;i<n;i++)hist[(bits[src[i]]>>>shift)&255]++;
        let count=0;for(let j=0;j<256;j++){const v=hist[j];hist[j]=count;count+=v;}
        for(let i=0;i<n;i++){const id=src[i];dst[hist[(bits[id]>>>shift)&255]++]=id;}
        const swap=src;src=dst;dst=swap;
      }
      packed.set(src);order.copyFromArrayView(packed);lastSortMs=performance.now()-start;sorts++;
    }
    const result={show:false,update(state){
      if(!result.show||!state.passes.render)return;
      C.Matrix4.multiplyByPointAsVector(inverse,state.camera.directionWC,localDir);
      if(!sorts||C.Cartesian3.distanceSquared(previous,localDir)>1.e-9){sort(localDir);C.Cartesian3.clone(localDir,previous);}
      state.commandList.push(command);frames++;
    },isDestroyed:()=>dead,destroy:clean,stats:()=>({splatCount:n,splatsPerTree:cloud.perTree,sorts,sortedFrames:sorts,frames,lastSortMs,gpuBytes})};
    return result;
  }
  return {create};
})();
