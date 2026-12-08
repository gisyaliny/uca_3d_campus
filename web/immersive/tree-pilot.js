"use strict";

window.CampusTreePilot=(()=>{
  const studies=new WeakMap();
  // Mapped canopy IDs on the south side of Harding Plaza, in the published campus tree inventory.
  const ids=[1503,1497];
  function attach(C,scene,matrix,trees,root,requestMesh){
    const rows=ids.map(i=>trees[i]),inverse=C.Matrix4.inverseTransformation(matrix,new C.Matrix4());
    const camera=new C.Cartesian3(),center=new C.Cartesian3();
    for(const r of rows){center.x+=r[0]/2;center.y+=r[1]/2;center.z+=r[2]/2;}
    const $=id=>document.getElementById(id);
    const campus=new URL("splats/",root),mesh=$("tree-mesh"),gaussian=$("tree-gaussian"),panel=$("tree-pilot");
    const initial=document.body.dataset.treeChoice;
    let choice=initial||(document.body.dataset.treeTour==="true"?"gaussian":"mesh"),renderer=null,gate=false,applied=false,requested=false;
    let disposed=false,busy=false,controller=null,error="",state="",distance=Infinity;
    const compact=matchMedia("(pointer:coarse), (max-width:700px)").matches,limit=compact?54000:100000;
    function render(){if(!disposed)scene.requestRender();}
    function publish(){
      const next=applied&&renderer?"gaussian":error&&gate&&choice==="gaussian"?"unavailable":
        gate&&choice==="gaussian"?"loading":"mesh";
      state=next;if(document.body.dataset.treeRender!==next)document.body.dataset.treeRender=next;
      for(const [button,value] of [[mesh,"mesh"],[gaussian,"gaussian"]]){
        const pressed=String(choice===value);if(button.getAttribute("aria-pressed")!==pressed)button.setAttribute("aria-pressed",pressed);
      }
      const text=next==="unavailable"?"Gaussian detail unavailable · Blender trees shown":
        next==="loading"?"Opening captured tree…":next==="gaussian"?"Two mapped trees · captured reference":
        gate?"Two mapped trees · Blender geometry":"Walk closer for Gaussian detail";
      if($("tree-render-status").textContent!==text)$("tree-render-status").textContent=text;
    }
    function release(){
      if(renderer&&!applied){scene.primitives.remove(renderer);renderer=null;}
    }
    function request(value){
      if(requested===value)return;
      requested=value;requestMesh(value?ids:[]);
    }
    async function load(){
      if(disposed||busy||renderer||error)return;
      busy=true;controller=new AbortController();
      const signal=controller.signal;
      try{
        async function fetchAsset(name){
          const response=await fetch(new URL(name,campus),{signal});if(!response.ok)throw Error(name);return response;
        }
        const [raw,meta]=await Promise.all([fetchAsset("deciduous.splat").then(r=>r.arrayBuffer()),fetchAsset("deciduous.json").then(r=>r.json())]);
        if(disposed||signal.aborted||!gate||choice!=="gaussian")return;
        const bytes=new Uint8Array(raw);
        if(meta.count && meta.count!==bytes.length/32)throw Error("Incomplete captured tree");
        const radius=meta.crownRadius;
        const p=PlazaGaussianRenderer.create(C,scene,matrix,bytes,rows,radius,limit);
        renderer=scene.primitives.add(p);
        const credit=$("tree-source");credit.textContent=meta.credit||meta.title||"Captured tree source";
        credit.href=meta.sourceUrl||meta.sourceURL||new URL("deciduous.json",campus).href;
        $("tree-license").textContent=meta.license||"";
        request(true);
      }catch(e){
        if(!signal.aborted&&!disposed){error=String(e.message||e);request(false);console.warn("Captured plaza tree unavailable",error);}
      }finally{busy=false;controller=null;publish();render();}
    }
    function update(){
      if(disposed)return;
      C.Matrix4.multiplyByPoint(inverse,scene.camera.positionWC,camera);
      distance=C.Cartesian3.distance(camera,center);
      gate=document.body.dataset.cameraMode==="walk"&&distance<(gate?64:55);
      const hidden=!(document.body.dataset.treeTour==="true"&&document.body.dataset.cameraMode==="walk"&&distance<78);
      if(panel.hidden!==hidden)panel.hidden=hidden;
      if(gate&&choice==="gaussian"&&!error){if(renderer)request(true);else load();}
      else{if(busy)controller?.abort();request(false);if(distance>80&&!applied)release();}
      publish();
    }
    function select(next){
      choice=next;document.body.dataset.treeChoice=next;error="";
      const u=new URL(location.href);
      if(location.protocol==="file:"){const q=new URLSearchParams(u.hash.slice(1));q.set("trees",choice);u.hash=q.toString();}
      else{u.searchParams.set("trees",choice);}
      history.replaceState(history.state,"",u);
      update();render();
    }
    mesh.onclick=()=>select("mesh");gaussian.onclick=()=>select("gaussian");
    const off=scene.preRender.addEventListener(update);
    const api={committed(hiddenIds){
      applied=ids.every(id=>hiddenIds.has(id));
      if(renderer)renderer.show=applied;
      if(!applied&&distance>80)release();
      publish();render();
    },dispose(){disposed=true;off();controller?.abort();applied=false;release();studies.delete(scene);},
    stats:()=>({state,active:!!renderer?.show,splatCount:renderer?.show?renderer.stats().splatCount:0,
      treeCount:applied?ids.length:0,meshHidden:applied,visibleIds:applied?[...ids]:[],choice,gate,distance,error,
      sortedFrames:renderer?.stats().sorts||0,renderedFrames:renderer?.stats().frames||0,lastSortMs:renderer?.stats().lastSortMs||0,
      gpuBytes:renderer?.stats().gpuBytes||0})};
    studies.set(scene,api);update();return api;
  }
  return {attach,diagnostics:scene=>studies.get(scene)?.stats()};
})();
