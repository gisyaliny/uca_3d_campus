"use strict";

// One local, tagged surface per ribbon. Fine aggregate and slab joints are
// illustrative; the underlying shade/colour comes from the 2023 orthoimage.
(() => {
  const base = new URL("./", document.currentScript?.src || new URL("../immersive/paths.js",document.baseURI));
  const vertexShader = `
    in vec3 position3DHigh;
    in vec3 position3DLow;
    in vec2 st;
    in vec4 color;
    in float batchId;
    out vec2 pathUV;
    out vec4 tint;
    out vec3 v_positionEC;
    void main() {
      pathUV=st;
      tint=color;
      vec4 position=czm_computePosition();
      v_positionEC=(czm_modelViewRelativeToEye*position).xyz;
      gl_Position=czm_modelViewProjectionRelativeToEye*position;
    }`;
  const fragmentShader = `
    in vec2 pathUV;
    in vec4 tint;
    in vec3 v_positionEC;
    float joint(float coordinate,float halfWidth) {
      float dist=abs(fract(coordinate+.5)-.5);
      float aa=max(fwidth(coordinate)*.7,.001);
      return (1.-smoothstep(halfWidth,halfWidth+aa,dist))*(1.-smoothstep(.08,.45,aa));
    }
    float hashCell(vec2 cell) {
      return fract(sin(dot(mod(cell,251.),vec2(17.21,63.73)))*17831.93);
    }
    float grain(vec2 pos,float scale) {
      vec2 p=mat2(.83,-.558,.558,.83)*pos*scale;
      vec2 cell=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      float h=mix(mix(hashCell(cell),hashCell(cell+vec2(1.,0.)),f.x),
                  mix(hashCell(cell+vec2(0.,1.)),hashCell(cell+vec2(1.)),f.x),f.y)-.5;
      float filtered=1.-smoothstep(.2,.9,max(fwidth(p.x),fwidth(p.y)));
      return h*filtered;
    }
    void main() {
      float kind=floor(pathUV.x*.5);
      float u=pathUV.x-2.*kind, metres=pathUV.y;
      float edge=min(u,1.-u);
      if(edge<.0001 || tint.a<.005)discard;
      vec2 xy=vec2(u*1.65,metres);
      float textureGrain=grain(xy,48.)*.15+grain(xy,13.)*.075+grain(xy,5.)*.03;
      float seam=0.;
      if(kind<.5) {
        // Transverse contraction joints. Minute irregularity avoids ruler edges.
        seam=joint(metres/1.75+.0017*sin(u*12.+floor(metres/1.75)),.0025);
        textureGrain+=(hashCell(vec2(floor(metres/1.75),22.))-.5)*.035;
      } else if(kind>1.5 && kind<2.5) {
        float course=metres/.115;
        seam=max(joint(course,.02),joint(xy.x/.225+.5*mod(floor(course),2.),.014));
      } else if(kind>2.5) {
        textureGrain+=grain(xy,34.)*.19;
      }
      float rim=1.-smoothstep(.002,.012,edge);
      vec3 rgb=tint.rgb*(1.+textureGrain-.29*seam-.095*rim);
      float coverage=smoothstep(0.,.045,edge)*tint.a;
      out_FragColor=czm_gammaCorrect(vec4(rgb,coverage*(.54+.30*seam)));
    }`;

  window.addRealityPaths = async function addRealityPaths(C,viewer,terrain) {
    const [metaResponse, dataResponse, surface] = await Promise.all([
      fetch(new URL("paths.json",base)), fetch(new URL("paths.bin",base)), terrain.load()
    ]);
    if(!metaResponse.ok || !dataResponse.ok) throw Error("Campus path surfaces unavailable.");
    const [meta,buffer] = await Promise.all([metaResponse.json(),dataResponse.arrayBuffer()]);
    const bytes = new DataView(buffer), [lon0,lat0]=meta.origin, [mx,my]=meta.meters_per_degree;
    const appearance = new C.Appearance({
      vertexShaderSource:vertexShader,fragmentShaderSource:fragmentShader,translucent:true,
      renderState:{depthTest:{enabled:true},depthMask:false,blending:C.BlendingState.ALPHA_BLEND,
        polygonOffset:{enabled:true,factor:-1,units:-2},cull:{enabled:false}}
    });
    function build(tile) {
      const pos=[],uv=[],rgba=[],faces=[],point=new C.Cartesian3();
      let offset=tile[2],end=offset+tile[3];
      while(offset<end) {
        const kind=bytes.getUint8(offset),count=bytes.getUint16(offset+1,true);
        offset+=3;
        let previous=null;
        for(let i=0;i<count;i++,offset+=14) {
          const first=pos.length/3,meters=bytes.getUint16(offset+8,true)/10;
          const r=bytes.getUint8(offset+10),g=bytes.getUint8(offset+11);
          const b=bytes.getUint8(offset+12),a=bytes.getUint8(offset+13);
          const sides=[0,4].map(j=>{
            const lon=lon0+bytes.getInt16(offset+j,true)/10/mx,lat=lat0+bytes.getInt16(offset+j+2,true)/10/my;
            return [lon,lat,surface.sample(lon,lat)];
          });
          if(sides.some(side=>side[2]==null)) {previous=null;continue;}
          for(let side=0;side<2;side++){
            const [lon,lat,z]=sides[side];
            // The surveyed near-ground ortho mesh is 4 cm above terrain.
            C.Cartesian3.fromDegrees(lon,lat,z-27.96+.065,undefined,point);
            pos.push(point.x,point.y,point.z);uv.push(2*kind+side,meters);rgba.push(r,g,b,a);
          }
          if(previous!=null) faces.push(previous,previous+1,first,first,previous+1,first+1);
          previous=first;
        }
      }
      if(!faces.length) return null;
      const xyz=Float64Array.from(pos);
      const attr=(type,size,values,normalize=false)=>new C.GeometryAttribute({
        componentDatatype:type,componentsPerAttribute:size,values,normalize});
      const geometry=new C.Geometry({attributes:{
        position:attr(C.ComponentDatatype.DOUBLE,3,xyz),
        st:attr(C.ComponentDatatype.FLOAT,2,Float32Array.from(uv)),
        color:attr(C.ComponentDatatype.UNSIGNED_BYTE,4,Uint8Array.from(rgba),true)
      },indices:Uint16Array.from(faces),primitiveType:C.PrimitiveType.TRIANGLES,
      boundingSphere:C.BoundingSphere.fromVertices(xyz)});
      return viewer.scene.primitives.add(new C.Primitive({
        geometryInstances:new C.GeometryInstance({geometry}),appearance,asynchronous:false,
        allowPicking:false,compressVertices:false,shadows:C.ShadowMode.RECEIVE_ONLY
      }));
    }
    const active=new Map();
    let lastX=NaN,lastY=NaN,lastNear=false,enabled=true;
    function update() {
      const c=viewer.camera.positionCartographic;
      const lon=C.Math.toDegrees(c.longitude),lat=C.Math.toDegrees(c.latitude);
      const z=surface.sample(lon,lat),near=enabled && z!=null && c.height-(z-27.96)<55;
      const x=(lon-lon0)*mx,y=(lat-lat0)*my;
      if(near===lastNear && (!near || Math.hypot(x-lastX,y-lastY)<7))return;
      lastNear=near;lastX=x;lastY=y;
      meta.tiles.forEach((tile,index)=>{
        const dx=Math.max(0,tile[0]*meta.cell_m-x,x-(tile[0]+1)*meta.cell_m);
        const dy=Math.max(0,tile[1]*meta.cell_m-y,y-(tile[1]+1)*meta.cell_m);
        const radius=active.has(index)?125:102;
        if(near && dx*dx+dy*dy<radius*radius) {
          if(!active.has(index)) active.set(index,build(tile));
        } else if(active.has(index)) {
          const old=active.get(index);
          if(old)viewer.scene.primitives.remove(old);
          active.delete(index);
        }
      });
      viewer.scene.requestRender();
    }
    update();
    const detach=viewer.scene.preRender.addEventListener(update);
    return {setVisible(value){enabled=Boolean(value);lastX=NaN;update();viewer.scene.requestRender();},
      get activeTiles(){return active.size;},
      destroy(){detach();for(const p of active.values())if(p)viewer.scene.primitives.remove(p);active.clear();}
    };
  };
})();
