"use strict";

// A campus-scale orbit uses a geographic target even over an unpickable aerial mesh.
// Heading is clockwise from north and elevation is measured below the horizon.
function createCampusOrbit(C, viewer, ground, bounds, onMove, onPick) {
  const canvas=viewer.scene.canvas, camera=viewer.camera;
  const [west,south,east,north]=bounds, mx=91150, my=110950;
  const points=new Map();
  let active=false, pose, pending=0;
  function draw() {
    pending=0;
    if(!active || !pose)return;
    const {lon,lat,lift,heading,tilt,range}=pose;
    camera.lookAt(C.Cartesian3.fromDegrees(lon,lat,ground(lon,lat)+lift),
      new C.HeadingPitchRange(heading,-tilt,range));
    camera.lookAtTransform(C.Matrix4.IDENTITY);
    onMove(pose);
    viewer.scene.requestRender();
  }
  function queue(){if(!pending)pending=requestAnimationFrame(draw);}
  function reset(){points.clear();if(pending)cancelAnimationFrame(pending);pending=0;}
  const clamp=C.Math.clamp;
  function zoom(factor){pose.range=clamp(pose.range*factor,18,4000);queue();}
  function pan(dx,dy){
    const scale=2*pose.range*Math.tan(camera.frustum.fovy/2)/Math.max(canvas.clientHeight,1);
    const c=Math.cos(pose.heading),s=Math.sin(pose.heading);
    const forward=dy/Math.max(.32,Math.sin(pose.tilt));
    pose.lon=clamp(pose.lon+scale*(-dx*c+forward*s)/mx,west,east);
    pose.lat=clamp(pose.lat+scale*(dx*s+forward*c)/my,south,north);
  }
  function rotate(dx,dy){
    pose.heading-=dx*.006;
    pose.tilt=clamp(pose.tilt+dy*.005,.22,1.51);
  }
  function pair(){
    const [a,b]=points.values();
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
  }
  canvas.addEventListener("pointerdown",e=>{
    if(!active || e.button>2)return;
    canvas.setPointerCapture(e.pointerId);
    points.set(e.pointerId,{x:e.clientX,y:e.clientY,travel:0,pan:e.shiftKey||e.button!==0});
    if(points.size>1)for(const p of points.values())p.travel=10;
  });
  canvas.addEventListener("pointermove",e=>{
    const p=points.get(e.pointerId);if(!active||!p)return;
    const before=points.size===2?pair():null,dx=e.clientX-p.x,dy=e.clientY-p.y;
    p.x=e.clientX;p.y=e.clientY;p.travel+=Math.abs(dx)+Math.abs(dy);
    if(before){const after=pair();pan(after.x-before.x,after.y-before.y);zoom(before.d/after.d);}
    else if(points.size===1 && p.travel>3){if(p.pan||e.shiftKey)pan(dx,dy);else rotate(dx,dy);queue();}
  });
  canvas.addEventListener("pointerup",e=>{
    const p=points.get(e.pointerId);points.delete(e.pointerId);
    if(active && p && p.travel<6 && !p.pan)onPick(e);
  });
  for(const type of ["pointercancel","lostpointercapture"])canvas.addEventListener(type,e=>points.delete(e.pointerId));
  canvas.addEventListener("contextmenu",e=>{if(active)e.preventDefault();});
  canvas.addEventListener("wheel",e=>{
    if(!active)return;
    e.preventDefault();zoom(Math.exp(clamp(e.deltaY*(e.deltaMode===1?.025:.0013),-.65,.65)));
  },{passive:false});
  return {
    get pose(){return pose;},
    setActive(on){active=on;reset();if(on)draw();},
    set(next){pose=next;draw();},
    refresh:draw, zoom,
    key(code,shift){
      if(!active)return false;
      if(["Equal","NumpadAdd","Minus","NumpadSubtract"].includes(code)){zoom(["Equal","NumpadAdd"].includes(code)?.80:1.25);return true;}
      const delta={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[code];
      if(!delta)return false;
      if(shift)pan(...delta);else rotate(...delta);
      queue();return true;
    }
  };
}
