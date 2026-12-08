"use strict";

// The rounded Blender undergrowth supplies distant shape. Nearby, the same
// reusable Gaussian leaf spray adds soft silhouettes and small individual leaves.
window.CampusShrubs=(()=>{
  const scenes=new WeakMap();
  async function attach(C,scene,matrix,root,indexName){
    const response=await fetch(new URL(indexName,root));
    if(!response.ok)throw Error("Cannot open shrub layout");
    const spec=await response.json();
    const inverse=C.Matrix4.inverseTransformation(matrix,new C.Matrix4()),eye=new C.Cartesian3();
    const beds=spec.groups.map(group=>{
      const center=new C.Cartesian3();
      for(const [x,y,z] of group.rows){center.x+=x;center.y+=y;center.z+=z;}
      C.Cartesian3.divideByScalar(center,group.rows.length,center);
      return {...group,center,extent:Math.max(...group.rows.map(([x,y])=>Math.hypot(x-center.x,y-center.y))),model:null};
    });
    let data=null,fetching=false,retryAfter=0,dead=false;
    function draw(){if(!dead)scene.requestRender();}
    async function load(){
      fetching=true;
      try{
        const r=await fetch(new URL(spec.asset,root));if(!r.ok)throw Error(spec.asset);
        const bytes=new Uint8Array(await r.arrayBuffer());
        if(bytes.byteLength!==spec.splatsPerShrub*32)throw Error("Incomplete shrub library");
        if(!dead)data=bytes;
      }catch(err){retryAfter=performance.now()+30000;console.warn("Shrub foliage unavailable",err);}
      finally{fetching=false;draw();}
    }
    function update(){
      if(dead)return;
      C.Matrix4.multiplyByPoint(inverse,scene.camera.positionWC,eye);
      for(const bed of beds){
        const meters=C.Cartesian3.distance(eye,bed.center)-bed.extent;
        if(bed.model&&meters>82){scene.primitives.remove(bed.model);bed.model=null;}
        if(bed.model||meters>60||performance.now()<retryAfter)continue;
        if(!data){if(!fetching)load();continue;}
        try{
          const model=PlazaGaussianRenderer.create(C,scene,matrix,data,bed.rows,1,spec.splatsPerShrub*bed.rows.length,true);
          bed.model=scene.primitives.add(model);model.show=true;draw();
        }catch(err){retryAfter=performance.now()+30000;console.warn("Shrub foliage unavailable",err);}
      }
    }
    const off=scene.preRender.addEventListener(update);
    const api={dispose(){dead=true;off();for(const b of beds)if(b.model)scene.primitives.remove(b.model);scenes.delete(scene);data=null;},
      stats:()=>({loaded:beds.filter(b=>b.model).map(b=>b.name),
        plants:beds.filter(b=>b.model).reduce((n,b)=>n+b.rows.length,0),
        splats:beds.reduce((n,b)=>n+(b.model?.stats().splatCount||0),0),buffers:beds.reduce((n,b)=>n+(b.model?.stats().gpuBytes||0),0)})};
    scenes.set(scene,api);update();return api;
  }
  return {attach,diagnostics:scene=>scenes.get(scene)?.stats()};
})();
