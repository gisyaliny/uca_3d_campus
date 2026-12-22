"use strict";

// Resolve against this script. The immersive document reuses the campus globe's base URL.
(() => {
  const base = new URL("assets/", document.currentScript.src);
  // Surveyed fronts share one frame: ENU at spec.origin, turned so +s runs along spec.along,
  // z up from spec.groundNAVD88; blockers are [sLo,sHi,dLo,dHi] boxes, columns [s,d,r] circles.
  function surveyedPlacement(C, spec) {
    const [lon,lat] = spec.origin, [sx,sy] = spec.along;
    const frame = C.Transforms.eastNorthUpToFixedFrame(C.Cartesian3.fromDegrees(lon,lat,spec.groundNAVD88+spec.geoid));
    return C.Matrix4.multiplyByMatrix3(frame,C.Matrix3.fromRotationZ(-Math.atan2(sx,sy)),new C.Matrix4());
  }
  function surveyedBlocks(spec) {
    const [lon,lat] = spec.origin, [sx,sy] = spec.along;
    return function blocks(x,y,buffer=.2) {
      const east=(x-lon)*spec.scale[0], north=(y-lat)*spec.scale[1];
      const s=east*sx+north*sy, d=east*sy-north*sx;
      return (spec.blockers||[]).some(([lo,hi,a,b])=>lo-buffer<s && s<hi+buffer && a-buffer<d && d<b+buffer) ||
        (spec.columns||[]).some(([a,b,r])=>Math.hypot(s-a,d-b)<r+buffer);
    };
  }
  window.createStudentCenterFront = function createStudentCenterFront(C, viewer, geoid, onChange) {
    const id="UCA-ABCA284A", origin=[-92.457631,35.0779143], mx=91150,my=110950;
    const ll=(e,n)=>[origin[0]+e/mx,origin[1]+n/my];
    const target=ll(6,23.6),scene=viewer.scene;
    let model=null,spec=null,blocksAt=null,near=false,far=false,blockedStart=null,retryAt=0,state="idle";
    async function readModel(){
      if(!spec){
        const response=await fetch(new URL("student-center-north.json",base));
        if(!response.ok)throw Error("Student Center front data unavailable");
        spec=await response.json();blocksAt=surveyedBlocks(spec);
      }
      return C.Model.fromGltfAsync({...CampusEvening.modelOptions,
        url:new URL("student-center-north.glb",base).href,id,allowPicking:true,customShader:CampusEvening.emissionShader(C,Boolean(spec.ao)),
        modelMatrix:surveyedPlacement(C,spec),upAxis:C.Axis.Y,forwardAxis:C.Axis.X,shadows:C.ShadowMode.DISABLED,
        incrementallyLoadTextures:false,enableVerticalExaggeration:false
      });
    }
    function status(next){
      state=next;document.body.dataset.studentFront=next;onChange();
    }
    function failed(error){
      if(model){scene.primitives.remove(model);model=null;}
      retryAt=performance.now()+20000;status("unavailable");scene.requestRender();
      console.warn("Student Center facade unavailable.",error);
    }
    async function load(){
      status("loading");
      try{
        const detail=await readModel();
        if(far){detail.destroy();status("idle");return;}
        model=detail;
        model.show=near;
        model.readyEvent.addEventListener(()=>{if(model===detail){status("ready");scene.requestRender();}});
        model.errorEvent.addEventListener(error=>{if(model===detail)failed(error);});
        scene.primitives.add(model);scene.requestRender();
      }catch(error){failed(error);}
    }
    const description={
      idle:"Campus facade template. Detailed north entrance available nearby.",
      loading:"Campus facade template. Loading the detailed north entrance.",
      ready:"North front surveyed from the Conway footprint (mirrored pavilions), USGS LiDAR heights and two photographs (Arraz 2008, CC BY 3.0; Ronny Willhite 2016, CC BY-SA 4.0): pavilion gables, 15-bay curved curtain wall, entrance portal and letter panels. Mouldings and fixtures are interpreted; other walls use the campus template.",
      unavailable:"Campus facade template. The detailed north entrance could not be loaded."
    };
    const approach=[-17,55]; // Northwest walk visible on the 2023 orthophoto.
    document.body.dataset.studentFront=state;
    return {id,target,viewpoint:ll(...approach),description:()=>description[state],
      visit(featureId,lon,lat,yaw){
        // An unrelated deep link opens with its own assets, even at a neighboring building.
        blockedStart=featureId===id?null:[lon,lat,yaw];
      },
      update(lon,lat,yaw,height=0){
        const distance=Math.hypot((lon-target[0])*mx,(lat-target[1])*my,height);
        far=distance>220;
        if(far){
          if(model){scene.primitives.remove(model);model=null;status("idle");scene.requestRender();}
        }
        near=distance<(model?110:78);
        if(model && model.show!==near){model.show=near;scene.requestRender();}
        if(!near || model)return;
        if(blockedStart){
          const [x,y,angle]=blockedStart;
          if(Math.hypot((lon-x)*mx,(lat-y)*my)<1 && Math.abs(Math.sin((yaw-angle)/2))<.12)return;
          blockedStart=null;
        }
        const now=performance.now();
        if(!model && state!=="loading" && now>=retryAt)load();
      },
      blocks(lon,lat){
        // Skins, portal piers and the courtyard lamp; the city shell blocks the building interior.
        return near && state==="ready" && blocksAt(lon,lat);
      }
    };
  };
  // Surveyed 3D building fronts (assets/<name>.json + .glb, front frame s/d/z like Old Main).
  // Collision: spec.blockers [sLo,sHi,dLo,dHi] boxes and spec.columns [s,d,r] circles.
  window.addSurveyedFront = async function addSurveyedFront(C, viewer, name) {
    const response = await fetch(new URL(name+".json",base));
    if (!response.ok) throw Error(name+" data unavailable");
    const spec = await response.json();
    const model = await C.Model.fromGltfAsync({...CampusEvening.modelOptions,
      url:new URL(name+".glb",base).href,customShader:CampusEvening.emissionShader(C,Boolean(spec.ao)),
      id:spec.id, modelMatrix:surveyedPlacement(C,spec), upAxis:C.Axis.Y, forwardAxis:C.Axis.X,
      shadows:C.ShadowMode.DISABLED, enableVerticalExaggeration:false
    });
    model.campusSurveyedFront=true;   // shares the building id with its streamed massing; tests tell them apart
    viewer.scene.primitives.add(model);
    model.readyEvent.addEventListener(()=>viewer.scene.requestRender());
    return {id:spec.id, model, blocks:surveyedBlocks(spec), credits:spec.credits,
      setVisible(on) {model.show=Boolean(on);viewer.scene.requestRender();}};
  };
  window.addRealityEntrance = async function addRealityEntrance(C, viewer) {
    const response = await fetch(new URL("old-main-portico.json",base));
    if (!response.ok) throw Error("Old Main entrance data unavailable");
    const spec = await response.json();
    const [lon,lat] = spec.origin;
    const [sx,sy] = spec.along;
    const origin = C.Cartesian3.fromDegrees(lon,lat,spec.groundNAVD88+spec.geoid);
    const frame = C.Transforms.eastNorthUpToFixedFrame(origin);
    const turn = C.Matrix3.fromRotationZ(-Math.atan2(sx,sy));
    const placement = C.Matrix4.multiplyByMatrix3(frame,turn,new C.Matrix4());
    const model = await C.Model.fromGltfAsync({...CampusEvening.modelOptions,
      url:new URL("old-main-portico.glb",base).href,customShader:CampusEvening.emissionShader(C),
      id:spec.id, modelMatrix:placement, upAxis:C.Axis.Y, forwardAxis:C.Axis.X,
      shadows:C.ShadowMode.DISABLED, enableVerticalExaggeration:false
    });
    viewer.scene.primitives.add(model);
    model.readyEvent.addEventListener(()=>viewer.scene.requestRender());
    viewer.scene.requestRender();

    function local(x,y) {
      const east=(x-lon)*spec.scale[0], north=(y-lat)*spec.scale[1];
      return [east*sx+north*sy,east*sy-north*sx];
    }
    function heightAt(x,y) {
      const [s,d]=local(x,y);
      if (Math.abs(s)>spec.halfWidth) return null;
      const tread=spec.steps.find(([a,b])=>a<=d && d<=b);
      return tread ? spec.groundNAVD88+tread[2] : null;
    }
    function blocks(x,y,buffer=.2) {
      const [s,d]=local(x,y);
      // 3D wing facades (up to 0.65 m in front of the city shell), lamp pedestals and rails.
      if ((spec.blockers||[]).some(([lo,hi,start,end])=>lo-buffer<s && s<hi+buffer && start-buffer<d && d<end+buffer)) return true;
      if (Math.abs(s)>6.5 || d<-.5 || d>14) return false;
      return spec.roundColumns.some(([a,b,r]) => Math.hypot(s-a,d-b)<r+buffer) ||
        spec.piers.some(([lo,hi,start,end])=>lo-buffer<s && s<hi+buffer && start-buffer<d && d<end+buffer);
    }
    return {id:spec.id, model, heightAt, blocks, credits:spec.credits,
      setVisible(on) {model.show=Boolean(on);viewer.scene.requestRender();}};
  };
})();
