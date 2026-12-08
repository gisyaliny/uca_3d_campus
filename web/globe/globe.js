"use strict";

const field = id => document.getElementById(id);
const aerialExtent = [-92.464,35.064,-92.450,35.086];
field("mobile-tools").onclick = () => {
  const open=document.body.classList.toggle("tools-expanded");
  field("mobile-tools").setAttribute("aria-expanded",String(open));
  field("mobile-tools").setAttribute("aria-label",open?"Hide campus tools":"Show campus tools");
};
field("panel-toggle").onclick = () => {
  const hidden=document.body.classList.toggle("tools-hidden");
  const label=hidden?"Show campus tools":"Hide campus tools";
  field("panel-toggle").setAttribute("aria-expanded",String(!hidden));
  field("panel-toggle").setAttribute("aria-label",label);
  field("panel-toggle").title=label;
};
field("globe-search").onsubmit=e=>e.preventDefault();
const dismissPreview=()=>{field("map-preview").hidden=true;};
// Move straight into the live map whenever the visitor chooses a map action.
field("map-preview").addEventListener("pointerdown",dismissPreview,{once:true});
field("map-preview").addEventListener("wheel",dismissPreview,{once:true,passive:true});
async function loadGlobe() {
  const C = window.Cesium;
  const data = await Promise.all(["../data/campus-model.geojson","../data/terrain.json","street-labels.json"].map(async file => {
    const response = await fetch(file);
    if (!response.ok) throw Error(file+" could not be loaded");
    return response.json();
  }));
  const [footprints, grid, streets] = data;
  const viewer = new C.Viewer("earth", {
    baseLayer:false, baseLayerPicker:false, animation:false, timeline:false, geocoder:false,
    homeButton:false, sceneModePicker:false, navigationHelpButton:false, fullscreenButton:false,
    selectionIndicator:false, infoBox:false, skyBox:false, skyAtmosphere:false,
    terrainProvider: campusTerrain(C, grid), requestRenderMode:true, maximumRenderTimeChange:Infinity
  });
  viewer.scene.globe.baseColor = C.Color.fromCssColorString("#d7d9d0");
  viewer.scene.globe.depthTestAgainstTerrain = true;
  viewer.scene.backgroundColor = C.Color.fromCssColorString("#e0e7ea");
  const records = [], owners = new Map();
  let photoModels, current, observedFacade;
  for (const feature of footprints.features) {
    const p = feature.properties;
    const polygons = feature.geometry.type === "Polygon" ? [feature.geometry.coordinates] : feature.geometry.coordinates;
    const coords = polygons.flatMap(poly => poly[0]);
    const base=Number.isFinite(p.ground_m)?p.ground_m+geoidSeparation:elevation(grid,...coords[0]);
    const sphere=C.BoundingSphere.fromPoints(coords.map(([lon,lat])=>C.Cartesian3.fromDegrees(lon,lat,base+p.display_height_m)));
    const record = {p, sphere,anchor:sphere.center};
    owners.set(p.uca_bldg_id,record);
    records.push(record);
    const option = document.createElement("option");
    option.value = p.name;
    field("buildings").append(option);
  }
  const center = C.Cartesian3.fromDegrees(-92.4574,35.0760,elevation(grid,-92.4574,35.0760));
  function home(animate=true) {
    if(animate)walk?.leaveEye();
    const sphere=new C.BoundingSphere(center,950);
    const offset=new C.HeadingPitchRange(C.Math.toRadians(8),C.Math.toRadians(-55),3250);
    if(animate)viewer.camera.flyToBoundingSphere(sphere,{duration:.6,offset});
    else {viewer.camera.viewBoundingSphere(sphere,offset);viewer.camera.lookAtTransform(C.Matrix4.IDENTITY);}
  }
  function select(record, fly) {
    if(fly)walk?.leaveEye();
    const newPlace=record!==current;
    current = record;
    const suffix=record?"?building="+encodeURIComponent(record.p.uca_bldg_id):"";
    field("immersive-open").href="../immersive/"+suffix;
    field("atlas-open").href="../"+suffix;
    photoModels?.setSelected(record?.p.uca_bldg_id || null);
    field("record").hidden = !record;
    if (record) {
      dismissPreview();
      const p=record.p,h=p;
      if(document.body.classList.contains("tools-hidden"))field("panel-toggle").click();
      if(newPlace&&!document.body.classList.contains("field-walk-open"))field("record").parentElement.scrollTop=0;
      field("record-reality").href=field("immersive-open").href;
      field("name").textContent = p.name;
      BuildingPhotos.render(field("record-photos"),p,"../");
      field("attributes").textContent = [p.function ? p.function+" · "+p.use : p.use, Number(p.footprint_area_m2).toLocaleString()+" m² footprint",
        Number.isFinite(h.height_m) ? h.height_m+" m estimated height" : "Height unavailable"].join(" · ");
      field("provenance").textContent = [p.source, h.height_source, h.height_quality].filter(Boolean).join(" · ");
      const photoLink = field("photo-detail");
      field("record-walk").hidden=!walkBuildingIds.has(p.uca_bldg_id);
      field("record-walk").onclick=()=>walk.open(p.uca_bldg_id);
      photoLink.hidden = !record.photo?.slug;
      field("atlas-detail").href="../?building="+encodeURIComponent(p.uca_bldg_id);
      field("sources").replaceChildren();
      if(record.photo) {
        if(record.photo.slug) photoLink.href="../reality/?building="+record.photo.slug;
        for(const [label,value] of [["Campus ID",p.uca_bldg_id],["Geometry",record.photo.geometryLabel],["Roof",record.photo.roofLabel],
          ["Façade",field("facades").checked?record.photo.wallLabel:"Neutral model surface"]]){
          const dt=document.createElement("dt"),dd=document.createElement("dd");
          dt.textContent=label;dd.textContent=value;field("sources").append(dt,dd);
        }
      }
      const sphere=record.photo?.sphere || record.sphere;
      if(fly)viewer.camera.flyToBoundingSphere(sphere,{duration:.8,offset:new C.HeadingPitchRange(.24,-.58,Math.max(33,sphere.radius*3.65))});
    }
    viewer.scene.requestRender();
  }
  function find() {
    const term = field("building").value.toLowerCase().trim();
    const labels = r => [r.p.name, r.p.uca_bldg_id, ...(r.p.aliases || [])].map(v=>v.toLowerCase());
    const matches = term ? records.filter(r=>labels(r).some(v=>v.includes(term))) : [];
    const match = matches.find(r=>labels(r).includes(term)) || matches[0];
    field("status").textContent = match ? "Selected from the campus inventory." : term?"No match. Try a building name, abbreviation or campus ID.":"Enter a building name, abbreviation or campus ID.";
    field("status").parentElement.toggleAttribute("data-alert",!match);
    select(match,true);
  }
  field("home").onclick = ()=>{dismissPreview();select(null,false);home();};
  field("globe-search").onsubmit=e=>{e.preventDefault();find();};
  field("clear-building").onclick=()=>{select(null,false);field("building").focus({preventScroll:true});};
  for(const button of document.querySelectorAll("[data-place]"))button.onclick=()=>{
    field("building").value=button.dataset.place;find();
  };
  const viewport=field("earth");
  const resize=new ResizeObserver(()=>{viewer.resize();viewer.scene.requestRender();});
  resize.observe(viewport);
  function centerGround(){
    const ray=viewer.camera.getPickRay(new C.Cartesian2(viewport.clientWidth/2,viewport.clientHeight/2));
    return ray && viewer.scene.globe.pick(ray,viewer.scene);
  }
  field("north").onclick=()=>{
    dismissPreview();
    const target=centerGround();
    if(!target){home();return;}
    walk?.leaveEye();
    const range=C.Cartesian3.distance(target,viewer.camera.positionWC);
    viewer.camera.flyToBoundingSphere(new C.BoundingSphere(target,1),{duration:.45,
      offset:new C.HeadingPitchRange(0,Math.min(-.12,viewer.camera.pitch),range)});
  };
  viewer.scene.preRender.addEventListener(()=>{
    field("needle").style.transform="rotate("+(-viewer.camera.heading)+"rad)";
  });
  for(const [id,inward] of [["zoom-in",true],["zoom-out",false]]){
    field(id).onclick=()=>{
      dismissPreview();
      const target=centerGround();
      const distance=target?C.Cartesian3.distance(target,viewer.camera.positionWC):viewer.camera.positionCartographic.height;
      if(inward && distance<5)return;
      walk?.leaveEye();
      if(inward)viewer.camera.zoomIn(Math.max(.5,distance*.32));
      else viewer.camera.zoomOut(Math.max(3,distance*.45));
      viewer.scene.requestRender();
    };
  }
  let walk;
  viewer.screenSpaceEventHandler.setInputAction(event => {
    const pick = viewer.scene.pick(event.position);
    if(pick?.id?.walkStop !== undefined){walk.chooseStop(pick.id.walkStop);return;}
    if(pick?.id?.walkLeg !== undefined){walk.chooseLeg(pick.id.walkLeg);return;}
    select(pick && pick.id ? owners.get(typeof pick.id==="string" ? pick.id : pick.id.id) : null,false);
  }, C.ScreenSpaceEventType.LEFT_CLICK);
  home(false);
  const detailedTerrain=CampusTerrainDetail.attach(C,viewer,grid);
  walk=globeWalk(C,viewer,owners,select,detailedTerrain);
  field("walk-open").disabled=false;
  const start = new URLSearchParams(location.search).get("building");
  if(start && owners.get(start)){field("building").value=owners.get(start).p.name;select(owners.get(start),true);}
  const labels=campusLabels(C,viewer,records,streets,grid);
  // A global base under the bounded aerial prevents Cesium stretching its edge offshore.
  viewer.imageryLayers.add(C.ImageryLayer.fromProviderAsync(C.TileMapServiceImageryProvider.fromUrl("vendor/Assets/Textures/NaturalEarthII")));
  const contextAerial=addConwayAerial(C,viewer);
  const aerialOptions={rectangle:C.Rectangle.fromDegrees(...aerialExtent),credit:"Arkansas GIS Office / Sanborn (2023)"};
  const provider=path=>C.SingleTileImageryProvider.fromUrl("../campus-data/"+path,aerialOptions);
  const aerial=C.ImageryLayer.fromProviderAsync(provider("campus-aerial-preview.jpg"));
  viewer.imageryLayers.add(aerial);
  aerial.brightness=.94;
  function basemap(){
    const mode=field("basemap").value;
    aerial.show=mode!=="terrain";contextAerial.show=aerial.show;labels.setVisible(mode==="hybrid");viewer.scene.requestRender();
  }
  field("basemap").onchange=basemap;basemap();
  field("status").textContent="Campus directory ready. Loading 3D buildings and landscape…";
  const roofWork=loadPhotoRoofs(C,viewer,geoidSeparation,footprints).then(models=>{
    photoModels=models;
    for(const [id,model] of models)owners.get(id).photo=model;
    const facades=field("facades");
    facades.onchange=()=>{
      models.setFacadeMode(facades.checked?"template":"neutral");
      observedFacade?.setVisible(facades.checked);
      if(current) select(current,false);
    };
    facades.onchange();viewer.scene.requestRender();
  });
  const landscapeWork=loadCampusLandscape(C,viewer,(lon,lat)=>elevation(grid,lon,lat)).then(landscape=>{
    for(const key of ["trees","roads","paths","lawns"]){
      const control=field(key);
      control.onchange=()=>landscape.setVisible(key,control.checked);
      control.onchange();
    }
  });
  // Keep the preview visible below the local pyramid as finer tiles arrive.
  let nativeAerial, loadingNative=false;
  const wantsNative=()=>aerial.show && viewer.camera.positionCartographic.height<1700;
  async function refine(){
    if(nativeAerial){
      nativeAerial.show=wantsNative();
      viewer.scene.requestRender();return;
    }
    if(loadingNative || !wantsNative())return;
    loadingNative=true;
    try {
      const native=await loadNativeCampusAerial(C);
      nativeAerial=viewer.imageryLayers.addImageryProvider(native,viewer.imageryLayers.indexOf(aerial)+1);
      nativeAerial.show=wantsNative();nativeAerial.brightness=.94;
      viewer.scene.requestRender();
    }catch(error){console.warn("Campus detail imagery unavailable.",error);}
    finally{loadingNative=false;}
  }
  viewer.camera.moveEnd.addEventListener(refine);
  field("basemap").onchange=()=>{dismissPreview();basemap();refine();};
  if(new URLSearchParams(location.search).has("walk"))walk.open();
  const results=await Promise.allSettled([roofWork,landscapeWork]);
  contextAerial.afterBuildings();
  // Fine terrain tiles can keep the globe's queue busy after the first usable view.
  // Release the preview even on a software renderer that refines for much longer.
  const previewLimit=window.setTimeout(dismissPreview,3500);
  const stopWatching=viewer.scene.postRender.addEventListener(()=>{
    if(!field("map-preview").hidden && !(aerial.ready&&viewer.scene.globe.tilesLoaded))return;
    clearTimeout(previewLimit);dismissPreview();stopWatching();
  });
  const unavailable=results.flatMap((r,i)=>r.status==="rejected"?[["3D buildings","landscape"][i]]:[]);
  field("status").textContent=records.length+" mapped buildings. "+(unavailable.length?"Unavailable: "+unavailable.join(", ")+".":"Select a roof or wall to inspect its record.");
  let entranceLoading=false;
  async function loadEntrance() {
    if(entranceLoading || observedFacade || !photoModels || viewer.camera.positionCartographic.height>1250 || !field("facades").checked)return;
    entranceLoading=true;
    try {
      await import("./observed-facade.js");
      observedFacade=await window.attachOldMainFacade(C,viewer,geoidSeparation,footprints);
      viewer.camera.moveEnd.removeEventListener(loadEntrance);
      field("facades").removeEventListener("change",loadEntrance);
      observedFacade.setVisible(field("facades").checked);
      photoModels.get("UCA-A253BAF3").wallLabel="2016 east entrance photograph · flanking windows modeled from the historic register";
      if(current?.p.uca_bldg_id==="UCA-A253BAF3")select(current,false);
    } catch(error){console.warn("Old Main entrance detail unavailable.",error);}
    finally{entranceLoading=false;}
  }
  viewer.camera.moveEnd.addEventListener(loadEntrance);
  field("facades").addEventListener("change",loadEntrance);
  loadEntrance();
}

loadGlobe().catch(error => {
  field("map-preview").querySelector("strong").textContent="3D map unavailable";
  field("status").parentElement.setAttribute("data-alert","");
  field("status").textContent = "The globe needs WebGL and a local web server. Open Campus atlas for the offline map.";
  console.error(error);
});
