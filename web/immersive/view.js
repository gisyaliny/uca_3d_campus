"use strict";
const byId=id=>document.getElementById(id);
const eastMetres=91150,northMetres=110950;
function insideRing(lon,lat,ring){
  let hit=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
    const [x,y]=ring[i],[a,b]=ring[j];
    if((y>lat)!==(b>lat) && lon<(a-x)*(lat-y)/(b-y)+x)hit=!hit;
  }
  return hit;
}
async function realityView(){
  const C=window.Cesium,notice=byId("notice");
  async function get(url){const r=await fetch(url);if(!r.ok)throw Error(url);return r.json();}
  const [features,route,detail,stream]=await Promise.all([get("../data/campus-model.geojson"),get("../walk-data/route.json"),CampusGrounds.load(),
    get("../immersive/buildings/manifest.json").catch(err=>{console.warn("Building offsets unavailable",err);return {buildings:[]};})]);
  // Footprints that sit off the LiDAR roof carry lidarOffset [east, north m] in the stream manifest
  // (scripts/check_scene_constraints.py). Move them with their models so roof shells, click outlines,
  // walk collision and the walk map all match what is drawn.
  const lidarOffsets=new Map(stream.buildings.filter(b=>b.lidarOffset).map(b=>[b.id,b.lidarOffset]));
  for(const f of features.features){
    const o=lidarOffsets.get(f.properties.uca_bldg_id);if(!o)continue;
    const c0=f.geometry.coordinates.flat(3),dx=o[0]/(111320*Math.cos(c0[1]*Math.PI/180)),dy=o[1]/110940;
    const move=c=>typeof c[0]==="number"?[c[0]+dx,c[1]+dy,...c.slice(2)]:c.map(move);
    f.geometry.coordinates=move(f.geometry.coordinates);
  }
  const viewer=new C.Viewer("earth",{baseLayer:false,baseLayerPicker:false,animation:false,timeline:false,geocoder:false,
    homeButton:false,sceneModePicker:false,navigationHelpButton:false,fullscreenButton:false,infoBox:false,selectionIndicator:false,
    scene3DOnly:true,skyBox:false,msaaSamples:1,shadows:false,orderIndependentTranslucency:false,shouldAnimate:false,requestRenderMode:true,maximumRenderTimeChange:Infinity});
  const scene=viewer.scene;
  scene.postProcessStages.fxaa.enabled=true;
  scene.screenSpaceCameraController.enableInputs=false;
  viewer.screenSpaceEventHandler.removeInputAction(C.ScreenSpaceEventType.LEFT_DOUBLE_CLICK);
  viewer.resolutionScale=Math.min(1,1.5/(devicePixelRatio||1));
  scene.globe.show=false;
  CampusEvening.apply(C,viewer);
  let fronts=[],entrance,models,place,selected,lon,lat,yaw,pitch=0,walkingMap,buildingStream;
  const queryParams=new URLSearchParams(location.search), hashParams=new URLSearchParams(location.hash.slice(1));
  const param=key=>hashParams.get(key)??queryParams.get(key);
  const returnMap=param("returnMap"), initialView=param("view");
  // Day or night scene; night (street lamps on) unless ?scene=day.
  const sceneButton=byId("light-scene");
  function lightScene(night){
    CampusEvening.set(night);
    sceneButton.setAttribute("aria-pressed",String(night));
    sceneButton.querySelector("span").textContent=night?"Night":"Day";
    sceneButton.title=night?"Switch to the day scene":"Switch to the night scene";
  }
  lightScene(param("scene")!=="day");
  sceneButton.onclick=()=>lightScene(!CampusEvening.night);
  if(["gaussian","mesh"].includes(param("trees")))document.body.dataset.treeChoice=param("trees");
  let mode=param("mode")==="orbit"?"orbit":"walk", orbitPlace, walkBookmark,overviewName="Full campus";
  const atlasPage=window.CAMPUS_FILE_ROOT?new URL("UCA-Campus-Atlas.html",location.href).href:"../";
  const studioPage=window.CAMPUS_FILE_ROOT?new URL("UCA-Studio-Map.html",location.href).href:"../studio/";
  const records=features.features.map(f=>{
    const p=f.properties,polys=f.geometry.type==="Polygon"?[f.geometry.coordinates]:f.geometry.coordinates;
    const pts=polys.flatMap(poly=>poly[0]),xs=pts.map(k=>k[0]),ys=pts.map(k=>k[1]);
    return {p,polys,id:p.uca_bldg_id,w:Math.min(...xs),e:Math.max(...xs),s:Math.min(...ys),n:Math.max(...ys)};
  });
  const inventory=new Map(records.map(r=>[r.id,r]));
  const sites=new Map(CampusWalkExplore.landmarks.map(site=>[site.site,site]));
  const walkBarriers=(detail.manifest.walkBarriers||[]).map(ring=>{
    const xs=ring.map(p=>p[0]),ys=ring.map(p=>p[1]);
    return {ring,w:Math.min(...xs),e:Math.max(...xs),s:Math.min(...ys),n:Math.max(...ys)};
  });
  const studentFront=window.createStudentCenterFront(C,viewer,geoidSeparation,()=>{
    const note=byId("student-front-source");if(note)note.textContent=studentFront.description();
  });
  // Local axes of the surveyed south facade, shared with the Blender entrance.
  const libraryOrigin=[-92.45690007,35.079929645];
  function libraryPorch(lon,lat){
    const x=(lon-libraryOrigin[0])*eastMetres-32.13,y=(lat-libraryOrigin[1])*northMetres+28.40;
    if(Math.abs(x)>7||Math.abs(y)>7)return null;
    const u=.99949*x-.032*y,d=-.032*x-.99949*y;
    if(Math.abs(u)>5.96||d>4.9||d< -1.38)return null;
    const support=(Math.abs(Math.abs(u)-5.45)<.45 && d>2.26 && d<3.12) ||
      Math.hypot(Math.abs(u)-3.52,d-2.67)<.36;
    const height=d<3.54?.48:.35-.155*Math.min(3,Math.floor((d-3.54)/.34));
    return {blocked:support||d< -1.08||(d<.03&&Math.abs(u)>3.15),height:97.1+height};
  }
  for(const r of [...records,...sites.values()]){const o=document.createElement("option");o.value=r.p.name;o.label=r.id||r.p.use;byId("names").append(o);}
  function solid(x,y){
    const porch=libraryPorch(x,y);
    if(porch)return porch.blocked;
    if(entrance?.blocks(x,y)||studentFront.blocks(x,y)||fronts.some(f=>f.blocks(x,y)))return true;
    if(walkBarriers.some(b=>x>=b.w&&x<=b.e&&y>=b.s&&y<=b.n&&insideRing(x,y,b.ring)))return true;
    return records.some(r=>x>=r.w&&x<=r.e&&y>=r.s&&y<=r.n&&
      r.polys.some(poly=>insideRing(x,y,poly[0])&&!poly.slice(1).some(hole=>insideRing(x,y,hole))));
  }
  const [dw,ds,de,dn]=detail.info.bounds;
  const groundHeight=(x,y)=>detail.sample(x,y)+geoidSeparation;
  let navWheel=null;  // bottom-right wheel, created with the walk controls below
  const orbit=createCampusOrbit(C,viewer,groundHeight,[dw,ds,de,dn],pose=>{
    bearing(pose.heading);
    const eye=viewer.camera.positionCartographic,x=C.Math.toDegrees(eye.longitude),y=C.Math.toDegrees(eye.latitude);
    studentFront.update(x,y,pose.heading,eye.height-groundHeight(x,y));
  },pickBuilding);
  function bearing(heading){
    byId("bearing").textContent=["N","NE","E","SE","S","SW","W","NW"][(Math.round(heading/(Math.PI/4))%8+8)%8];
    document.querySelector(".needle").style.setProperty("--north-turn",-heading+"rad");
    navWheel?.north(-heading);
  }
  function passable(x,y){
    return x>Math.max(dw,-92.464)+.000004&&x<de-.000004&&y>ds+.000004&&y<dn-.000004&&
      [[0,0],[.26,0],[-.26,0],[0,.26],[0,-.26]].every(([a,b])=>!solid(x+a/eastMetres,y+b/northMetres));
  }
  function apply(){
    if(mode==="orbit"){orbit.refresh();return;}
    const ground=detail.sample(lon,lat);
    const level=Math.max(ground,entrance?.heightAt(lon,lat)??-Infinity,libraryPorch(lon,lat)?.height??-Infinity);
    viewer.camera.setView({destination:C.Cartesian3.fromDegrees(lon,lat,level+geoidSeparation+1.68),
      orientation:{heading:yaw,pitch,roll:0}});
    bearing(yaw);
    studentFront.update(lon,lat,yaw);walkingMap?.update();scene.requestRender();
  }
  function outside(r){
    const cx=(r.w+r.e)/2,cy=(r.n+r.s)/2;
    for(const margin of [9,4,17,27,40,65,100,150,230])for(let k=0;k<24;k++){
      const angle=k*Math.PI/12,ex=Math.sin(angle),ny=Math.cos(angle);
      const t=Math.min((r.e-r.w)*eastMetres/(2*(Math.abs(ex)||1e-8)),(r.n-r.s)*northMetres/(2*(Math.abs(ny)||1e-8)))+margin;
      const x=cx+t*ex/eastMetres,y=cy+t*ny/northMetres;
      if(passable(x,y))return [x,y];
    }
    return null;
  }
  let recordTrigger,photoRecord;
  function links(r){
    const params=new URLSearchParams();
    if(r?.id)params.set("building",r.id);
    byId("globe").href="../globe/?"+params;
    if(r?.site)params.set("site",r.site);
    if(returnMap)params.set("returnMap",returnMap);
    const suffix=params.size?"?"+params:"";
    byId("atlas").href=atlasPage+suffix;byId("query").href=atlasPage+suffix;
    byId("studio-open").href=studioPage+suffix;
  }
  function address(r,view){
    const url=new URL(location.href),params=location.protocol==="file:"?new URLSearchParams():url.searchParams;
    params.set("mode",mode);
    for(const [key,value] of [["building",r?.id],["site",r?.site]]){
      if(value)params.set(key,value);
      else if(location.protocol==="file:")params.set(key,"");
      else params.delete(key);
    }
    if(view)params.set("view",view);else params.delete("view");
    if(document.body.dataset.treeChoice)params.set("trees",document.body.dataset.treeChoice);
    if(returnMap)params.set("returnMap",returnMap);
    if(location.protocol==="file:"){
      // Empty keys override a possibly older original file query on reload.
      if(!view)params.set("view","");url.hash=params.toString();
    }else url.hash="";
    history.replaceState(history.state,"",url);
  }
  function card(r,trigger){
    if(trigger)recordTrigger=trigger;
    selected=r;byId("record").inert=!r;byId("record").hidden=!r;models?.setSelected(r?.id);
    byId("inspect-place").setAttribute("aria-expanded",String(Boolean(r && r===place)));
    const linked=r||place;links(linked);buildingStream?.setFocus(linked?.id);
    if(!r)return;
    const p=r.p,model=r.id?models?.get(r.id):null;
    byId("record-type").textContent=r.site?"Outdoor landmark":"Building record";
    byId("dismiss").setAttribute("aria-label",r.site?"Close landmark details":"Close building details");
    byId("name").textContent=p.name;byId("use").textContent=[p.function,p.use].filter(Boolean).join(" · ");
    if(photoRecord!==r){BuildingPhotos.render(byId("photos"),p,"../");photoRecord=r;}
    byId("facts").replaceChildren();
    const facts=r.site?[["Setting",r.description],["Walk viewpoint",r.approach]]:[["Campus ID",r.id],["Estimated height",p.height_m==null?"Unmeasured":p.height_m+" m"],
      ["Footprint",Math.round(p.footprint_area_m2).toLocaleString()+" m²"],["Geometry",model?.geometryLabel],
      ["Walls",r.id===studentFront.id?studentFront.description():r.id===route.stops[0].id?"Photo-derived east portico · stair elevations checked against LiDAR · other walls inferred":buildingStream?.describe(r.id)||model?.wallLabel]];
    for(const [label,value] of facts){
      if(value==null)continue;
      const row=document.createElement("div"),a=document.createElement("dt"),b=document.createElement("dd");
      if(label==="Walls" && r.id===studentFront.id)b.id="student-front-source";
      a.textContent=label;b.textContent=value;row.append(a,b);byId("facts").append(row);
    }
    byId("record-visit").textContent=mode==="orbit"?"Walk here":r.site?"Orbit landmark":"Orbit building";
    if(trigger)byId("dismiss").focus({preventScroll:true});
  }
  function dismissRecord(){
    card(null);
    (recordTrigger||byId("earth")).focus({preventScroll:true});
    recordTrigger=null;
  }
  function showPlace(r,label,view){
    place=r;byId("place").textContent=r.p.name;
    byId("inspect-place").querySelector(".overline").textContent=label;
    byId("inspect-place").disabled=false;
    byId("place-kind").textContent=r.site?"Landmark details":"Building details";
    byId("inspect-place").setAttribute("aria-label",(r.site?"Landmark":"Building")+" details for "+r.p.name);
    const photo=r.p.images?.find(i=>i.type==="ground")||r.p.images?.[0],thumb=byId("site-photo");
    thumb.hidden=!photo;
    if(photo){thumb.src=photo.href;thumb.title=[photo.title,photo.credit,photo.license].filter(Boolean).join(" · ");}
    document.querySelectorAll("#stops button").forEach(b=>b.setAttribute("aria-pressed",String(b.value===(r.site||r.id))));
    address(r,view);links(r);
  }
  function visit(r,inspect=false,trigger,fromStudio=null){
    if(mode==="orbit"){focusOrbit(r,inspect,trigger);return;}
    if(!byId("walk-guidance").hidden && !fromStudio){card(r,trigger);return;}
    const stop=route.stops.find(s=>s.id===r.id);
    // OSM way 964568311, on the northeast path. The oblique sightline reveals the portico recess.
    const isOldMain=stop===route.stops[0];
    // Frame the actual south doors from the open forecourt between the tree crowns.
    const isLibrary=stop===route.stops[1];
    const isStudent=r.id===studentFront.id;
    let p=r.viewpoint||(isStudent?studentFront.viewpoint:isOldMain ? [-92.4568682,35.0794625] : isLibrary ? route.stops[0].viewCoordinate : stop?.coordinate);
    if(isLibrary)p=[libraryOrigin[0]+38/eastMetres,libraryOrigin[1]-48/northMetres];
    const treeTour=r.site==="harding-plaza"&&fromStudio==="canopy";
    const plantingView=r.site==="harding-plaza"&&fromStudio==="planting";
    if(plantingView)p=[-92.454573403,35.079849406];
    if(isStudent && fromStudio==="crossing")p=[-92.457631-10/eastMetres,35.0779143+52.5/northMetres];
    if(treeTour)p=[-92.457631+287.007/eastMetres,35.0779143+215.166/northMetres];
    if(isStudent && ["entrance","approach"].includes(fromStudio)){
      const [x,y]=fromStudio==="entrance"?[2.45,35.5]:[-10.1,52.7];
      p=[-92.457631+x/eastMetres,35.0779143+y/northMetres];
    }
    if(!p||!passable(...p))p=r.site?null:outside(r);
    if(!p){notice.textContent="No outdoor position found here.";card(r);return;}
    [lon,lat]=p;
    const target=r.center||(isStudent?studentFront.target:stop?.viewTarget||[(r.e+r.w)/2,(r.s+r.n)/2]);
    yaw=Math.atan2((target[0]-lon)*eastMetres,(target[1]-lat)*northMetres);
    if(isOldMain)yaw=C.Math.toRadians(219.118);
    pitch=C.Math.toRadians(r.site?0:isOldMain?16:isStudent?6:4);
    if(isLibrary){yaw=Math.atan2(-5.87,17.0);pitch=C.Math.toRadians(8);}
    if(plantingView){yaw=C.Math.toRadians(305.84257);pitch=C.Math.toRadians(-15.5);}
    if(isStudent && fromStudio==="crossing"){yaw=Math.atan2(-11.07,4.77);pitch=-.14;}
    if(treeTour){
      // OSM way 511188887, framing the entire mapped tree and its base from the east walk.
      yaw=Math.atan2(273.14-287.007,193.09-215.166);pitch=C.Math.toRadians(10);
      document.body.dataset.treeTour="true";
      if(!document.body.dataset.treeChoice)byId("tree-gaussian").click();
    }
    if(isStudent && ["entrance","approach"].includes(fromStudio))pitch=Math.atan2(93.7+5.2-(detail.sample(lon,lat)+1.68),Math.hypot((target[0]-lon)*eastMetres,(target[1]-lat)*northMetres));
    studentFront.visit(r.id,lon,lat,yaw);
    showPlace(r,"Current viewpoint",fromStudio);
    notice.textContent=document.body.dataset.sceneReady ? directions() : "Opening campus grounds and buildings…";
    apply();card(inspect?r:null,trigger);
  }
  function focusOrbit(r,inspect=false,trigger){
    const heading=orbit.pose?.heading??C.Math.toRadians(320);
    const [width,depth]=r.span||[(r.e-r.w)*eastMetres,(r.n-r.s)*northMetres];
    const range=Math.max(54,Math.hypot(width,depth)*1.32,(r.p.height_m||8)*3.3);
    const aspect=scene.canvas.clientWidth/Math.max(1,scene.canvas.clientHeight);
    const [x,y]=r.center||[(r.w+r.e)/2,(r.s+r.n)/2];
    orbit.set({lon:x,lat:y,lift:r.site?1:Math.min(20,(r.p.height_m||8)*.38),
      heading,tilt:.63,range:range*Math.max(1,1/aspect)});
    orbitPlace=r;showPlace(r,"Orbiting");card(inspect?r:null,trigger);notice.textContent=directions();
  }
  function campusOrbit(bookmark){
    // Studio cameras use metre offsets east/north/up from the Student Center.
    const core=bookmark==="core",target=core?[30,112,5]:[15,-280,4];
    const eye=core?[275,-260,172]:[1750,-1280,1560];
    let [x,y,z]=target,dx=x-eye[0],dy=y-eye[1],dz=eye[2]-z;
    const aspect=scene.canvas.clientWidth/Math.max(1,scene.canvas.clientHeight);
    let range=Math.hypot(dx,dy,dz);
    if(!core)range=Math.max(range,2150*Math.max(1,1/aspect));
    const lon=-92.457631+x/eastMetres,lat=35.0779143+y/northMetres;
    orbit.set({lon,lat,lift:93.7+geoidSeparation+z-groundHeight(lon,lat),
      heading:Math.atan2(dx,dy),tilt:Math.atan2(dz,Math.hypot(dx,dy)),range});
    orbitPlace=null;place=null;card(null);address(null,core?"core":undefined);
    overviewName=core?"Academic core":"Full campus";byId("place").textContent=overviewName;
    byId("site-photo").hidden=true;byId("inspect-place").disabled=true;
    byId("inspect-place").querySelector(".overline").textContent="Orbiting";
    document.querySelectorAll("#stops button").forEach(b=>b.setAttribute("aria-pressed","false"));
    notice.textContent=directions();
  }
  function modeUI(){
    const aerial=mode==="orbit";document.body.dataset.cameraMode=mode;
    byId("orbit-mode").disabled=byId("walk-mode").disabled=false;
    for(const name of ["orbit","walk"]){
      const b=byId(name+"-mode");if(mode===name)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");
    }
    byId("earth").setAttribute("aria-label",aerial?"Interactive campus orbit":"Interactive campus at walking height");
    byId("orbit-tools").hidden=!aerial;
    byId("controls").textContent=byId("keys-title").textContent=aerial?"Orbit controls":"Walk controls";
    byId("walk-keys").hidden=aerial;byId("orbit-keys").hidden=!aerial;
    orbit.setActive(aerial);buildingStream?.setAerial(aerial);
  }
  // One history entry per camera mode lets the browser Back button restore the
  // exact live camera and record. Route planning stays mounted across entries.
  let entry=0,serial=0;
  const cameraHistory=new Map();let orbitRecord;
  history.replaceState({...history.state,cameraEntry:entry},"",location.href);
  function rememberCamera(){
    cameraHistory.set(entry,{mode,place,selected,orbitPlace,overviewName,orbitWalkTarget,walkBookmark,orbitRecord,
      orbitPose:orbit.pose && {...orbit.pose},lon,lat,yaw,pitch});
  }
  window.addEventListener("popstate",event=>{
    const state=cameraHistory.get(event.state?.cameraEntry);
    if(!state)return;
    rememberCamera();entry=event.state.cameraEntry;
    ({mode,place,orbitPlace,overviewName,orbitWalkTarget,walkBookmark,orbitRecord,lon,lat,yaw,pitch}=state);
    releaseWalkKeys();modeUI();if(state.orbitPose)orbit.set({...state.orbitPose});
    if(place)showPlace(place,mode==="orbit"?"Orbiting":"Current viewpoint");
    else {
      byId("place").textContent=mode==="orbit"?overviewName:"Walking map start";
      byId("inspect-place").disabled=true;byId("site-photo").hidden=true;
      byId("inspect-place").querySelector(".overline").textContent=mode==="orbit"?"Orbiting":"Current viewpoint";
      for(const stop of byId("stops").children)stop.setAttribute("aria-pressed","false");
    }
    card(state.selected);apply();notice.textContent=directions();
  });
  function switchMode(next,r=selected||place,explicit=false){
    if(next===mode)return;
    rememberCamera();entry=++serial;
    history.pushState({...history.state,cameraEntry:entry},"",location.href);
    if(mode==="walk")walkBookmark={lon,lat,yaw,pitch,place,selected};
    else orbitRecord=selected;
    releaseWalkKeys();mode=next;modeUI();
    if(mode==="orbit"){
      if(!explicit && orbit.pose && (!r || r===orbitPlace || r===orbitWalkTarget)){
        if(orbitPlace){showPlace(orbitPlace,"Orbiting");card(orbitRecord);}
        else {place=null;card(orbitRecord);address(orbitRecord,overviewName==="Academic core"?"core":undefined);byId("place").textContent=overviewName;byId("inspect-place").querySelector(".overline").textContent="Orbiting";byId("inspect-place").disabled=true;byId("site-photo").hidden=true;}
      }else if(r)focusOrbit(r);else campusOrbit();
    }else{
      orbitWalkTarget=r||inventory.get(route.stops[0].id);
      if(walkBookmark && (!byId("walk-guidance").hidden || (!explicit && (!r || r===walkBookmark.place)))){
        ({lon,lat,yaw,pitch}=walkBookmark);
        if(walkBookmark.place)showPlace(walkBookmark.place,"Current viewpoint");
        else {place=null;address(null);byId("place").textContent="Walking map start";byId("inspect-place").disabled=true;byId("site-photo").hidden=true;}
        card(null);apply();
      }else visit(orbitWalkTarget);
    }
    notice.textContent=directions();byId("earth").focus({preventScroll:true});
  }
  let orbitWalkTarget;
  byId("walk-mode").onclick=()=>switchMode("walk");
  byId("orbit-mode").onclick=()=>switchMode("orbit");
  byId("record-visit").onclick=()=>switchMode(mode==="orbit"?"walk":"orbit",selected,true);
  byId("orbit-campus").onclick=()=>campusOrbit();
  byId("orbit-in").onclick=()=>orbit.zoom(.75);byId("orbit-out").onclick=()=>orbit.zoom(1.33);
  for(const [i,s] of route.stops.entries()){
    const b=document.createElement("button");b.textContent=["Old Main","Library","Student Center"][i];b.value=s.id;
    b.onclick=()=>visit(inventory.get(s.id));byId("stops").append(b);
  }
  const plazaButton=document.createElement("button");
  plazaButton.value="harding-plaza";plazaButton.textContent="Plaza";
  plazaButton.setAttribute("aria-label","Harding Centennial Plaza");
  plazaButton.onclick=()=>visit(sites.get(plazaButton.value));byId("stops").append(plazaButton);
  function treeView(){
    byId("more-views").open=false;
    const site=sites.get("harding-plaza");
    if(mode!=="walk")switchMode("walk",site,true);
    visit(site,false,null,"canopy");byId("earth").focus({preventScroll:true});
  }
  byId("tree-pilot-open").onclick=byId("tree-focus").onclick=treeView;
  byId("student-crossing-open").onclick=()=>{
    byId("more-views").open=false;
    const student=inventory.get(studentFront.id);
    if(mode!=="walk")switchMode("walk",student,true);
    visit(student,false,null,"crossing");byId("earth").focus({preventScroll:true});
  };
  const input=byId("building"),menu=byId("finder-menu"),list=byId("matches"),search=byId("search");
  input.removeAttribute("list");
  input.setAttribute("role","combobox");input.setAttribute("aria-autocomplete","list");input.setAttribute("aria-controls","matches");
  input.setAttribute("aria-expanded","false");
  const index=[...records,...sites.values()].map(record=>({record,terms:[record.p.name,record.id,...(record.p.aliases||[]),record.p.function,record.p.use]
    .filter(Boolean).map(term=>term.toLowerCase())}));
  let results=[],active=-1;
  function closeMatches(){
    menu.hidden=true;active=-1;
    input.setAttribute("aria-expanded","false");input.removeAttribute("aria-activedescendant");
  }
  function showMatches(){
    const q=input.value.trim().toLowerCase();
    closeMatches();results=[];list.replaceChildren();
    if(!q)return;
    results=index.map(({record,terms})=>({record,rank:terms.includes(q)?0:terms[0].startsWith(q)?1:terms.some(term=>term.includes(q))?2:3}))
      .filter(hit=>hit.rank<3).sort((a,b)=>a.rank-b.rank||a.record.p.name.localeCompare(b.record.p.name)).slice(0,6).map(hit=>hit.record);
    results.forEach((r,i)=>{
      const option=document.createElement("li"),label=document.createElement("strong"),use=document.createElement("small");
      option.id="find-result-"+i;option.setAttribute("role","option");option.setAttribute("aria-selected","false");
      label.textContent=r.p.name;use.textContent=[r.p.use,r.id].filter(Boolean).join(" · ");
      option.append(label,use);option.onpointerdown=e=>e.preventDefault();option.onclick=()=>choose(r);
      list.append(option);
    });
    menu.hidden=false;input.setAttribute("aria-expanded","true");byId("empty-match").hidden=results.length>0;
  }
  function choose(r){
    closeMatches();
    if(!r){notice.textContent="No match. Try a building, campus landmark or ID.";input.focus();return;}
    input.value=r.p.name;visit(r,true,input);
  }
  input.oninput=showMatches;
  input.onkeydown=e=>{
    if(e.key==="Escape" && !menu.hidden){e.preventDefault();e.stopPropagation();closeMatches();return;}
    if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;
    e.preventDefault();if(menu.hidden)showMatches();if(!results.length)return;
    active=e.key==="ArrowDown"?(active+1)%results.length:active<=0?results.length-1:active-1;
    Array.from(list.children).forEach((el,i)=>el.setAttribute("aria-selected",String(i===active)));
    input.setAttribute("aria-activedescendant",list.children[active].id);
    const item=list.children[active];
    if(item.offsetTop<list.scrollTop)list.scrollTop=item.offsetTop;
    if(item.offsetTop+item.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=item.offsetTop+item.offsetHeight-list.clientHeight;
  };
  search.onsubmit=e=>{e.preventDefault();if(menu.hidden)showMatches();choose(results[active<0?0:active]);};
  search.addEventListener("focusout",e=>{if(!search.contains(e.relatedTarget))closeMatches();});
  document.addEventListener("pointerdown",e=>{if(!search.contains(e.target))closeMatches();});
  byId("inspect-place").onclick=()=>card(place,byId("inspect-place"));byId("dismiss").onclick=dismissRecord;
  function controls(open){byId("keys").hidden=!open;byId("controls").setAttribute("aria-expanded",String(open));}
  byId("controls").onclick=()=>controls(byId("keys").hidden);
  const requested=sites.get(param("site"))||inventory.get(param("building"));
  const initial=requested||inventory.get(route.stops[0].id);
  function directions(){return mode==="orbit"?
    (matchMedia("(pointer:coarse)").matches?"Drag to orbit · Pinch to zoom · Two fingers to pan":"Drag to orbit · Scroll to zoom · Shift-drag to pan"):
    (matchMedia("(pointer:coarse)").matches?"Drag to look · Use arrows to walk":"Drag to look · WASD to walk");}
  modeUI();
  [lon,lat]=route.stops[0].coordinate;yaw=0;
  if(mode==="orbit" && (!requested || ["core","campus"].includes(initialView))){
    campusOrbit(initialView);
    if(requested){card(initial);address(initial,initialView);}
  }
  else if(mode==="walk" && initialView)visit(initial,false,null,initialView);
  else {visit(initial);}
  walkingMap=CampusWalkSetup.attach({button:byId("walk-map-open"),root:"../",guidance:byId("walk-guidance"),near:byId("nearby-view"),
    records:features.features.map(f=>({id:f.properties.uca_bldg_id,name:f.properties.name,geometry:f.geometry})),
    initial:[lon,lat],activeBuilding:()=>selected?.id||place?.id,pose:()=>({lon,lat,yaw}),
    onRoute(walk){
      if(!walk)return;
      const ahead=walk.coordinates.find(([x,y])=>Math.hypot((x-lon)*eastMetres,(y-lat)*northMetres)>3);
      if(ahead){yaw=Math.atan2((ahead[0]-lon)*eastMetres,(ahead[1]-lat)*northMetres);pitch=0;apply();}
    },
    onArrival(walk){const r=inventory.get(walk.id);if(r){showPlace(r,"Near destination");card(null);}},
    onStart(coords){
      if(!passable(...coords)){notice.textContent="This starting point is outside the walkable scene.";return false;}
      if(mode==="orbit"){mode="walk";modeUI();walkBookmark=null;}
      [lon,lat]=coords;pitch=0;place=null;card(null);address(null);notice.textContent=directions();byId("place").textContent="Walking map start";
      byId("inspect-place").disabled=true;byId("site-photo").hidden=true;
      document.querySelectorAll("#stops button").forEach(b=>b.setAttribute("aria-pressed","false"));apply();return true;
    }});
  const keys=new Set(),actions=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"];
  // Walking pace is user-set (1-15 m/s, remembered); Shift runs at 2.5x.
  let walkingSpeed=4, runningSpeed=10;
  function setPace(value){
    walkingSpeed=Math.min(15,Math.max(1,Number(value)||4));runningSpeed=walkingSpeed*2.5;
    byId("walk-pace-input").value=walkingSpeed;byId("walk-pace-value").textContent=walkingSpeed.toFixed(1);
    for(const el of document.querySelectorAll(".pace-walk"))el.textContent=String(walkingSpeed);
    for(const el of document.querySelectorAll(".pace-run"))el.textContent=String(runningSpeed);
  }
  try{setPace(localStorage.getItem("uca-walk-speed")??4);}catch{setPace(4);}
  byId("walk-pace-input").oninput=e=>{setPace(e.target.value);try{localStorage.setItem("uca-walk-speed",String(walkingSpeed));}catch{}};
  const shiftHeld=()=>keys.has("ShiftLeft")||keys.has("ShiftRight");
  const hasMotionInput=()=>keys.size>Number(keys.has("ShiftLeft"))+Number(keys.has("ShiftRight"));
  function speedDisplay(metresPerSecond=0){
    const hud=byId("walk-speed"), show=mode==="walk"&&shiftHeld();
    if(hud.hidden===show)hud.hidden=!show;
    if(show){
      const value=metresPerSecond.toFixed(1),output=byId("walk-speed-value");
      if(output.textContent!==value)output.textContent=value;
    }
  }
  function releaseWalkKeys(){keys.clear();speedDisplay();}
  const displayScale=viewer.resolutionScale;
  let frame=0,last=0,slowFrames=0,restoreScale;
  function activeResolution(elapsed){
    // Lower the moving pixel budget only on devices missing frame deadlines.
    // Give each resolution several frames to settle before considering another drop.
    const full=viewer.resolutionScale===displayScale;
    slowFrames=elapsed>(full ? .055 : .10)?slowFrames+1:0;
    if(slowFrames>=3){
      const next=displayScale*(full ? .75 : .56);
      if(viewer.resolutionScale>next)viewer.resolutionScale=next;
      slowFrames=0;
    }
  }
  function restoreResolution(){
    clearTimeout(restoreScale);
    restoreScale=setTimeout(()=>{
      if(hasMotionInput()||pointer)return;
      slowFrames=0;
      if(viewer.resolutionScale!==displayScale){viewer.resolutionScale=displayScale;scene.requestRender();}
    // Keep the moving resolution through brief pauses between a turn and a step.
    },1500);
  }
  function walk(now){
    frame=0;const elapsed=(now-last)/1000,dt=Math.min(.5,elapsed);last=now;
    if(!hasMotionInput()){
      speedDisplay(0);
      restoreResolution();
      return;
    }
    activeResolution(elapsed);
    const on=(...codes)=>codes.some(key=>keys.has(key))?1:0;
    // W/S walk forward and back along the view; A/D (and the arrows) turn, as a person does.
    yaw+=(on("KeyD","ArrowRight")-on("KeyA","ArrowLeft"))*dt*1.7;
    const forward=on("KeyW","ArrowUp")-on("KeyS","ArrowDown"),speed=shiftHeld()?runningSpeed:walkingSpeed;
    const dx=forward*Math.sin(yaw)*dt*speed/eastMetres;
    const dy=forward*Math.cos(yaw)*dt*speed/northMetres;
    const count=Math.max(1,Math.ceil(dt*speed/.22));
    const previousLon=lon, previousLat=lat;
    for(let i=0;i<count;i++){
      if(dx && passable(lon+dx/count,lat))lon+=dx/count;
      if(dy && passable(lon,lat+dy/count))lat+=dy/count;
    }
    speedDisplay(elapsed>0?Math.hypot((lon-previousLon)*eastMetres,(lat-previousLat)*northMetres)/elapsed:0);
    apply();frame=requestAnimationFrame(walk);
  }
  function hold(key){
    if(keys.has(key))return;
    clearTimeout(restoreScale);keys.add(key);
    if(!frame){last=performance.now();frame=requestAnimationFrame(walk);}
  }
  window.addEventListener("keydown",e=>{
    if(document.querySelector("dialog[open]")||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==="Escape"){
      if(!byId("keys").hidden){controls(false);byId("controls").focus();}
      else if(!byId("record").hidden)dismissRecord();
      return;
    }
    if(e.target.closest("input,select,textarea,dialog"))return;
    if(e.key==="/"){e.preventDefault();input.focus();input.select();return;}
    if(mode==="orbit"){if(orbit.key(e.code,e.shiftKey))e.preventDefault();return;}
    if(!actions.includes(e.code)||e.target.closest("#record,.credit,#keys"))return;
    e.preventDefault();hold(e.code);
  });
  window.addEventListener("keyup",e=>{keys.delete(e.code);if(!shiftHeld())byId("walk-speed").hidden=true;});
  window.addEventListener("blur",releaseWalkKeys);document.addEventListener("visibilitychange",()=>{if(document.hidden)releaseWalkKeys();});
  // Wheel: Walk arrows hold W/A/S/D; Orbit arrows pan in steps. Dragging the
  // ring turns the view with the finger (north marker follows); centre faces north.
  const walkKey={up:"KeyW",down:"KeyS",left:"KeyA",right:"KeyD"};
  let orbitNudge=0;
  navWheel=createNavWheel(byId("nav-wheel"),{
    step(dir,dt){
      if(mode!=="orbit"||(orbitNudge+=dt)<.05)return;
      orbitNudge=0;orbit.key({up:"ArrowUp",down:"ArrowDown",left:"ArrowLeft",right:"ArrowRight"}[dir],true);
    },
    press(dir,down){if(mode==="orbit")return;if(down)hold(walkKey[dir]);else keys.delete(walkKey[dir]);},
    rotate(d){if(mode==="orbit")orbit.set({...orbit.pose,heading:orbit.pose.heading-d});else{yaw-=d;apply();}},
    center(){if(mode==="orbit")orbit.set({...orbit.pose,heading:0});else{yaw=0;apply();}},
    keys:{KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right"}
  });
  for(const b of document.querySelectorAll("[data-move]")){
    b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);hold(b.dataset.move);};
    b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys.delete(b.dataset.move);
  }
  const canvas=scene.canvas;
  let pointer,lookFrame=0,lookTime;
  function finishLook(){
    if(lookFrame){cancelAnimationFrame(lookFrame);lookFrame=0;apply();}
    pointer=null;restoreResolution();
  }
  canvas.onpointerdown=e=>{if(mode==="orbit"||e.button!==0||pointer)return;canvas.setPointerCapture(e.pointerId);
    clearTimeout(restoreScale);lookTime=0;
    pointer={id:e.pointerId,x:e.clientX,y:e.clientY,travel:0};};
  canvas.onpointermove=e=>{
    if(pointer?.id!==e.pointerId)return;const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
    pointer.x=e.clientX;pointer.y=e.clientY;pointer.travel+=Math.abs(dx)+Math.abs(dy);
    if(pointer.travel>3){
      yaw+=dx*.004;pitch=C.Math.clamp(pitch-dy*.004,-1.28,1.28);
      if(!lookFrame)lookFrame=requestAnimationFrame(now=>{
        lookFrame=0;if(lookTime && !keys.size)activeResolution((now-lookTime)/1000);
        lookTime=now;apply();
      });
    }
  };
  canvas.onpointerup=e=>{
    if(pointer?.id!==e.pointerId)return;
    const click=pointer.travel<6;finishLook();if(!click)return;
    pickBuilding(e);
  };
  function pickBuilding(e){
    const box=canvas.getBoundingClientRect();
    const pick=scene.pick(new C.Cartesian2(e.clientX-box.left,e.clientY-box.top));
    const id=typeof pick?.id==="string"?pick.id:pick?.id?.id;
    const r=inventory.get(id);
    if(r && mode==="orbit")focusOrbit(r,true,byId("earth"));
    else card(r,byId("earth"));
  }
  canvas.onpointercancel=canvas.onlostpointercapture=finishLook;
  const groundReady=CampusGrounds.attach(C,viewer,detail).then(()=>{apply();});
  const buildingsReady=loadPhotoRoofs(C,viewer,geoidSeparation,features,{shadows:C.ShadowMode.DISABLED,skyFill:true,streamDetails:true,sampleGround:detail.sample,offsets:lidarOffsets}).then(result=>{
    models=result;if(selected)card(selected);scene.requestRender();
    window.CampusBuildingStream.attach(C,viewer,result,geoidSeparation).then(manager=>{
      buildingStream=manager;buildingStream.setAerial(mode==="orbit");buildingStream.setFocus((selected||place)?.id);if(selected)card(selected);
    }).catch(err=>console.warn("Blender detail unavailable",err));
  });
  // Place the camera before proximity-based scenery makes its first visibility decision.
  const layers=await Promise.allSettled([groundReady,buildingsReady,
    window.addRealityEntrance(C,viewer).then(result=>{entrance=result;apply();}),
    window.addSurveyedFront(C,viewer,"business-front").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"irby-hall-east").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"conway-hall-north").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"snow-fine-arts-south").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"reynolds-hall-north").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"windgate-center-south").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"farris-center-gym").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"courtway-north").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"ihs-south").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"mccastlain-south").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"lewis-south").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"estes-stadium").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"wingo-hall-north").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"conway-corp-sciences-south").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"donaghey-hall-west").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"mcalister-hall-north").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"bernard-hall-south").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"harrin-hall-north").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"mashburn-hall-east").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"schichtl-arts-south").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"mcst-north").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"student-health-north").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"baridon-hall-north").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"farris-honors-south").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"carmichael-hall-north").then(result=>{fronts.push(result);scene.requestRender();}),
    window.addSurveyedFront(C,viewer,"state-hall-south").then(result=>{fronts.push(result);scene.requestRender();})]);
  const failures=layers.map((item,i)=>item.status==="rejected"?["campus grounds","buildings","Old Main entrance","College of Business front","Irby Hall front","Conway Hall","Snow Fine Arts Center","Reynolds Performance Hall","Windgate Center","Farris Center gym","Courtway Recreation Center","Integrated Health Sciences","McCastlain Hall","Lewis Science Center","Estes Stadium","Wingo Hall","Conway Corporation Center for Sciences","Donaghey Hall","McAlister Hall","Bernard Hall","Harrin Hall","Mashburn Hall","Schichtl Studio Arts Building","Mathematics, Computer Science and Technology Building","Student Health Center","Baridon Hall","Farris Honors Hall","Carmichael Hall","State Hall"][i]:null).filter(Boolean);
  if(failures.length){layers.forEach(l=>{if(l.status==="rejected")console.error(l.reason);});notice.textContent="Unavailable: "+failures.join(", ");}
  else notice.textContent=directions();
  document.body.dataset.sceneReady=failures.length?"partial":"ready";scene.requestRender();
}
realityView().catch(err=>{console.error(err);byId("notice").textContent="Could not open Reality View. Use Campus globe or Atlas above.";document.body.dataset.sceneReady="error";});
