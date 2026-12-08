"use strict";

// A batched canopy covers the inventory. Only the closest, visible trees need
// the photographed, alpha-tested branch meshes and real-time shadow geometry.
(() => {
  const assets=new URL("nature/",document.currentScript.src);
  const dataset=new URL("../../landscape-data/trees.json",assets);
  const nearDistance=85,cellSize=80,perVariant=8,maxNear=24;

  window.addRealityNature=async function addRealityNature(C,viewer,terrain) {
    const [response,dem]=await Promise.all([fetch(dataset),terrain.load()]);
    if(!response.ok)throw Error("The surveyed campus tree crowns could not be opened.");
    const data=await response.json(),scene=viewer.scene;
    // Cesium's translucent shadow pass evaluates the material fragment. Its
    // opaque shadow pass skips it, which casts the full rectangular leaf card.
    const leaves=new C.CustomShader({fragmentShaderText:`
      void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material) {
        if (material.alpha < 0.31) discard;
        material.alpha = 1.0;
      }`});
    const batch=scene.primitives.add(new C.BillboardCollection({scene,blendOption:C.BlendOption.OPAQUE_AND_TRANSLUCENT}));
    const cells=new Map(),trees=[],pools=[[],[],[]],pending=[0,0,0];
    const assigned=new Map(),failures=[0,0,0];
    const credit=new C.Credit("Trees: USGS 3DEP · CC0 foliage by para and bark by Rob Tuytel / Poly Haven",false);
    const gridKey=(x,y)=>x+","+y;
    for(let i=0;i<data.trees.length;i++){
      const [lon,lat,height,radius]=data.trees[i];
      const z=dem.sample(lon,lat);
      if(!Number.isFinite(z))continue;
      const root=C.Cartesian3.fromDegrees(lon,lat,z-27.96);
      const matrix=C.Transforms.headingPitchRollToFixedFrame(root,new C.HeadingPitchRoll(i*2.39996323,0,0));
      C.Matrix4.multiplyByScale(matrix,new C.Cartesian3(radius/5,radius/5,height/14),matrix);
      const anchor=C.Cartesian3.fromDegrees(lon,lat,z-27.96+height*.5);
      const kind=((i*703+Math.floor(lon*1e6))%3+3)%3;
      const east=(lon+92.465)*91150,north=(lat-35.064)*110950;
      const row={i,height,radius,kind,matrix,anchor,east,north,card:batch.add({position:anchor,sizeInMeters:true,
        horizontalOrigin:C.HorizontalOrigin.CENTER,verticalOrigin:C.VerticalOrigin.CENTER,id:undefined})};
      const key=gridKey(Math.floor(east/cellSize),Math.floor(north/cellSize));
      if(!cells.has(key))cells.set(key,[]);cells.get(key).push(row);trees.push(row);
    }
    let enabled=true,shadows=true,pitchBand=-1,wanted=[],disposed=false;
    let lastPosition,lastDirection;
    const scratch=new C.Cartesian3();
    function orientCards() {
      const pitch=-C.Math.toDegrees(viewer.camera.pitch);
      const next=pitch>60?75:pitch>22?40:0;
      if(next===pitchBand)return;
      pitchBand=next;
      const a=C.Math.toRadians(next),sin=Math.sin(a),cos=Math.cos(a);
      const urls=[0,1,2].map(i=>new URL("crown-"+i+"-"+next+".png",assets).href);
      for(const t of trees){
        t.card.image=urls[t.kind];t.card.width=2*t.radius;
        t.card.height=t.height*cos+2*t.radius*sin;
      }
    }
    function assign(t,slot){
      slot.tree=t;assigned.set(t,slot);
      slot.model.modelMatrix=C.Matrix4.clone(t.matrix);
      slot.model.show=enabled;t.card.show=!slot.model.ready;
    }
    function reconcile() {
      if(disposed)return;
      const set=new Set(wanted);
      for(const [t,slot] of assigned)if(!set.has(t)){
        assigned.delete(t);slot.tree=null;slot.model.show=false;t.card.show=true;
      }
      const need=[0,0,0];
      for(const t of wanted){
        if(assigned.has(t))continue;
        const slot=pools[t.kind].find(p=>!p.tree);
        if(slot)assign(t,slot);else need[t.kind]++;
      }
      for(let kind=0;kind<3;kind++){
        if(failures[kind]>Date.now())continue;
        const missing=Math.min(need[kind]-pending[kind],perVariant-pools[kind].length-pending[kind]);
        for(let n=0;n<missing && pending.reduce((a,b)=>a+b,0)<3;n++) {
          pending[kind]++;
          C.Model.fromGltfAsync({url:new URL("tree-"+kind+".glb",assets).href,
            modelMatrix:(wanted.find(t=>t.kind===kind) || trees[0]).matrix,
            show:false,allowPicking:false,customShader:leaves,shadows:shadows?C.ShadowMode.ENABLED:C.ShadowMode.DISABLED,
            upAxis:C.Axis.Y,forwardAxis:C.Axis.X,enableVerticalExaggeration:false}).then(model=>{
              if(disposed){model.destroy();return;}
              scene.primitives.add(model);const slot={model,tree:null};pools[kind].push(slot);
              model.readyEvent.addEventListener(()=>{
                if(slot.tree)slot.tree.card.show=false;
                scene.requestRender();
              });
            }).catch(error=>{failures[kind]=Date.now()+30000;console.warn("Tree detail unavailable.",error);})
            .finally(()=>{pending[kind]--;if(!disposed){reconcile();scene.requestRender();}});
        }
      }
    }
    function update(force=false) {
      if(!enabled || disposed)return;
      const camera=viewer.camera,eye=camera.positionWC,heading=camera.directionWC;
      orientCards();
      if(!force && lastPosition && C.Cartesian3.distanceSquared(eye,lastPosition)<9 &&
          C.Cartesian3.dot(heading,lastDirection)>.967)return;
      lastPosition=C.Cartesian3.clone(eye,lastPosition);lastDirection=C.Cartesian3.clone(heading,lastDirection);
      const pos=camera.positionCartographic,lon=C.Math.toDegrees(pos.longitude),lat=C.Math.toDegrees(pos.latitude);
      const east=(lon+92.465)*91150,north=(lat-35.064)*110950;
      const cx=Math.floor(east/cellSize),cy=Math.floor(north/cellSize);
      const candidates=[];
      for(let y=cy-2;y<=cy+2;y++)for(let x=cx-2;x<=cx+2;x++)for(const t of cells.get(gridKey(x,y))||[]){
        C.Cartesian3.subtract(t.anchor,eye,scratch);
        const d=C.Cartesian3.magnitudeSquared(scratch),ahead=C.Cartesian3.dot(scratch,heading);
        if(d>nearDistance*nearDistance || (ahead < -t.radius && d>12*12))continue;
        // Reserve the detailed models for the visible approach, including
        // adjacent trees whose crown extends into the peripheral field of view.
        if(ahead<.34*Math.sqrt(d)-t.radius && d>24*24)continue;
        candidates.push([d-(assigned.has(t)?25:0),t]);
      }
      candidates.sort((a,b)=>a[0]-b[0]);
      const count=[0,0,0];wanted=[];
      for(const [,t] of candidates)if(count[t.kind]<perVariant && wanted.length<maxNear){wanted.push(t);count[t.kind]++;}
      reconcile();
    }
    const remove=scene.preUpdate.addEventListener(()=>update());
    const addCredit=scene.preRender.addEventListener(()=>{if(enabled)scene.frameState.creditDisplay.addCreditToNextFrame(credit);});
    update(true);scene.requestRender();
    return {
      get count(){return trees.length;},
      get detailedCount(){return [...assigned.values()].filter(s=>s.model.ready && s.model.show).length;},
      get activeModels(){return [...assigned.values()].map(s=>s.model);},
      setVisible(value){enabled=Boolean(value);batch.show=enabled;for(const s of assigned.values())s.model.show=enabled;
        if(enabled)update(true);scene.requestRender();},
      setShadows(value){shadows=Boolean(value);for(const group of pools)for(const s of group)
        s.model.shadows=shadows?C.ShadowMode.ENABLED:C.ShadowMode.DISABLED;scene.requestRender();},
      destroy(){disposed=true;remove();addCredit();scene.primitives.remove(batch);
        for(const group of pools)for(const s of group)scene.primitives.remove(s.model);leaves.destroy();}
    };
  };
})();
