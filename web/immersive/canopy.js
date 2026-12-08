"use strict";

// Every batch carries real Blender meshes and EXT_mesh_gpu_instancing transforms.
window.CampusCanopy=(()=>{
  const scenes=new WeakMap();
  async function attach(C,scene,originMatrix,root,indexName){
    const get=async url=>{const res=await fetch(url);if(!res.ok)throw Error(url);return res;};
    const indexURL=new URL(indexName,root),index=await (await get(indexURL)).json();
    const libraryURL=new URL(index.library,indexURL);
    const library=await CampusCanopyBatch.read(new Uint8Array(await (await get(libraryURL)).arrayBuffer()));
    const source=index.trees,L=library.lodCount;
    if(L!==3||!source.length)throw Error("Incomplete three-level canopy library");
    const touch=matchMedia("(pointer:coarse), (max-width:700px)").matches;
    const nearLimit=touch?20:36,midLimit=touch?100:185;
    const inverse=C.Matrix4.inverseTransformation(originMatrix,new C.Matrix4());
    const eye=new C.Cartesian3(),direction=new C.Cartesian3(),right=new C.Cartesian3(),up=new C.Cartesian3();
    const lastEye=new C.Cartesian3(),lastDir=new C.Cartesian3();
    let current=[null,null,null],disposed=false,busy=false,first=true,dirty=true,lastCheck=0;
    let groups=[new Set(),new Set()],lastError=0,wakeup=0,revision=0,excluded=new Set();
    let pilot;
    function view(){
      C.Matrix4.multiplyByPoint(inverse,scene.camera.positionWC,eye);
      C.Matrix4.multiplyByPointAsVector(inverse,scene.camera.directionWC,direction);
      C.Matrix4.multiplyByPointAsVector(inverse,scene.camera.rightWC,right);
      C.Matrix4.multiplyByPointAsVector(inverse,scene.camera.upWC,up);
    }
    function choose(){
      const overview=eye.z>370,ranked=[],visible=[];
      const halfV=Math.tan(scene.camera.frustum.fovy/2),halfH=halfV*scene.camera.frustum.aspectRatio;
      const focal=scene.canvas.clientHeight/(2*halfV);
      for(let i=0;i<source.length;i++){
        if(excluded.has(i))continue;
        const [x,y,z,r,h]=source[i],dx=x-eye.x,dy=y-eye.y,dz=z+h*.56-eye.z;
        const d=Math.hypot(dx,dy,dz),depth=dx*direction.x+dy*direction.y+dz*direction.z;
        const front=depth/Math.max(1,d);
        // Keep a surrounding ring available while the walker turns, and margin at the screen edges.
        if(!overview && (d>890+Math.max(0,eye.z)*2 || (d>185 && front<-.12)))continue;
        visible.push(i);
        if(overview || d>390)continue;
        const across=dx*right.x+dy*right.y+dz*right.z,vertical=dx*up.x+dy*up.y+dz*up.z;
        const onscreen=depth>0&&Math.abs(across)<depth*halfH+r*1.7&&Math.abs(vertical)<depth*halfV+h*.7;
        // Rank by crown diameter in screen pixels. A large tree close to the frame's edge
        // deserves individual leaves even if its trunk is on the other side of the plaza.
        const diameter=onscreen?2*r*focal/Math.max(depth,3):d<70?.35*r*focal/Math.max(d,3):0;
        if(diameter>0)ranked.push([i,1/diameter]);
      }
      ranked.sort((a,b)=>a[1]-b[1]);
      function nearest(limit,radius,old,exclude){
        return new Set(ranked.filter(([i])=>!exclude?.has(i))
          .map(([i,d])=>[i,old.has(i)?d*.82:d]).filter(([,d])=>d<radius)
          .sort((a,b)=>a[1]-b[1]).slice(0,limit).map(([i])=>i));
      }
      const high=nearest(nearLimit,1/(touch?52:64),groups[0]);
      const middle=nearest(midLimit,1/14,groups[1],high);
      const result=[[],[],[]];
      for(const i of visible)result[high.has(i)?0:middle.has(i)?1:2].push(i);
      return {indices:result,tiers:[high,middle],excluded};
    }
    function remove(model){
      if(!model||model.isDestroyed())return;
      if(!scene.primitives.remove(model))model.destroy();
    }
    async function stage(indices,lod){
      if(!indices.length||disposed)return null;
      const gltf=CampusCanopyBatch.make(library,indices.map(i=>source[i]),lod);
      // Cesium uses the resource URL in its glTF cache, even when handed binary bytes.
      // Distinct transforms and LOD buffers must never share a cache entry.
      const key=new URL("runtime-canopy-"+(++revision)+"-"+lod+".glb",indexURL).href;
      const model=await C.Model.fromGltfAsync({...CampusEvening.modelOptions,gltf,basePath:key,modelMatrix:originMatrix,
        id:"campus-canopy/lod"+lod,allowPicking:false,show:false,shadows:C.ShadowMode.DISABLED,
        upAxis:C.Axis.Y,forwardAxis:C.Axis.X,incrementallyLoadTextures:false,enableVerticalExaggeration:false});
      if(disposed){model.destroy();return null;}
      scene.primitives.add(model);scene.requestRender();
      if(!model.ready){
        try{
          await new Promise((resolve,reject)=>{
            const ok=model.readyEvent.addEventListener(()=>{fail();ok();resolve();});
            const fail=model.errorEvent.addEventListener(e=>{ok();fail();reject(e);});
          });
        }catch(e){remove(model);throw e;}
      }
      return model;
    }
    async function refresh(plan){
      busy=true;
      const staged=[];
      try{
        const builds=await Promise.allSettled(plan.indices.map(async(ids,lod)=>{
          const key=ids.join(",");
          if(current[lod]?.key===key)return current[lod];
          const model=await stage(ids,lod);
          if(model)staged.push(model);
          return {key,model,count:ids.length};
        }));
        const failure=builds.find(r=>r.status==="rejected");
        if(failure)throw failure.reason;
        if(disposed||excluded!==plan.excluded){staged.forEach(remove);dirty=true;return;}
        const next=builds.map(r=>r.value);
        for(let i=0;i<L;i++){
          if(next[i]===current[i])continue;
          if(next[i].model)next[i].model.show=true;
          remove(current[i]?.model);
        }
        current=next;groups=plan.tiers;
        pilot?.committed(excluded);
      }catch(e){
        staged.forEach(remove);
        lastError=performance.now();dirty=true;console.warn("Campus canopy unavailable",e);
      }finally{busy=false;if(!disposed)scene.requestRender();}
    }
    function update(){
      if(disposed)return;
      view();
      const now=performance.now(),moved=C.Cartesian3.distanceSquared(eye,lastEye)>12*12;
      const turned=C.Cartesian3.dot(direction,lastDir)<.935;
      if(first||moved||turned)dirty=true;
      if(!dirty||busy)return;
      const wait=Math.max(first?0:240-(now-lastCheck),lastError?8000-(now-lastError):0);
      if(wait>0){
        if(!wakeup)wakeup=setTimeout(()=>{wakeup=0;if(!disposed)scene.requestRender();},wait+5);
        return;
      }
      first=false;dirty=false;lastCheck=now;
      C.Cartesian3.clone(eye,lastEye);C.Cartesian3.clone(direction,lastDir);
      refresh(choose());
    }
    pilot=CampusTreePilot.attach(C,scene,originMatrix,source,root,ids=>{
      excluded=new Set(ids);dirty=true;lastCheck=0;scene.requestRender();
    });
    const off=scene.preRender.addEventListener(update);
    function dispose(){
      disposed=true;clearTimeout(wakeup);off();pilot.dispose();current.forEach(v=>remove(v?.model));scenes.delete(scene);
    }
    scenes.set(scene,()=>({sourceTrees:source.length,resident:current.map(v=>v?.count||0),
      budgets:[nearLimit,midLimit],pending:busy}));
    update();scene.requestRender();
    return {dispose};
  }
  return {attach,diagnostics:scene=>scenes.get(scene)?.()};
})();
