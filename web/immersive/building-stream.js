"use strict";

(() => {
  const root=new URL("buildings/",document.currentScript.src);

  async function attach(C,viewer,shells,geoid) {
    const {scene,camera}=viewer;
    const response=await fetch(new URL("manifest.json",root));
    if(!response.ok)throw Error("The campus building catalog could not be opened.");
    const manifest=await response.json();
    // Shingle courses on pitched roof planes (globe/roof-models.js); optional.
    const roofDetail=await fetch(new URL("../../campus-data/roof-detail.json",root))
      .then(r=>r.ok?r.json():null).catch(()=>null);
    if(!roofDetail || typeof CampusRoofDetailGLSL!=="string")console.warn("Roof shingle detail unavailable on streamed models");
    const detailGLSL=roofDetail && typeof CampusRoofDetailGLSL==="string";
    // The catalog exports each building in local metres, with Y=0 at its base:
    // glTF y-up, so (x, -z) is (east, north). Roof planes carry the emissive
    // marker (0, 0, 1/256) from scripts/meshopt/roof_photo.mjs.
    // Night: the baked street-lamp light (grounds/surface-lamps.jpg) on the lower
    // storey, looked up in campus east/north metres around the grounds origin.
    const night=typeof campusSingleChannel==="function";
    const campusFrame=C.Matrix4.inverseTransformation(C.Transforms.eastNorthUpToFixedFrame(
      C.Cartesian3.fromDegrees(-92.457631,35.0779143)),new C.Matrix4());
    const nightUniforms=night?{u_lampLight:campusSingleChannel(C,"surface-lamps.jpg","u_lampLight",()=>footing),
      u_night:{type:C.UniformType.FLOAT,value:0},u_campusFromWorld:{type:C.UniformType.MAT4,value:campusFrame}}:{};
    const footing=new C.CustomShader({
      uniforms:detailGLSL?{...nightUniforms,u_roofDetail:{type:C.UniformType.SAMPLER_2D,value:new C.TextureUniform({
          url:new URL("../../campus-data/"+roofDetail.image,root).href,repeat:true,
          minificationFilter:C.TextureMinificationFilter.LINEAR_MIPMAP_LINEAR,
          magnificationFilter:C.TextureMagnificationFilter.LINEAR,maximumAnisotropy:4})},
        u_roofTile:{type:C.UniformType.VEC2,value:new C.Cartesian2(...roofDetail.tile_m)}}:nightUniforms,
      // normalMC exists only in the vertex stage.
      varyings:detailGLSL?{v_normalMC:C.VaryingType.VEC3}:{},
      vertexShaderText:detailGLSL?`
      void vertexMain(VertexInput vsInput,inout czm_modelVertexOutput vsOutput){
        v_normalMC=vsInput.attributes.normalMC;
      }`:undefined,
      fragmentShaderText:(detailGLSL?CampusRoofDetailGLSL:"")+`
      void fragmentMain(FragmentInput fsInput,inout czm_modelMaterial material){
        vec3 p=fsInput.attributes.positionMC;
        material.diffuse*=mix(.78,1.0,smoothstep(0.0,.7,p.y));
        ${detailGLSL?`
        vec3 m=normalize(v_normalMC);
        float detail=campusRoofDetail(u_roofDetail,u_roofTile,vec2(p.x,-p.z),vec3(m.x,-m.z,m.y));
        vec3 e=material.emissive;
        if(e.b>.002 && e.b<.006 && e.r<.001 && e.g<.001){
          material.emissive=vec3(0.);
          // 1 x 1 placeholder while the pattern decodes
          if(textureSize(u_roofDetail,0).x>1)material.diffuse*=detail;
        }`:""}${night?`
        vec2 campus=(u_campusFromWorld*vec4(fsInput.attributes.positionWC,1.)).xy;
        float lamp=texture(u_lampLight,(campus+vec2(720.,1450.))/vec2(1536.,2304.)).r;
        material.emissive+=u_night*lamp*lamp*(1.-smoothstep(1.,9.,p.y))*vec3(1.,.72,.42)*material.diffuse;`:""}
      }`});
    if(night && typeof CampusEvening!=="undefined")
      CampusEvening.onChange(on=>{if(!footing.isDestroyed())footing.setUniform("u_night",on?1:0);});
    const entries=new Map();
    for(const item of manifest.buildings){
      const shell=shells.get(item.id);
      if(!shell)continue;
      const ground=C.Cartesian3.fromDegrees(...item.origin,item.groundNAVD88+geoid);
      entries.set(item.id,{...item,placement:C.Transforms.eastNorthUpToFixedFrame(ground),sphere:shell.sphere});
    }

    // Walk: the few buildings at hand. Orbit on a desktop: every building in view
    // that covers enough pixels, out to 900 m (the aerial roof shells stay for the rest).
    // Phones keep the walk budget in both modes.
    const small=matchMedia("(pointer:coarse), (max-width:700px)").matches;
    const PROFILES={walk:{limit:6,budget:64,near:270,keep:340,px:60,keepPx:43},
      orbit:{limit:48,budget:192,near:900,keep:1000,px:22,keepPx:16},
      small:{limit:3,budget:32,near:270,keep:340,px:60,keepPx:43}};
    let profile=small?PROFILES.small:PROFILES.walk,limit=profile.limit,byteBudget=profile.budget*1024*1024;
    // Block-compressed (KTX2/ETC1S) copies cut texture memory about 6x. Same gate as
    // the roof atlas: http(s) only (the transcoder runs in a wasm worker), WebGL2, Basis.
    let ktx2=location.protocol!=="file:" && !window.CAMPUS_FILE_ROOT && scene.context.webgl2 &&
      C.FeatureDetection.supportsWebAssembly() && scene.context.supportsBasis;
    const slots=new Map(), retryAfter=new Map();
    let wanted=new Set(),focus,disposed=false,timer=0,wakeAt=Infinity,evictions=0,peak=0;
    let wantedSince=0,lastRank=-Infinity;
    const lastEye=new C.Cartesian3(),lastDirection=new C.Cartesian3(),delta=new C.Cartesian3();
    let lastHeight=0,lastWidth=0;

    function close(slot) {
      if(slot.active)shells.setDetailActive(slot.entry.id,false);
      if(slot.model && !slot.model.isDestroyed())scene.primitives.remove(slot.model);
      slots.delete(slot.entry.id);
      if(slot.active)evictions++;
    }

    function failed(slot,error) {
      if(slots.get(slot.entry.id)!==slot || disposed)return;
      close(slot);
      if(slot.ktx2 && ktx2){ktx2=false;console.warn("KTX2 building textures unavailable, using JPEG",error);retryAfter.set(slot.entry.id,0);lastRank=-Infinity;scene.requestRender();return;}
      retryAfter.set(slot.entry.id,performance.now()+30000);
      lastRank=-Infinity;
      console.warn("Campus building detail remains on the inventory model:",slot.entry.id,error);
      scene.requestRender();
    }

    function requestUpdate(delay) {
      const at=performance.now()+delay;
      if(at>=wakeAt)return;
      clearTimeout(timer);wakeAt=at;
      timer=setTimeout(()=>{wakeAt=Infinity;lastRank=-Infinity;scene.requestRender();},delay);
    }

    async function load(entry) {
      const slot={entry,model:null,active:false,ktx2};
      slots.set(entry.id,slot);
      peak=Math.max(peak,slots.size);
      try{
        const url=new URL((slot.ktx2?"ktx2/":"")+entry.href,root).href;
        let source={url};
        if(window.CAMPUS_FILE_ROOT){
          const response=await fetch(url);
          if(!response.ok)throw Error("Could not open "+entry.href);
          source={gltf:new Uint8Array(await response.arrayBuffer()),basePath:url};
        }
        const model=await C.Model.fromGltfAsync({...CampusEvening.modelOptions,
          ...source,modelMatrix:entry.placement,id:entry.id,customShader:footing,
          upAxis:C.Axis.Y,forwardAxis:C.Axis.X,shadows:C.ShadowMode.DISABLED,
          incrementallyLoadTextures:false,enableVerticalExaggeration:false
        });
        if(disposed || !wanted.has(entry.id)){
          model.destroy();slots.delete(entry.id);
        }else{
          slot.model=model;
          model.show=false;
          model.readyEvent.addEventListener(()=>scene.requestRender());
          model.errorEvent.addEventListener(error=>failed(slot,error));
          scene.primitives.add(model);
        }
        scene.requestRender();
      }catch(error){failed(slot,error);}
    }

    function rank(now) {
      const eye=camera.positionWC,dir=camera.directionWC;
      const {clientWidth:w,clientHeight:h}=scene.canvas;
      if(lastRank!==-Infinity && w===lastWidth && h===lastHeight &&
        C.Cartesian3.distanceSquared(eye,lastEye)<.20 && C.Cartesian3.dot(dir,lastDirection)>.99995)return;
      if(now-lastRank<150){requestUpdate(150);return;}
      lastRank=now;lastWidth=w;lastHeight=h;
      C.Cartesian3.clone(eye,lastEye);C.Cartesian3.clone(dir,lastDirection);
      const candidates=[],volume=camera.frustum.computeCullingVolume(eye,dir,camera.upWC);
      const focal=h/(2*Math.tan((camera.frustum.fovy||Math.PI/3)/2));
      for(const entry of entries.values()){
        if(now<(retryAfter.get(entry.id)||0))continue;
        const sphere=entry.sphere,radius=sphere.radius;
        const dist=C.Cartesian3.distance(eye,sphere.center),edge=Math.max(0,dist-radius);
        const retained=wanted.has(entry.id);
        if(edge>(retained?profile.keep:profile.near) || volume.computeVisibility(sphere)===C.Intersect.OUTSIDE)continue;
        const pixels=2*focal*radius/Math.max(1,dist);
        if(pixels<(retained?profile.keepPx:profile.px))continue;
        C.Cartesian3.subtract(sphere.center,eye,delta);
        const align=C.Cartesian3.dot(delta,dir)/Math.max(1,dist);
        const score=pixels*(1+Math.max(0,align))*(retained?1.2:1)*(entry.id===focus?2:1);
        candidates.push({id:entry.id,score});
      }
      candidates.sort((a,b)=>Number(b.id===focus)-Number(a.id===focus)||b.score-a.score);
      const next=new Set();
      let reserved=0;
      for(const {id} of candidates){
        const entry=entries.get(id),cost=entry.gpuBytes||entry.bytes*4;
        if(next.size && reserved+cost>byteBudget)continue;
        next.add(id);reserved+=cost;
        if(next.size===limit)break;
      }
      if([...next].some(id=>!wanted.has(id)))wantedSince=now;
      wanted=next;
    }

    function update() {
      if(disposed)return;
      const now=performance.now();
      for(const [id,until] of retryAfter){
        if(now<until)requestUpdate(until-now);
        else {retryAfter.delete(id);lastRank=-Infinity;}
      }
      rank(now);
      let loading=0;
      for(const [id,slot] of slots){
        if(!wanted.has(id) && slot.model){close(slot);continue;}
        if(!slot.active && slot.model?.ready && shells.setDetailActive(id,true)){
          slot.model.show=true;slot.active=true;
          const stats=slot.model.statistics;
          slot.entry.gpuBytes=stats.geometryByteLength+stats.texturesByteLength;
          lastRank=-Infinity;
        }
        if(!slot.active)loading++;
      }
      // A camera passing over a block need not allocate its facade textures.
      if(now-wantedSince<110){requestUpdate(120);return;}
      for(const id of wanted){
        if(loading>=2 || slots.size>=limit)break;
        if(!slots.has(id)){loading++;load(entries.get(id));}
      }
      if(loading)requestUpdate(150);
    }
    const unsubscribe=scene.preRender.addEventListener(update);
    scene.requestRender();
    return {
      setFocus(id){if(focus!==id){focus=id;lastRank=-Infinity;scene.requestRender();}},
      // aerial: true in orbit mode (no effect on phones)
      setAerial(aerial){
        const next=small?PROFILES.small:aerial?PROFILES.orbit:PROFILES.walk;
        if(next===profile)return;
        profile=next;limit=next.limit;byteBudget=next.budget*1024*1024;lastRank=-Infinity;scene.requestRender();
      },
      describe(id){return entries.get(id)?.wallSource;},
      stats(){return {inventory:entries.size,limit,peak,evictions,resident:slots.size,byteBudget,
        loadedGpuBytes:[...slots.values()].reduce((sum,slot)=>sum+(slot.active?slot.entry.gpuBytes||0:0),0),
        active:[...slots].filter(([,slot])=>slot.active).map(([id])=>id)};},
      destroy(){disposed=true;unsubscribe();clearTimeout(timer);for(const slot of [...slots.values()])close(slot);footing.destroy();}
    };
  }
  window.CampusBuildingStream={attach};
})();
