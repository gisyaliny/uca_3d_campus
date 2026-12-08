"use strict";

function globeWalk(C, viewer, owners, select, terrain) {
  let route, profiles, routeSphere, cursor, paths = [], entities = [], cameraAction = 0;
  let selectedStop, ground, groundWork, atEye=false, leavingEye=false;
  function prepareGround() {
    if(!groundWork)groundWork=import("./context-walk-ground.js").then(module=>module.loadWalkGround(C,viewer,terrain))
      .then(mesh=>{ground=mesh;syncGround();return mesh;}).catch(error=>{
        groundWork=null;console.warn("Walk ground detail unavailable.",error);return null;
      });
    return groundWork;
  }
  function syncGround() {
    if(leavingEye && !atEye){
      const c=viewer.camera.positionCartographic;
      const z=terrain.sampler?.sample(C.Math.toDegrees(c.longitude),C.Math.toDegrees(c.latitude));
      if(z==null || c.height-(z+geoidSeparation)>8)leavingEye=false;
    }
    if(ground)ground.show=(atEye || leavingEye) && document.getElementById("basemap").value!=="terrain";
  }
  function enterEye() {
    atEye=true;leavingEye=false;document.body.classList.add("walk-eye-view");
    syncGround();viewer.scene.requestRender();
  }
  function leaveEye() {
    cameraAction++;
    if(atEye)leavingEye=true;
    atEye=false;document.body.classList.remove("walk-eye-view");
    document.getElementById("walk-follow").checked=false;
    syncGround();viewer.scene.requestRender();
  }
  viewer.scene.preRender.addEventListener(syncGround);
  const palette = ["#006b61", "#754b80"];
  const position = ([, lon, lat, z], lift) => C.Cartesian3.fromDegrees(lon,lat,z+geoidSeparation+lift);
  function entity(options) {
    const obj=viewer.entities.add(options);
    entities.push(obj);
    return obj;
  }
  function show(data, rows) {
    route = data; profiles = rows;
    if (entities.length) return;
    paths = profiles.map((leg,i) => {
      const path = entity({polyline:{positions:leg.map(row=>position(row,.45)),width:5,
        clampToGround:true,material:C.Color.fromCssColorString(palette[i])}});
      path.walkLeg = i;
      return path;
    });
    route.stops.forEach((s,i)=>{
      const row = i === 0 ? profiles[0][0] : profiles[i-1].at(-1);
      const marker=entity({position:position(row,2.8),label:{
        text:String(i+1),font:'bold 15px sans-serif',showBackground:true,
        backgroundColor:C.Color.fromCssColorString('#3f304a'),backgroundPadding:new C.Cartesian2(6,3),
        disableDepthTestDistance:Number.POSITIVE_INFINITY,pixelOffset:new C.Cartesian2(0,-11)
      }});
      marker.walkStop = i;
    });
    cursor=entity({position:position(profiles[0][0],1.6),point:{pixelSize:12,
      color:C.Color.fromCssColorString('#ffcf64'),outlineColor:C.Color.fromCssColorString('#473342'),
      outlineWidth:2,disableDepthTestDistance:Number.POSITIVE_INFINITY}});
    routeSphere=C.BoundingSphere.fromPoints(profiles.flat().map(row=>position(row,0)));
    viewer.scene.requestRender();
  }
  function fit() {
    leaveEye();
    viewer.camera.flyToBoundingSphere(routeSphere,{duration:.7,
      offset:new C.HeadingPitchRange(.03,-1.25,routeSphere.radius*(innerWidth<780?5.8:4.7))});
  }
  function stop(s,fly) {
    selectedStop=s;
    leaveEye();
    select(owners.get(s.id),fly);
  }
  async function eye(s) {
    const action=++cameraAction;
    const [lon,lat]=s.viewCoordinate || s.coordinate;
    const i=route.stops.indexOf(s);
    const row=i===0 ? profiles[0][0] : profiles[i-1].at(-1);
    let z=row[3];
    await prepareGround();
    try {z=(await terrain.load()).sample(lon,lat) ?? z;} catch { /* Packaged profile supplies the same survey elevation. */ }
    if(action!==cameraAction) return;
    const destination=C.Cartesian3.fromDegrees(lon,lat,z+geoidSeparation+1.7);
    const target=s.viewTarget ? C.Cartesian3.fromDegrees(...s.viewTarget,z+geoidSeparation+6) : owners.get(s.id).sphere.center;
    const local=C.Matrix4.multiplyByPoint(C.Matrix4.inverseTransformation(
      C.Transforms.eastNorthUpToFixedFrame(destination),new C.Matrix4()),target,new C.Cartesian3());
    enterEye();
    viewer.camera.flyTo({destination,duration:.9,orientation:{heading:Math.atan2(local.x,local.y),
      pitch:C.Math.toRadians(4),roll:0}});
  }
  async function follow(rows,index) {
    const action=++cameraAction;
    await prepareGround();
    if(action!==cameraAction)return;
    const row=rows[index];
    const next=rows.find(r=>r[0]>=row[0]+5) || rows.at(-1);
    const before=rows.findLast(r=>r[0]<=row[0]-5) || rows[0];
    const east=(next[1]-before[1])*Math.cos(C.Math.toRadians(row[2]));
    viewer.camera.cancelFlight();
    viewer.camera.setView({destination:position(row,1.7),orientation:{
      heading:Math.atan2(east,next[2]-before[2]),pitch:0,roll:0}});
    enterEye();
    viewer.scene.requestRender();
  }
  function hide() {
    const returnToStop=atEye;
    leaveEye();
    if(returnToStop && selectedStop)select(owners.get(selectedStop.id),true);
    for(const e of entities)viewer.entities.remove(e);
    entities=[];paths=[];cursor=null;active=-1;
    viewer.scene.requestRender();
  }
  let active=-1;
  function sample(row,leg) {
    if(!cursor)return;
    cursor.position=position(row,1.6);
    cursor.walkLeg=leg;
    if(leg!==active){
      active=leg;
      paths.forEach((path,i)=>{path.polyline.width=i===leg?7:4;});
    }
    viewer.scene.requestRender();
  }
  const walk=campusWalk(document.getElementById('walk-open'),'../',{show,fit,stop,eye,follow,sample,hide});
  walk.leaveEye=leaveEye;
  return walk;
}
