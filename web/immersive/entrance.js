"use strict";

// Resolve against this script. The immersive document reuses the campus globe's base URL.
(() => {
  const base = new URL("assets/", document.currentScript.src);
  window.createStudentCenterFront = function createStudentCenterFront(C, viewer, geoid, onChange) {
    const id="UCA-ABCA284A", origin=[-92.457631,35.0779143], mx=91150,my=110950;
    const ll=(e,n)=>[origin[0]+e/mx,origin[1]+n/my];
    const target=ll(6,23.6),scene=viewer.scene;
    let model=null,facadeFill,near=false,far=false,blockedStart=null,retryAt=0,state="idle";
    const center=C.Cartesian3.fromDegrees(...origin,93.7+geoid);
    const placement=C.Transforms.eastNorthUpToFixedFrame(center);
    function readModel(){
      // North-facing materials receive diffuse sky illumination in the Blender render.
      // Supply that component locally in this scene, which intentionally has no skybox.
      if(!facadeFill){facadeFill=new C.CustomShader({uniforms:{u_night:{type:C.UniformType.FLOAT,value:0}},fragmentShaderText:`
        void fragmentMain(FragmentInput fsInput, inout czm_modelMaterial material) {
          material.emissive += material.diffuse * vec3(0.20, 0.23, 0.27) * (1. - .85 * u_night);
        }`});
        CampusEvening.onChange(night=>{if(!facadeFill.isDestroyed())facadeFill.setUniform("u_night",night?1:0);});}
      return C.Model.fromGltfAsync({...CampusEvening.modelOptions,
        url:new URL("student-center-front.glb",base).href,id,allowPicking:true,customShader:facadeFill,
        modelMatrix:placement,upAxis:C.Axis.Y,forwardAxis:C.Axis.X,shadows:C.ShadowMode.DISABLED,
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
      ready:"North entrance modeled in Blender from the Conway footprint, LiDAR roofline and Ronny Willhite’s 2016 photograph. Glazing, brickwork, doors, lettering and fixtures are interpreted. Other walls use campus templates.",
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
        if(!near||state!=="ready")return false;
        const e=(lon-origin[0])*mx,n=(lat-origin[1])*my;
        if(e<3||e>24||n<23||n>32)return false;
        // Projecting portal piers and courtyard lamp; the city shell blocks the building interior.
        return Math.hypot(e-23.4,n-31.4)<.20 ||
          (Math.abs(e-4.67)<.27 && n>24.22 && n<25.55) ||
          (Math.abs(e-11.845-(n-23.36)*.27)<.27 && n>23.36 && n<24.62);
      }
    };
  };
  // Surveyed 3D building fronts (assets/<name>.json + .glb, front frame s/d/z like Old Main).
  // Collision: spec.blockers [sLo,sHi,dLo,dHi] boxes and spec.columns [s,d,r] circles.
  window.addSurveyedFront = async function addSurveyedFront(C, viewer, name) {
    const response = await fetch(new URL(name+".json",base));
    if (!response.ok) throw Error(name+" data unavailable");
    const spec = await response.json();
    const [lon,lat] = spec.origin, [sx,sy] = spec.along;
    const frame = C.Transforms.eastNorthUpToFixedFrame(C.Cartesian3.fromDegrees(lon,lat,spec.groundNAVD88+spec.geoid));
    const placement = C.Matrix4.multiplyByMatrix3(frame,C.Matrix3.fromRotationZ(-Math.atan2(sx,sy)),new C.Matrix4());
    const model = await C.Model.fromGltfAsync({...CampusEvening.modelOptions,
      url:new URL(name+".glb",base).href,customShader:CampusEvening.emissionShader(C),
      id:spec.id, modelMatrix:placement, upAxis:C.Axis.Y, forwardAxis:C.Axis.X,
      shadows:C.ShadowMode.DISABLED, enableVerticalExaggeration:false
    });
    viewer.scene.primitives.add(model);
    model.readyEvent.addEventListener(()=>viewer.scene.requestRender());
    function blocks(x,y,buffer=.2) {
      const east=(x-lon)*spec.scale[0], north=(y-lat)*spec.scale[1];
      const s=east*sx+north*sy, d=east*sy-north*sx;
      return (spec.blockers||[]).some(([lo,hi,a,b])=>lo-buffer<s && s<hi+buffer && a-buffer<d && d<b+buffer) ||
        (spec.columns||[]).some(([a,b,r])=>Math.hypot(s-a,d-b)<r+buffer);
    }
    return {id:spec.id, model, blocks, credits:spec.credits,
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
