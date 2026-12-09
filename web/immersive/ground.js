"use strict";

// Smooth, display-only grades and untextured Blender geometry use one metric datum.
const CampusGrounds=(()=>{
  const root=new URL("grounds/",document.currentScript.src);
  function surface(grade){
    const {west,south,east,north,cols,rows,elevations_m:z}=grade;
    if(cols<2||rows<2||z?.length!==cols*rows||!z.every(Number.isFinite))throw Error("Invalid campus grade.");
    function sample(lon,lat){
      const x=Math.min(cols-1,Math.max(0,(lon-west)/(east-west)*(cols-1)));
      const y=Math.min(rows-1,Math.max(0,(north-lat)/(north-south)*(rows-1)));
      const i=Math.min(cols-2,Math.floor(x)),j=Math.min(rows-2,Math.floor(y)),a=x-i,b=y-j,k=j*cols+i;
      // NW–SE diagonal, matching the native mesh and all paving surfaces.
      return a>=b ? z[k]*(1-a)+z[k+1]*(a-b)+z[k+cols+1]*b :
        z[k]*(1-b)+z[k+cols]*(b-a)+z[k+cols+1]*a;
    }
    return {info:{bounds:[west,south,east,north]},sample};
  }
  async function json(name){
    const res=await fetch(new URL(name,root));if(!res.ok)throw Error(name+" could not be opened.");return res.json();
  }
  async function load(){
    const manifest=await json("manifest.json");
    const grade=manifest.grade?.elevations_m?manifest.grade:await json("grade.json");
    return {manifest,grade,...surface(grade)};
  }
  function baseLand(C,scene,detail,fringe){
    const g=detail.grade,positions=[],indices=[],point=new C.Cartesian3(),width=g.cols+2,height=g.rows+2;
    // Extend the actual edge profile to the horizon without inventing surrounding elevations.
    for(let j=0;j<height;j++){
      const lat=j===0?g.north+.12:j===height-1?g.south-.12:g.north-(g.north-g.south)*(j-1)/(g.rows-1);
      for(let i=0;i<width;i++){
        const lon=i===0?g.west-.15:i===width-1?g.east+.15:g.west+(g.east-g.west)*(i-1)/(g.cols-1);
        C.Cartesian3.fromDegrees(lon,lat,detail.sample(lon,lat)+geoidSeparation-.10,undefined,point);
        positions.push(point.x,point.y,point.z);
        const k=j*width+i;
        const outside=i===0||j===0||i===width-2||j===height-2;
        if(outside===fringe&&i+1<width&&j+1<height)indices.push(k,k+width+1,k+1,k,k+width,k+width+1);
      }
    }
    const vertices=new Float64Array(positions);
    const geometry=new C.Geometry({attributes:{position:new C.GeometryAttribute({componentDatatype:C.ComponentDatatype.DOUBLE,
      componentsPerAttribute:3,values:vertices})},indices:C.IndexDatatype.createTypedArray(width*height,indices),
      primitiveType:C.PrimitiveType.TRIANGLES,boundingSphere:C.BoundingSphere.fromVertices(vertices)});
    // Unlit: its colour follows the day/night scene directly.
    const tone=night=>C.Color.fromCssColorString(night?"#1d2420":"#7f8d61");
    const id="campus-base-land-"+fringe;
    const land=scene.primitives.add(new C.Primitive({geometryInstances:new C.GeometryInstance({geometry,id,
      attributes:{color:C.ColorGeometryInstanceAttribute.fromColor(tone(CampusEvening.night))}}),
      appearance:new C.PerInstanceColorAppearance({flat:true,translucent:false}),allowPicking:false,asynchronous:false}));
    const off=CampusEvening.onChange(night=>{
      if(land.isDestroyed()){off?.();return;}
      try{land.getGeometryInstanceAttributes(id).color=C.ColorGeometryInstanceAttribute.toValue(tone(night));}
      catch{}   // not yet drawn once: it was created with the current scene's colour
    });
    return land;
  }
  async function attach(C,viewer,detail){
    const scene=viewer.scene,man=detail.manifest,[lon,lat]=man.origin;
    const horizon=baseLand(C,scene,detail,true);
    let starter=baseLand(C,scene,detail,false);
    const origin=C.Cartesian3.fromDegrees(lon,lat,man.groundNAVD88+geoidSeparation);
    const matrix=C.Transforms.eastNorthUpToFixedFrame(origin);
    const finish=CampusSurfaceFinish(C),lampGlow=CampusLampGlow(C);
    const assets=man.meshes.filter(m=>!man.canopy||m.role!=="groves");
    let canopy,shrubs;
    if(man.shrubs)CampusShrubs.attach(C,scene,matrix,root,man.shrubs).then(value=>{shrubs=value;}).catch(err=>console.warn("Shrub foliage unavailable",err));
    const treesReady=man.canopy?CampusCanopy.attach(C,scene,matrix,root,man.canopy).then(value=>{canopy=value;}):Promise.resolve();
    if(!assets.some(m=>m.href==="neighborhood.glb"))assets.push({href:"neighborhood.glb",role:"neighborhood"});
    const near=assets.filter(m=>m.role==="facilities"||m.role==="groves"),resident=new Map(),pending=new Set(),retry=new Map();
    const max=matchMedia("(pointer:coarse), (max-width:700px)").matches?4:7;
    let wanted=new Set(),disposed=false,loaded=0;
    function draw(){if(!disposed)scene.requestRender();}
    async function add(m,local){
      const url=new URL(m.href,root).href;
      let source={url};
      if(window.CAMPUS_FILE_ROOT){
        const response=await fetch(url);if(!response.ok)throw Error(m.href);
        source={gltf:new Uint8Array(await response.arrayBuffer()),basePath:url};
      }
      const model=await C.Model.fromGltfAsync({...CampusEvening.modelOptions,...source,id:"campus-ground/"+m.href,modelMatrix:matrix,allowPicking:false,shadows:C.ShadowMode.DISABLED,
        customShader:["terrain","surfaces","facilities"].includes(m.role)?finish:m.href==="street-lamps.glb"?lampGlow:undefined,
        upAxis:C.Axis.Y,forwardAxis:C.Axis.X,enableVerticalExaggeration:false,incrementallyLoadTextures:false});
      if(disposed||(local&&!wanted.has(m))){model.destroy();return;}
      resident.set(m,model);scene.primitives.add(model);
      model.readyEvent.addEventListener(()=>{
        loaded++;
        if(m.role==="terrain"&&starter){scene.primitives.remove(starter);starter=null;}
        draw();
      });
      model.errorEvent.addEventListener(error=>{resident.delete(m);scene.primitives.remove(model);retry.set(m,performance.now()+20000);console.warn("Ground detail unavailable",m.href,error);draw();});
      draw();
    }
    function rank(){
      const p=viewer.camera.positionCartographic,x=C.Math.toDegrees(p.longitude),y=C.Math.toDegrees(p.latitude);
      const altitude=Math.max(0,p.height-(detail.sample(x,y)+geoidSeparation));
      const candidates=near.map(m=>{
        const [w,s,e,n]=m.bounds,dx=(x-Math.max(w,Math.min(e,x)))*91150,dy=(y-Math.max(s,Math.min(n,y)))*110950;
        const distance=m.role==="groves"?Math.hypot(dx,dy):Math.hypot(dx,dy,altitude);
        return [m,distance*(resident.has(m)?.8:1)];
      }).sort((a,b)=>a[1]-b[1]);
      const props=candidates.filter(([m,d])=>m.role==="facilities"&&d<480).slice(0,max);
      // Reserve the entire canopy for a campus overview; at eye level, keep only visible districts.
      const trees=candidates.filter(([m,d])=>m.role==="groves"&&(altitude>320||d<570+altitude*1.4));
      wanted=new Set([...props,...trees].map(([m])=>m));
      for(const m of near){
        if(resident.has(m)&&!wanted.has(m)){scene.primitives.remove(resident.get(m));resident.delete(m);}
      }
      for(const m of wanted){
        if(pending.size>=2)break;
        if(pending.has(m)||resident.has(m)||performance.now()<(retry.get(m)||0))continue;
        pending.add(m);
        add(m,true).catch(error=>{retry.set(m,performance.now()+20000);console.warn("Ground detail unavailable",m.href,error);})
          .finally(()=>{pending.delete(m);draw();});
      }
    }
    const off=scene.preRender.addEventListener(rank);
    scene.canvas.addEventListener("webglcontextlost",()=>{disposed=true;off();},{once:true});
    // Put grade and the streets under the initial camera on screen before distant blocks.
    const eye=viewer.camera.positionCartographic,x=C.Math.toDegrees(eye.longitude),y=C.Math.toDegrees(eye.latitude);
    function priority(m){
      if(m.role==="terrain")return -Infinity;
      if(!m.bounds||m.role==="neighborhood")return Infinity;
      const [w,s,e,n]=m.bounds;
      return Math.hypot((x-Math.max(w,Math.min(e,x)))*91150,(y-Math.max(s,Math.min(n,y)))*110950)+(m.role==="surfaces"?0:55);
    }
    const fixed=assets.filter(m=>!near.includes(m)).sort((a,b)=>priority(a)-priority(b));
    await Promise.all([treesReady,...fixed.slice(0,3).map(m=>add(m,false))]);
    async function streamCampus(){
      for(let i=3;i<fixed.length&&!disposed;i+=3){
        await Promise.all(fixed.slice(i,i+3).map(m=>add(m,false).catch(err=>console.warn("Ground detail unavailable",m.href,err))));
      }
    }
    streamCampus();
    return {stats:()=>({fixed:fixed.length,near:[...resident.keys()].filter(m=>m.role==="facilities").length,
      budget:max,pending:pending.size,ready:loaded}),dispose(){disposed=true;off();if(starter)scene.primitives.remove(starter);
      scene.primitives.remove(horizon);for(const model of resident.values())scene.primitives.remove(model);resident.clear();
      shrubs?.dispose();canopy?.dispose();if(!finish.isDestroyed())finish.destroy();}};
  }
  return {load,surface,attach};
})();
