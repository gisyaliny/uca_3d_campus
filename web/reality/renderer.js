/* A campus-scale orthographic renderer. The depth and surface buffers also
   drive picking, so a click reads the triangle actually visible on screen. */
class RoofScene {
  constructor(canvas, onView, onPick) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', {alpha:false, willReadFrequently:true});
    this.onView = onView;
    this.onPick = onPick;
    this.mode = 'photo';
    this.site = null;
    this.frame = 0;
    this.pointers = new Map();
    this.point = null;
    this.fit();
    this.bind();
    new ResizeObserver(() => this.schedule()).observe(canvas);
  }

  // Flat local map coordinates are in the mesh's own UTM axes. Fit the
  // image-to-local affine transform from real vertex coordinate pairs to
  // retain meridian convergence when placing the aerial context around it.
  imageFrame(mesh, crop) {
    const uv = mesh.lonlat.map(([lon,lat]) => [(lon-crop.west)/(crop.east-crop.west),
                                                (crop.north-lat)/(crop.north-crop.south)]);
    const [x0,y0] = mesh.vertices[0];
    let j=0, k=0, far=0, best=0;
    mesh.vertices.forEach(([x,y],i) => {
      const d=(x-x0)**2+(y-y0)**2;
      if(d>far){far=d;j=i;}
    });
    const xj=mesh.vertices[j][0]-x0, yj=mesh.vertices[j][1]-y0;
    mesh.vertices.forEach(([x,y],i) => {
      const cross=Math.abs(xj*(y-y0)-yj*(x-x0));
      if(cross>best){best=cross;k=i;}
    });
    if(best<.1) throw Error('The roof mesh has insufficient horizontal extent.');
    const xk=mesh.vertices[k][0]-x0, yk=mesh.vertices[k][1]-y0, den=xj*yk-yj*xk;
    const [u0,v0]=uv[0], uj=uv[j][0]-u0, vj=uv[j][1]-v0, uk=uv[k][0]-u0, vk=uv[k][1]-v0;
    const a=(uj*yk-uk*yj)/den,b=(xj*uk-xk*uj)/den,c=(vj*yk-vk*yj)/den,d=(xj*vk-xk*vj)/den;
    const det=a*d-b*c;
    return {uv,
      toUV:(x,y) => [u0+a*(x-x0)+b*(y-y0), v0+c*(x-x0)+d*(y-y0)],
      local:(u,v) => [x0+((u-u0)*d-(v-v0)*b)/det,y0+((v-v0)*a-(u-u0)*c)/det,-.12]};
  }

  texture(image, frame, mesh, base, roofUV) {
    const surface=document.createElement('canvas');
    surface.width=image.naturalWidth;surface.height=image.naturalHeight;
    const ctx=surface.getContext('2d', {willReadFrequently:true});
    ctx.drawImage(image,0,0);
    if(base) {
      // Roof color belongs only on the supported roof surface. Cover any
      // footprint seen through a mesh hole on the ground photograph.
      ctx.beginPath();
      for(const ring of mesh.rings) {
        ring.forEach(([x,y],i) => {
          const [u,v]=frame.toUV(x,y);
          if(i) ctx.lineTo(u*surface.width,v*surface.height);
          else ctx.moveTo(u*surface.width,v*surface.height);
        });
        ctx.closePath();
      }
      ctx.fillStyle='#958f84';ctx.fill('evenodd');
      // Off-nadir roof pixels can be displaced beyond the ground footprint.
      // Mask their measured image locations too, avoiding a duplicate roof.
      ctx.beginPath();
      for(const triangle of mesh.roofTriangles) {
        triangle.forEach((i,j)=>{
          const [u,v]=roofUV[i];
          if(j)ctx.lineTo(u*surface.width,v*surface.height);
          else ctx.moveTo(u*surface.width,v*surface.height);
        });
        ctx.closePath();
      }
      ctx.fill();
      ctx.fillStyle='rgba(239,234,220,.25)';ctx.fillRect(0,0,surface.width,surface.height);
    }
    const levels=[];
    let width=surface.width,height=surface.height,src=surface;
    // Prefilter downsampled image levels for oblique views and zoomed-out roofs.
    while(width>=1 && height>=1) {
      const context=src.getContext('2d',{willReadFrequently:true}), rgba=context.getImageData(0,0,width,height);
      levels.push({width,height,pixels:new Uint32Array(rgba.data.buffer)});
      if(width<4 || height<4) break;
      const next=document.createElement('canvas');
      width=next.width=Math.max(1,Math.floor(width/2));height=next.height=Math.max(1,Math.floor(height/2));
      next.getContext('2d',{willReadFrequently:true}).drawImage(src,0,0,width,height);src=next;
    }
    return levels;
  }

  load(mesh,crop,image) {
    const frame=this.imageFrame(mesh,crop);
    const vertices=mesh.vertices.slice(), firstGround=vertices.length;
    const [eastUV,northUV]=crop.roof_uv_per_m || [0,0];
    const uv=frame.uv.map(([u,v],i)=>[u+eastUV*vertices[i][2],v-northUV*vertices[i][2]]);
    for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]) {vertices.push(frame.local(u,v));uv.push([u,v]);}
    const faces=[];
    for(const indices of [[0,1,2],[0,2,3]]) faces.push({indices:indices.map(i=>i+firstGround),surface:0});
    for(const indices of mesh.wallTriangles) {
      const [p,q,r]=indices.map(i=>vertices[i]);
      const ax=q[0]-p[0],ay=q[1]-p[1],az=q[2]-p[2];
      const bx=r[0]-p[0],by=r[1]-p[1],bz=r[2]-p[2];
      const nx=ay*bz-az*by,ny=az*bx-ax*bz;
      const norm=Math.hypot(nx,ny)||1;
      const light=.91+.18*Math.abs((nx*.86+ny*.50)/norm);
      faces.push({indices,surface:2,color:this.packed(171*light,153*light,138*light)});
    }
    for(const indices of mesh.roofTriangles) faces.push({indices,surface:1});
    const bounds=mesh.vertices.reduce((a,[x,y,z])=>[Math.min(x,a[0]),Math.min(y,a[1]),Math.min(z,a[2]),Math.max(x,a[3]),Math.max(y,a[4]),Math.max(z,a[5])],[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity]);
    const center=[(bounds[0]+bounds[3])/2,(bounds[1]+bounds[4])/2,(bounds[2]+bounds[5])/2];
    this.site={mesh,vertices,uv,faces,center,bounds,
      textures:[this.texture(image,frame,mesh,true,uv),this.texture(image,frame,mesh,false,uv)]};
    this.point=null;
    this.fit();
  }

  packed(r,g,b) {return (0xff000000|(Math.round(b)<<16)|(Math.round(g)<<8)|Math.round(r))>>>0;}
  setMode(mode) {this.mode=mode;this.schedule();}
  fit() {
    this.yaw=-.53;this.elevation=.58;this.zoom=1;this.panX=0;this.panY=0;
    this.schedule();
  }
  plan() {this.yaw=0;this.elevation=Math.PI/2;this.panX=0;this.panY=0;this.zoom=1;this.schedule();}
  orbit(dx,dy) {
    this.yaw=(this.yaw+dx)%(2*Math.PI);
    this.elevation=Math.min(Math.PI/2,Math.max(.13,this.elevation+dy));this.schedule();
  }
  magnify(factor) {this.zoom=Math.max(.4,Math.min(6,this.zoom*factor));this.schedule();}
  pan(dx,dy) {this.panX+=dx;this.panY+=dy;this.schedule();}
  schedule() {
    if(!this.frame) this.frame=requestAnimationFrame(()=>{this.frame=0;this.draw();});
  }
  project([x,y,z]) {
    const c=this.camera;
    x-=c.x;y-=c.y;z-=c.z;
    const across=x*c.ca+y*c.sa, away=-x*c.sa+y*c.ca;
    return [c.cx+across*c.scale,c.cy-(away*c.se+z*c.ce)*c.scale,
      -away*c.ce+z*c.se];
  }
  draw() {
    if(!this.site) return;
    const cssWidth=this.canvas.clientWidth,cssHeight=this.canvas.clientHeight;
    if(!cssWidth || !cssHeight) return;
    const ratio=Math.min(devicePixelRatio || 1,1.6,Math.sqrt(1300000/(cssWidth*cssHeight)));
    const w=Math.max(1,Math.round(cssWidth*ratio)),h=Math.max(1,Math.round(cssHeight*ratio));
    if(!this.image || w!==this.image.width || h!==this.image.height) {
      this.canvas.width=w;this.canvas.height=h;
      this.image=this.ctx.createImageData(w,h);
      this.pixels=new Uint32Array(this.image.data.buffer);
      this.depth=new Float32Array(w*h);this.kind=new Uint16Array(w*h);
    }
    const {bounds:b,center,vertices,faces,uv,textures}=this.site;
    const spanX=b[3]-b[0],spanY=b[4]-b[1],spanZ=b[5]-b[2];
    // Fit uses a fixed oblique extent so rotating does not pump the zoom.
    const base=Math.min(cssWidth/(spanX*.88+spanY*.55+17),
                        cssHeight/(spanX*.3+spanY*.62+spanZ+23))*.88;
    this.ratio=ratio;
    this.camera={x:center[0],y:center[1],z:center[2],ca:Math.cos(this.yaw),sa:Math.sin(this.yaw),
      se:Math.sin(this.elevation),ce:Math.cos(this.elevation),scale:base*ratio*this.zoom,
      cx:w*.5+this.panX*ratio,cy:h*.51+this.panY*ratio};
    this.depth.fill(-Infinity);this.kind.fill(0);this.pixels.fill(this.packed(234,232,225));
    const projected=vertices.map(p=>this.project(p));
    const heightRamp=this.heightRamp || (this.heightRamp=this.makeHeightRamp());
    for(const face of faces){
      if(this.mode==='points' && face.surface!==0) continue;
      const [i,j,k]=face.indices,[a,bp,c]=[projected[i],projected[j],projected[k]];
      const dx1=bp[0]-a[0],dy1=bp[1]-a[1],dx2=c[0]-a[0],dy2=c[1]-a[1];
      const det=dx1*dy2-dx2*dy1;
      if(Math.abs(det)<.002)continue;
      const xmin=Math.max(0,Math.floor(Math.min(a[0],bp[0],c[0]))),xmax=Math.min(w-1,Math.ceil(Math.max(a[0],bp[0],c[0])));
      const ymin=Math.max(0,Math.floor(Math.min(a[1],bp[1],c[1]))),ymax=Math.min(h-1,Math.ceil(Math.max(a[1],bp[1],c[1])));
      if(xmin>xmax||ymin>ymax)continue;
      const sx=dy2/det,sy=-dx2/det,tx=-dy1/det,ty=dx1/det;
      const d1=bp[2]-a[2],d2=c[2]-a[2],z0=vertices[i][2];
      const z1=vertices[j][2]-z0,z2=vertices[k][2]-z0;
      const samplePhoto=face.surface===0 || (face.surface===1 && this.mode==='photo');
      let img,u0,v0,du1,du2,dv1,dv2;
      if(samplePhoto) {
        const mips=textures[face.surface], [ua,va]=uv[i],[ub,vb]=uv[j],[uc,vc]=uv[k];
        const pixelsPerScreen=Math.max(Math.hypot(((ub-ua)*sx+(uc-ua)*tx)*mips[0].width,((vb-va)*sx+(vc-va)*tx)*mips[0].height),
          Math.hypot(((ub-ua)*sy+(uc-ua)*ty)*mips[0].width,((vb-va)*sy+(vc-va)*ty)*mips[0].height));
        img=mips[Math.max(0,Math.min(mips.length-1,Math.floor(Math.log2(Math.max(1,pixelsPerScreen)))) )];
        u0=ua*img.width;v0=va*img.height;du1=(ub-ua)*img.width;du2=(uc-ua)*img.width;
        dv1=(vb-va)*img.height;dv2=(vc-va)*img.height;
      }
      for(let y=ymin;y<=ymax;y++){
        const xdelta=xmin+.5-a[0],ydelta=y+.5-a[1];
        let s=xdelta*sx+ydelta*sy,t=xdelta*tx+ydelta*ty,pos=y*w+xmin;
        for(let x=xmin;x<=xmax;x++,pos++,s+=sx,t+=tx) {
          if(s<-.00001 || t<-.00001 || s+t>1.00001)continue;
          const depth=a[2]+s*d1+t*d2;
          if(depth<=this.depth[pos])continue;
          this.depth[pos]=depth;this.kind[pos]=face.surface;
          if(samplePhoto){
            const ix=Math.max(0,Math.min(img.width-1,Math.floor(u0+s*du1+t*du2)));
            const iy=Math.max(0,Math.min(img.height-1,Math.floor(v0+s*dv1+t*dv2)));
            this.pixels[pos]=img.pixels[iy*img.width+ix];
          }else if(face.surface===2) this.pixels[pos]=face.color;
          else this.pixels[pos]=heightRamp[Math.max(0,Math.min(255,Math.round((z0+s*z1+t*z2)/20*255)))];
        }
      }
    }
    if(this.mode==='points')this.drawReturns(heightRamp,w,h);
    this.ctx.putImageData(this.image,0,0);
    const marker=this.point ? this.project(this.point) : null;
    const markerIndex=marker ? Math.floor(marker[1])*w+Math.floor(marker[0]) : -1;
    const visible=marker && marker[0]>=0 && marker[0]<w && marker[1]>=0 && marker[1]<h &&
      Math.abs(this.depth[markerIndex]-marker[2])<.8;
    this.onView({yaw:this.yaw,elevation:this.elevation,scale:this.camera.scale/ratio,
      marker:visible ? [marker[0]/ratio,marker[1]/ratio] : null});
  }
  drawReturns(ramp,w,h) {
    const points=this.site.mesh.roof_returns_xyz;
    const radius=Math.max(1.6*this.ratio,Math.min(4.5*this.ratio,this.camera.scale*.32));
    const edge=this.packed(54,59,65);
    points.forEach((p,i)=>{
      const [px,py,depth]=this.project(p);
      const color=ramp[Math.max(0,Math.min(255,Math.round(p[2]/20*255)))];
      for(let y=Math.max(0,Math.floor(py-radius));y<Math.min(h,py+radius);y++) {
        for(let x=Math.max(0,Math.floor(px-radius));x<Math.min(w,px+radius);x++) {
          const distance=(x+.5-px)**2+(y+.5-py)**2,pos=y*w+x;
          if(distance>radius*radius || this.depth[pos]>depth)continue;
          this.pixels[pos]=distance>(radius-.65)**2 ? edge : color;
          this.depth[pos]=depth;
          this.kind[pos]=i+3;
        }
      }
    });
  }
  makeHeightRamp() {
    const stops=[[71,102,124],[121,165,152],[220,190,120],[189,104,74]];
    return Array.from({length:256},(_,i)=>{
      const h=i/255*3,j=Math.min(2,Math.floor(h)),t=h-j;
      return this.packed(...stops[j].map((n,k)=>n*(1-t)+stops[j+1][k]*t));
    });
  }
  pick(clientX,clientY) {
    if(!this.camera) return;
    const b=this.canvas.getBoundingClientRect(),px=Math.floor((clientX-b.left)*this.ratio),py=Math.floor((clientY-b.top)*this.ratio);
    const index=py*this.canvas.width+px,kind=this.kind[index];
    if(!kind) {this.point=null;this.onPick(null);this.schedule();return;}
    if(kind>=3) {
      this.point=this.site.mesh.roof_returns_xyz[kind-3];
      this.onPick({kind:'return',height:this.point[2]});this.schedule();return;
    }
    const c=this.camera,right=(px+.5-c.cx)/c.scale,up=(c.cy-py-.5)/c.scale,d=this.depth[index];
    const away=up*c.se-d*c.ce,z=up*c.ce+d*c.se;
    this.point=[c.x+right*c.ca-away*c.sa,c.y+right*c.sa+away*c.ca,c.z+z];
    this.onPick({kind:kind===1?'roof':'wall',height:this.point[2]});this.schedule();
  }
  bind() {
    const c=this.canvas,pointers=this.pointers;
    c.addEventListener('contextmenu',e=>e.preventDefault());
    c.addEventListener('pointerdown',e=>{
      if(!this.site || e.button===1)return;
      c.setPointerCapture(e.pointerId);c.focus({preventScroll:true});
      pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,pan:e.shiftKey||e.button===2,moved:false});
      if(pointers.size>1)for(const p of pointers.values())p.moved=true;
    });
    c.addEventListener('pointermove',e=>{
      const p=pointers.get(e.pointerId);
      if(!p)return;
      const dx=e.clientX-p.x,dy=e.clientY-p.y;
      if(Math.hypot(e.clientX-p.startX,e.clientY-p.startY)>3)p.moved=true;
      if(pointers.size===2){
        const q=[...pointers.values()].find(o=>o!==p),old=Math.hypot(p.x-q.x,p.y-q.y);
        if(old>4)this.magnify(Math.hypot(e.clientX-q.x,e.clientY-q.y)/old);
        this.pan(dx/2,dy/2);
      }else if(p.moved && p.pan)this.pan(dx,dy);
      else if(p.moved)this.orbit(dx*.008,dy*.006);
      p.x=e.clientX;p.y=e.clientY;
    });
    c.addEventListener('pointerup',e=>{
      const p=pointers.get(e.pointerId);pointers.delete(e.pointerId);
      if(p && !p.moved && !p.pan)this.pick(e.clientX,e.clientY);
    });
    c.addEventListener('pointercancel',e=>pointers.delete(e.pointerId));
    c.addEventListener('wheel',e=>{e.preventDefault();this.magnify(Math.exp(-Math.sign(e.deltaY)*.13));},{passive:false});
    c.addEventListener('keydown',e=>{
      const step=.15,actions={
        ArrowLeft:()=>e.shiftKey?this.pan(22,0):this.orbit(-step,0),
        ArrowRight:()=>e.shiftKey?this.pan(-22,0):this.orbit(step,0),
        ArrowUp:()=>e.shiftKey?this.pan(0,22):this.orbit(0,step),
        ArrowDown:()=>e.shiftKey?this.pan(0,-22):this.orbit(0,-step),
        '+':()=>this.magnify(1.2),'=':()=>this.magnify(1.2),'-':()=>this.magnify(1/1.2),
        Home:()=>this.fit(),p:()=>this.plan(),Enter:()=>{
          const bounds=c.getBoundingClientRect();
          this.pick(bounds.left+bounds.width/2,bounds.top+bounds.height/2);
        }};
      if(actions[e.key]){e.preventDefault();actions[e.key]();}
    });
  }
}
