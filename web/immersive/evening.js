"use strict";

// The campus clock, sky and ambient light stay fixed across every streamed model.
// Two fixed scenes, no real-time shadows or lights: "day" is the fixed evening
// sun of the baked ground shadows; "night" (the default) dims the sun to
// moonlight, turns the baked shadows off and the baked street-lamp light on
// (scripts/bake_lamp_light.py). Shaders follow through CampusEvening.onChange.
const CampusEvening=(()=>{
  let modelOptions,night=true,scenes,viewer_,C_,dayAmbient;
  const listeners=new Set();
  function apply(C,viewer){
    viewer_=viewer;C_=C;
    const scene=viewer.scene;
    const time=C.JulianDate.fromIso8601("2025-10-15T23:20:00Z");
    viewer.clock.currentTime=time;
    viewer.clock.shouldAnimate=false;
    const enu=C.Transforms.eastNorthUpToFixedFrame(C.Cartesian3.fromDegrees(-92.457631,35.0779143));
    const direction=C.Matrix4.multiplyByPointAsVector(enu,new C.Cartesian3(.82,.25,-.50),new C.Cartesian3());
    C.Cartesian3.normalize(direction,direction);
    const moonDirection=C.Matrix4.multiplyByPointAsVector(enu,new C.Cartesian3(-.35,-.45,-.82),new C.Cartesian3());
    if(scene.skyAtmosphere)scene.skyAtmosphere.show=false;
    if(scene.sun)scene.sun.show=false;
    if(scene.moon)scene.moon.show=false;
    scene.fog.enabled=false;
    const ambient=C.DynamicEnvironmentMapManager.DEFAULT_SPHERICAL_HARMONIC_COEFFICIENTS.slice();
    // Models read this array every frame, so switching scenes edits it in place.
    // (Their ambient also scales with scene.light.intensity.)
    ambient[0]=new C.Cartesian3(.67,.68,.72);
    dayAmbient=ambient.map(c=>C.Cartesian3.clone(c));
    ambient.forEach((c,i)=>{ambient[i]=C.Cartesian3.clone(c);});
    scenes={
      day:{light:new C.DirectionalLight({direction,color:C.Color.fromCssColorString("#ffe0c4"),intensity:1.14}),
        background:C.Color.fromCssColorString("#e5c6b6"),sky:new C.SkyBox({sources:skyFaces(C,time,enu,false)}),
        ambient:new C.Cartesian3(1,1,1),splat:new C.Cartesian3(1,1,1)},
      night:{light:new C.DirectionalLight({direction:C.Cartesian3.normalize(moonDirection,moonDirection),
          color:C.Color.fromCssColorString("#9fb4e0"),intensity:.15}),
        background:C.Color.fromCssColorString("#0d1424"),sky:new C.SkyBox({sources:skyFaces(C,time,enu,true)}),
        ambient:new C.Cartesian3(.12,.15,.24),splat:new C.Cartesian3(.14,.17,.25)}   // moonlit sky: dim and blue
    };
    modelOptions={environmentMapOptions:{enabled:false},imageBasedLighting:new C.ImageBasedLighting({
      sphericalHarmonicCoefficients:ambient,imageBasedLightingFactor:new C.Cartesian2(1,0)
    })};
    set(night);
  }
  function set(value){
    night=!!value;
    const s=scenes[night?"night":"day"],scene=viewer_.scene;
    scene.light=s.light;scene.backgroundColor=s.background;scene.skyBox=s.sky;
    modelOptions.imageBasedLighting.sphericalHarmonicCoefficients.forEach((c,i)=>
      C_.Cartesian3.multiplyComponents(dayAmbient[i],s.ambient,c));
    for(const fn of listeners)fn(night);
    scene.requestRender();
  }
  function skyFaces(C,time,enu,dark){
    // Project skybox rays to campus east/north/up once, when the scene opens.
    const local=C.Matrix3.transpose(C.Matrix4.getMatrix3(enu,new C.Matrix3()),new C.Matrix3());
    const basis=C.Matrix3.multiply(local,C.Transforms.computeTemeToPseudoFixedMatrix(time),new C.Matrix3());
    const faces={positiveX:(u,v)=>[1,-v,-u],negativeX:(u,v)=>[-1,-v,u],
      positiveY:(u,v)=>[u,1,v],negativeY:(u,v)=>[u,-1,-v],
      positiveZ:(u,v)=>[u,-v,1],negativeZ:(u,v)=>[-u,-v,-1]};
    // Night faces are finer, to hold point stars; the day sky is a smooth gradient.
    const result={},size=dark?512:64;
    // Deterministic hash, so the star field is the same on every visit.
    const hash=n=>{n=Math.imul(n^(n>>>16),0x45d9f3b);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296;};
    let face=0;
    for(const [name,ray] of Object.entries(faces)){
      face++;
      const canvas=document.createElement("canvas");canvas.width=canvas.height=size;
      const ctx=canvas.getContext("2d"),img=ctx.createImageData(size,size);
      for(let y=0;y<size;y++)for(let x=0;x<size;x++){
        const [a,b,c]=ray(2*(x+.5)/size-1,1-2*(y+.5)/size);
        const norm=Math.hypot(a,b,c);
        const east=(basis[0]*a+basis[3]*b+basis[6]*c)/norm;
        const up=Math.max(0,(basis[2]*a+basis[5]*b+basis[8]*c)/norm);
        const t=Math.sqrt(up),warm=Math.pow(Math.max(0,-east),4)*(1-t);
        const i=4*(y*size+x);
        // Night: deep blue overhead, a faint town glow at the horizon.
        // Day: clear blue overhead, pale at the horizon, warm toward the sun.
        let r=dark?13+38*(1-t)**3:205-131*t+32*warm;
        let g=dark?20+34*(1-t)**3:218-90*t+3*warm;
        let bl=dark?36+40*(1-t)**3:232-31*t-27*warm;
        if(dark){
          // Stars thin out into the horizon glow; a few bright, most faint;
          // colour from blue-white to warm.
          const k=(face*size+y)*size+x,density=.0032*Math.min(1,Math.max(0,(up-.04)/.25));
          if(hash(k)<density){
            const level=40+215*hash(k+7919)**4,tone=hash(k+104729)-.5;
            r+=level*(1+.25*tone);g+=level;bl+=level*(1-.25*tone);
          }
        }
        img.data[i]=Math.min(255,r);img.data[i+1]=Math.min(255,g);img.data[i+2]=Math.min(255,bl);
        img.data[i+3]=255;
      }
      ctx.putImageData(img,0,0);result[name]=canvas;
    }
    return result;
  }
  // Baked emission (photographed facades) dims to moonlight at night; the lamp
  // globes of the authored fronts (base colour GLOBE in scripts/old_main_front_3d.py)
  // light up instead. Their light on the ground is baked (scripts/bake_lamp_light.py).
  // ao: models with baked ambient occlusion in COLOR_0 (scripts/front_kit.bake_ao) also scale
  // the baked fill light by it; only such models may use this variant (others lack color_0).
  const emission={};
  function emissionShader(C,ao=false){
    if(emission[ao])return emission[ao];
    const shader=new C.CustomShader({uniforms:{u_night:{type:C.UniformType.FLOAT,value:0}},fragmentShaderText:`
      void fragmentMain(FragmentInput fsInput,inout czm_modelMaterial material){
        ${ao?"material.emissive*=fsInput.attributes.color_0.rgb;":""}
        if(distance(material.diffuse,vec3(.95,.91,.78))<.01)material.emissive=mix(material.emissive,vec3(1.,.80,.52)*2.4,u_night);
        else material.emissive*=1.-.82*u_night;
        // Glass (the only materials under roughness .2): Fresnel reflection of an analytic sky, since
        // specular IBL is off scene-wide. Up = the ellipsoid normal at the fragment.
        if(material.roughness<.2){
          vec3 v=normalize(fsInput.attributes.positionEC),n=normalize(material.normalEC);
          float up=dot(czm_inverseViewRotation*reflect(v,n),normalize(fsInput.attributes.positionWC));
          vec3 sky=up<0.?vec3(.16,.17,.15):mix(vec3(.62,.70,.78),vec3(.26,.42,.66),sqrt(up));
          float f=mix(.18,1.,pow(1.-abs(dot(v,n)),5.));
          material.diffuse*=1.-f;
          material.emissive+=sky*f*mix(1.,.06,u_night);
        }
      }`});
    onChange(night=>shader.setUniform("u_night",night?1:0));
    return emission[ao]=shader;
  }
  // fn(night) now and on every switch.
  function onChange(fn){listeners.add(fn);fn(night);return ()=>listeners.delete(fn);}
  return {apply,set,onChange,emissionShader,get night(){return night;},get modelOptions(){return modelOptions;},
    get splatLight(){return scenes?.[night?"night":"day"].splat;}};
})();
