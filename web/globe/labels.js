"use strict";

// Keep hybrid labels readable at screen scale, including when the camera tilts.
function campusLabels(C, viewer, records, streets, grid) {
  const host=document.createElement("div");
  host.className="hybrid-labels";host.setAttribute("aria-hidden","true");
  document.getElementById("earth").append(host);
  const items=[];
  const landmarks=/^(Torreyson Library|A\. E\. Burdick Hall|Old Main|Main Hall|Estes Stadium|Ronnie Williams Student Center|Reynolds Performance Hall|Lewis Science Center|Bear Stadium grandstand|Bear Village Bldg 5)$/i;
  function add(name,position,category,priority) {
    const label=document.createElement("span");
    label.className="basemap-label "+category;
    label.textContent=name;label.hidden=true;host.append(label);
    items.push({label,position,priority});
  }
  for(const {p,anchor} of records) {
    if(p.name_quality!=="Campus reference" && !landmarks.test(p.name))continue;
    const major=landmarks.test(p.name);
    add(/^Bear Village Bldg 5$/.test(p.name)?"Bear Village":p.name,anchor,"place",major?0:2);
  }
  for(const [name,lon,lat] of streets) {
    add(name,C.Cartesian3.fromDegrees(lon,lat,elevation(grid,lon,lat)+1),"street",1);
  }
  items.sort((a,b)=>a.priority-b.priority);
  const matrix=new C.Matrix4(),xy=new C.Cartesian2();
  let size="",dirty=true;
  viewer.scene.postRender.addEventListener(()=>{
    if(host.hidden)return;
    const w=host.clientWidth,h=host.clientHeight,key=[w,h].join("/");
    if(!dirty && size===key && C.Matrix4.equals(matrix,viewer.camera.viewMatrix))return;
    size=key;dirty=false;C.Matrix4.clone(viewer.camera.viewMatrix,matrix);
    const height=viewer.camera.positionCartographic.height;
    const occupied=[];
    for(const {label,position,priority} of items) {
      label.hidden=true;
      if(height>8500 || (priority===2 && height>900)) continue;
      const p=C.SceneTransforms.worldToWindowCoordinates(viewer.scene,position,xy);
      if(!p||p.x<0||p.x>w||p.y<0||p.y>h)continue;
      const width=label.textContent.length*6.7+12;
      const x=p.x-width/2,y=p.y-18;
      if(x<2||y<2||x+width>w-2||y>h-38)continue;
      if(occupied.some(b=>x<b.x+b.w+6 && x+width>b.x-6 && y<b.y+b.h+5 && y+18>b.y-5))continue;
      occupied.push({x,y,w:width,h:18});
      label.style.left=Math.round(p.x)+"px";label.style.top=Math.round(y)+"px";label.hidden=false;
    }
  });
  return {setVisible(show){host.hidden=!show;dirty=true;viewer.scene.requestRender();}};
}
