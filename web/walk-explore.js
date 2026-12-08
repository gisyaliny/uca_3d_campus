"use strict";

window.CampusWalkExplore = (() => {
  const east=91150,north=110950,origin=[-92.457,35.075];
  // Outdoor destinations have their own URL keys and never enter the building inventory.
  const landmarks=[
    {site:"harding-plaza",p:{name:"Harding Centennial Plaza",use:"Campus plaza",aliases:["Harding fountain","Centennial fountain"]},
      center:[-92.45481,35.079826],viewpoint:[-92.45458,35.079826],span:[44,40],
      description:"The circular plaza and fountain east of Irby Hall.",approach:"East approach, looking west toward the fountain."},
    {site:"first-security-field",p:{name:"First Security Field",use:"Football field",aliases:["Estes Stadium","football","striped field"]},
      center:[-92.460007,35.080273],viewpoint:[-92.459655,35.080265],span:[61,123],
      description:"The purple and gray football field at Estes Stadium.",approach:"East sideline, looking across the field."},
    {site:"tennis-complex",p:{name:"Tennis Complex",use:"Outdoor tennis courts",aliases:["south tennis","tennis courts","south campus courts"]},
      center:[-92.457766,35.074874],viewpoint:[-92.457535,35.074905],span:[96,86],
      description:"The two groups of outdoor tennis courts on the south campus.",approach:"Between the two groups of courts, facing southwest."}
  ];
  const bounds=[-92.464,35.064,-92.450,35.086];
  const contextBounds=[-92.4735,35.059,-92.4405,35.093];
  const conwayBounds=[-92.515,35.031,-92.399,35.121];
  const project=([lon,lat])=>[(lon-origin[0])*east,(origin[1]-lat)*north];
  const unproject=([x,y])=>[origin[0]+x/east,origin[1]-y/north];
  const distance=(a,b)=>Math.hypot((a[0]-b[0])*east,(a[1]-b[1])*north);
  const fmt=d=>d>=1000?(d/1000).toFixed(2)+" km":Math.round(d)+" m";
  const heading=(a,b)=>Math.atan2((b[0]-a[0])*east,(b[1]-a[1])*north);
  const compass=h=>["north","northeast","east","southeast","south","southwest","west","northwest"][(Math.round(h*4/Math.PI)%8+8)%8];
  const kindName={google:"Google panorama",uca:"UCA tour landmark",photo:"Site photo"};
  const kindColor={google:"#07786f",uca:"#713ba2",photo:"#bd551b"};
  function link(label,url){
    const a=document.createElement("a");a.href=url;a.textContent=label;a.target="_blank";a.rel="noopener noreferrer";return a;
  }
  function stopsAlong(line,junctions=[]){
    const cumulative=[0];
    for(let i=1;i<line.length;i++)cumulative.push(cumulative[i-1]+distance(line[i-1],line[i]));
    const decision=new Set(junctions),stops=[0];let lastBearing=null,previous=0;
    for(let i=1;i<line.length-1;i++){
      // Short mapped vertices around curves do not each need a separate instruction.
      if(cumulative[i]-cumulative[previous]<7)continue;
      let ahead=i+1;while(ahead<line.length-1 && cumulative[ahead]-cumulative[i]<7)ahead++;
      const incoming=lastBearing??heading(line[previous],line[i]),outgoing=heading(line[i],line[ahead]);
      const turn=Math.abs(Math.atan2(Math.sin(outgoing-incoming),Math.cos(outgoing-incoming)));
      const segment=cumulative[i]-cumulative[stops.at(-1)];
      if((turn>.58 && segment>12 && decision.has(i)) || segment>=65){
        stops.push(i);lastBearing=outgoing;previous=i;
      }
    }
    if(line.length>1 && stops.at(-1)!==line.length-1)stops.push(line.length-1);
    return {stops,cumulative};
  }
  function attach(options){
    const {button,records,network,coverage,imageUrl}=options;
    const byID=new Map(records.map(r=>[r.id,r])),points=coverage.points||[],starts=network.data.starts||[];
    const dialog=document.createElement("dialog");dialog.id="walk-explore-dialog";dialog.setAttribute("aria-labelledby","we-title");
    dialog.innerHTML='<div class="we-head"><h2 id="we-title">Campus walking map</h2><button id="we-close" aria-label="Close walking map">×</button></div>'+
      '<div class="we-work"><div class="we-aside"><div class="we-tabs" role="group" aria-label="Map tools"><button id="we-walk-tab" aria-pressed="true">Plan a walk</button><button id="we-views-tab" aria-pressed="false">Real views</button></div>'+
      '<section id="we-walk"><div class="we-form-fields"><div><label for="we-start">Starting point</label><select id="we-start"></select></div><div><label for="we-destination">Destination building</label><select id="we-destination"></select></div></div>'+
      '<p class="we-small" id="we-start-help"></p><div class="we-actions"><button class="we-primary" id="we-plan">Find a route</button><button id="we-pick" aria-pressed="false">Pick start on map</button><button id="we-explore" hidden>Explore from here in 3D</button></div>'+
      '<div class="we-result"><p class="we-help" id="we-status" role="status"></p><div id="we-progress" hidden><p class="we-direction" id="we-step" aria-live="polite"></p><div class="we-steps"><button id="we-prev">← Previous</button><button id="we-next">Next step →</button></div><div class="we-actions"><button class="we-primary" id="we-follow" hidden>Walk in 3D</button><button id="we-near" hidden></button><button id="we-clear">Clear route</button></div></div></div></section>'+
      '<section id="we-imagery" hidden><label for="we-viewpoint">Published viewpoints</label><select id="we-viewpoint"></select><div class="we-view" id="we-place"></div>'+
      '<details class="we-source"><summary>Coverage &amp; sources</summary><div id="we-sources"></div></details></section></div>'+
      '<div class="we-map-wrap"><div class="we-map-stage"><canvas tabindex="0" id="we-map" aria-label="North-up campus map. Arrow keys pan, plus and minus zoom. Use the viewpoint list to inspect points by keyboard."></canvas>'+
      '<span class="we-north" aria-hidden="true">↑ N</span><div class="we-map-tools"><button id="we-zoom-in" aria-label="Zoom in on walking map">+</button><button id="we-zoom-out" aria-label="Zoom out on walking map">−</button><button id="we-fit" title="Fit campus" aria-label="Fit walking map to campus">Fit</button></div>'+
      '<span class="we-scale" aria-hidden="true"><span></span><i></i></span></div><div class="we-legend" aria-label="Map legend"></div></div></div>'+
      '<div class="we-attribution">2023 aerial · Arkansas GIS Office / Sanborn · Conway GIS · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a></div>';
    document.body.append(dialog);
    const el=id=>dialog.querySelector("#we-"+id),canvas=el("map"),ctx=canvas.getContext("2d"),legend=dialog.querySelector(".we-legend");
    let startPoint=options.initial,activeRoute=null,steps=null,step=0,selectedPoint=null,picking=false,tab="walk",lastTrigger=button;
    let center=[0,0],scale=1,w=0,h=0,baseScale=1,frame=0,backgroundDirty=true,fitted=false;
    const backdrop=document.createElement("canvas"),back=backdrop.getContext("2d");
    const layers=[],nodeXY=network.data.nodes.map(project);
    const outlines=records.map(r=>{
      const geom=r.geometry;if(!geom)return [];
      const polygons=geom.type==="Polygon"?[geom.coordinates]:geom.coordinates;
      return polygons.flat().map(ring=>ring.map(project));
    });
    const addOption=(select,value,text)=>select.add(new Option(text,value));
    addOption(el("start"),"current",options.pose?"My position":"Campus starting point");
    for(const s of starts)addOption(el("start"),s.id,s.name);
    records.slice().sort((a,b)=>a.name.localeCompare(b.name)).forEach(r=>addOption(el("destination"),r.id,r.name));
    addOption(el("viewpoint"),"","Choose a viewpoint");
    points.forEach(p=>addOption(el("viewpoint"),p.id,p.name+" · "+kindName[p.kind]));
    const sources=el("sources");
    const sourceText=message=>{const p=document.createElement("p");p.textContent=message;sources.append(p);};
    for(const kind of ["google","uca","photo"]){
      const count=points.filter(p=>p.kind===kind).length;
      if(kind==="google")sourceText(count+" Google Street View panorama"+(count===1?"":"s")+" with verified camera locations.");
      if(kind==="uca")sourceText(count+" university tour chapters linked to campus landmarks.");
      if(kind==="photo")sourceText(count+" archived site photographs.");
    }
    if(!(coverage.runs||[]).length)sourceText("Continuous panorama coverage has not been verified on these paths. Unmarked areas have unknown coverage.");
    for(const s of coverage.sources||[]){
      const p=document.createElement("p");if(s.url)p.append(link(s.name,s.url));else p.append(s.name);
      if(s.note)p.append(" · "+s.note);sources.append(p);
    }
    if(coverage.checked)sourceText("Reviewed "+coverage.checked+".");
    function addLegend(type,label){
      const span=document.createElement("span"),icon=document.createElement("i");
      icon.className="we-symbol "+type;icon.ariaHidden="true";span.append(icon,label);legend.append(span);
    }
    addLegend("path","Mapped path");addLegend("route","Planned walk");
    for(const type of ["google","uca","photo"])if(points.some(p=>p.kind===type))addLegend(type,kindName[type]);
    if((coverage.runs||[]).length)addLegend("run","Verified panorama links");
    function request(base=false){backgroundDirty||=base;if(!frame&&dialog.open)frame=requestAnimationFrame(draw);}
    function screen([x,y]){return [(x-center[0])*scale+w/2,(y-center[1])*scale+h/2];}
    function world(x,y){return [(x-w/2)/scale+center[0],(y-h/2)/scale+center[1]];}
    function limitCenter(){
      center=[Math.max(-820,Math.min(820,center[0])),Math.max(-1230,Math.min(1230,center[1]))];
    }
    function fit(){
      center=[0,0];scale=baseScale;fitted=true;request(true);
    }
    function viewAt(coordinate,level=2.4){
      if(!coordinate)return;center=project(coordinate);scale=Math.max(baseScale*level,Math.min(scale,baseScale*7));limitCenter();request(true);
    }
    function zoom(factor,x=w/2,y=h/2){
      const anchor=world(x,y);scale=Math.max(baseScale*.8,Math.min(baseScale*18,scale*factor));
      center=[anchor[0]-(x-w/2)/scale,anchor[1]-(y-h/2)/scale];limitCenter();request(true);
    }
    function fitRoute(coords){
      const xy=coords.map(project),xs=xy.map(p=>p[0]),ys=xy.map(p=>p[1]);
      const l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys);
      center=[(l+r)/2,(t+b)/2];scale=Math.min(baseScale*12,Math.max(baseScale,Math.min((w-80)/Math.max(50,r-l),(h-70)/Math.max(50,b-t))));
      request(true);
    }
    function drawBase(dpr){
      backdrop.width=canvas.width;backdrop.height=canvas.height;back.setTransform(dpr,0,0,dpr,0,0);
      back.fillStyle="#c6c9bf";back.fillRect(0,0,w,h);
      for(const [img,b] of layers){
        if(!img.complete||!img.naturalWidth)continue;
        const tl=screen(project([b[0],b[3]])),br=screen(project([b[2],b[1]]));
        back.drawImage(img,tl[0],tl[1],br[0]-tl[0],br[1]-tl[1]);
      }
      back.fillStyle="rgba(20,28,29,.32)";back.fillRect(0,0,w,h);
      back.beginPath();
      for(const poly of outlines)for(const ring of poly){
        ring.forEach((xy,i)=>{const p=screen(xy);if(i)back.lineTo(...p);else back.moveTo(...p);});back.closePath();
      }
      back.fillStyle="rgba(73,44,89,.27)";back.fill("evenodd");back.strokeStyle="rgba(255,255,255,.55)";back.lineWidth=.65;back.stroke();
      back.beginPath();
      for(const [a,b] of network.data.edges){back.moveTo(...screen(nodeXY[a]));back.lineTo(...screen(nodeXY[b]));}
      back.lineWidth=scale/baseScale>3?1.5:1;back.strokeStyle="rgba(251,251,247,.84)";back.stroke();
      const runs=coverage.runs||[];
      back.strokeStyle="#57ddd0";back.lineWidth=3.5;back.setLineDash([5,3]);
      for(const run of runs){
        const coords=run.coordinates||[];back.beginPath();coords.forEach((p,i)=>i?back.lineTo(...screen(project(p))):back.moveTo(...screen(project(p))));back.stroke();
      }
      back.setLineDash([]);
      if(scale<baseScale*2.3){
        back.font='600 11px "Segoe UI",sans-serif';back.textAlign="center";back.lineJoin="round";back.lineWidth=3;
        const labels=[];
        for(const s of starts){
          if(!s.coordinate)continue;
          const [x,y]=screen(project(s.coordinate)),half=back.measureText(s.name).width/2+3;
          for(const dy of [18,-14,33,-30,48]){
            const yy=y+dy;
            if(labels.some(b=>Math.abs(yy-b.y)<14 && Math.abs(x-b.x)<half+b.half))continue;
            back.strokeStyle="#393141";back.strokeText(s.name,x,yy);back.fillStyle="white";back.fillText(s.name,x,yy);
            labels.push({x,y:yy,half});break;
          }
        }
      }
      backgroundDirty=false;
    }
    function pin(pos,kind,highlight){
      const [x,y]=screen(project(pos)),radius=highlight?7:5;
      ctx.beginPath();
      if(kind==="uca")ctx.rect(x-radius,y-radius,2*radius,2*radius);
      else if(kind==="google"){ctx.moveTo(x,y-radius-1);ctx.lineTo(x+radius+1,y);ctx.lineTo(x,y+radius+1);ctx.lineTo(x-radius-1,y);ctx.closePath();}
      else ctx.arc(x,y,radius,0,2*Math.PI);
      ctx.fillStyle=kindColor[kind]||"#582c83";ctx.fill();ctx.strokeStyle="white";ctx.lineWidth=2;ctx.stroke();
      if(highlight){ctx.beginPath();ctx.arc(x,y,12,0,2*Math.PI);ctx.strokeStyle="#27232f";ctx.stroke();}
    }
    function dot(pos,color,r=5){
      const [x,y]=screen(project(pos));ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fillStyle=color;ctx.fill();ctx.strokeStyle="white";ctx.lineWidth=2;ctx.stroke();
    }
    function marker(pos,yaw){
      const [x,y]=screen(project(pos));ctx.save();ctx.translate(x,y);ctx.rotate(yaw||0);ctx.beginPath();
      ctx.moveTo(0,-11);ctx.lineTo(7,7);ctx.lineTo(0,4);ctx.lineTo(-7,7);ctx.closePath();
      ctx.fillStyle="#126bbb";ctx.fill();ctx.strokeStyle="white";ctx.lineWidth=2;ctx.stroke();ctx.restore();
    }
    function draw(){
      frame=0;if(!dialog.open)return;
      const rect=canvas.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);
      if(!rect.width||!rect.height)return;
      if(w!==rect.width||h!==rect.height||canvas.width!==Math.round(rect.width*dpr)){
        const ratio=fitted?scale/baseScale:1;w=rect.width;h=rect.height;
        canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
        baseScale=Math.min((w-18)/(east*(bounds[2]-bounds[0])),(h-18)/(north*(bounds[3]-bounds[1])));
        scale=ratio*baseScale;fitted=true;backgroundDirty=true;
      }
      if(backgroundDirty)drawBase(dpr);
      ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(backdrop,0,0);ctx.setTransform(dpr,0,0,dpr,0,0);
      if(activeRoute){
        ctx.beginPath();activeRoute.coordinates.forEach((p,i)=>i?ctx.lineTo(...screen(project(p))):ctx.moveTo(...screen(project(p))));
        ctx.lineJoin="round";ctx.lineCap="round";ctx.strokeStyle="white";ctx.lineWidth=6;ctx.stroke();ctx.lineWidth=3.6;ctx.strokeStyle="#752d9e";ctx.stroke();
        dot(activeRoute.coordinates.at(-1),"#582c83",6);
      }
      const selected=selectedPoint?.id;
      for(const p of points)if(p.id!==selected)pin([p.lon,p.lat],p.kind,false);
      if(selectedPoint)pin([selectedPoint.lon,selectedPoint.lat],selectedPoint.kind,true);
      const live=options.pose?.();
      if(startPoint && (!live||el("start").value!=="current"))dot(startPoint,"#272c32",5);
      if(live)marker([live.lon,live.lat],live.yaw);
      if(activeRoute && (step>0||!live)){
        const i=steps.stops[step],coords=activeRoute.coordinates;
        marker(coords[i],heading(coords[Math.max(0,i-1)],coords[Math.min(coords.length-1,i+1)]));
      }
      const bar=[10,25,50,100,200,500].filter(v=>v*scale<85).at(-1)||5;
      dialog.querySelector(".we-scale span").textContent=bar+" m";dialog.querySelector(".we-scale i").style.width=bar*scale+"px";
    }
    function loadImages(){
      if(layers.length)return;
      for(const [path,b] of [["campus-data/context-conway-preview.jpg",conwayBounds],["campus-data/context-neighborhood-2023.jpg",contextBounds],["campus-data/campus-aerial-preview.jpg",bounds]]){
        const img=new Image();layers.push([img,b]);img.onload=()=>request(true);img.src=imageUrl(path);
      }
    }
    function setTab(name){
      tab=name;el("walk").hidden=name!=="walk";el("imagery").hidden=name!=="views";
      el("walk-tab").setAttribute("aria-pressed",String(name==="walk"));el("views-tab").setAttribute("aria-pressed",String(name==="views"));
      if(name==="views")setPicking(false);request();
    }
    function selectPoint(point,focus){
      selectedPoint=point||null;el("viewpoint").value=point?.id||"";const panel=el("place");panel.replaceChildren();
      if(!point){
        const n=document.createElement("p");n.className="we-help";n.textContent="Choose a marker or a viewpoint from the list. The lines on the map show walking paths; imagery is documented at marked locations.";panel.append(n);request();return;
      }
      setTab("views");const title=document.createElement("h3");title.textContent=point.name;panel.append(title);
      const position=point.position==="landmark"?"Mapped by building · camera location unknown":
        point.position==="camera"?"Camera location":null;
      const meta=document.createElement("p");meta.className="we-meta";meta.textContent=[kindName[point.kind],point.date,position].filter(Boolean).join(" · ");panel.append(meta);
      if(point.image){const img=new Image();img.src=imageUrl(point.image);img.alt=point.name;panel.append(img);}
      if(point.note){const note=document.createElement("p");note.className="we-help";note.textContent=point.note;panel.append(note);}
      if(point.url){
        const label={photo:"Photo source ↗",uca:"Open UCA tour chapter ↗",google:"Open Google Street View ↗"};
        const a=link(label[point.kind]||"Open published view ↗",point.url);a.className="we-link";panel.append(a);
      }
      if(point.credit||point.license){
        const c=document.createElement("p");c.className="we-meta";c.append(point.credit||"");
        if(point.license)c.append(" · ",point.licenseUrl?link(point.license,point.licenseUrl):point.license);
        if(point.changes)c.append(" · "+point.changes);panel.append(c);
      }
      const shared=points.filter(p=>p!==point && (point.buildingId && point.buildingId===p.buildingId || distance([point.lon,point.lat],[p.lon,p.lat])<6));
      if(shared.length){
        const related=document.createElement("div");related.className="we-actions";
        for(const p of shared){
          const btn=document.createElement("button");btn.textContent="Also here: "+kindName[p.kind];btn.onclick=()=>selectPoint(p,true);related.append(btn);
        }
        panel.append(related);
      }
      if(focus)viewAt([point.lon,point.lat]);request();
    }
    function setPicking(value){
      picking=value;el("pick").setAttribute("aria-pressed",String(value));canvas.style.cursor=value?"crosshair":"grab";
      el("pick").textContent=value?"Cancel map pick":"Pick start on map";
      if(value)el("status").textContent="Click a mapped path to place the start of your walk.";
    }
    function resetRoute(clearGuidance=!options.pose){
      activeRoute=null;steps=null;step=0;el("progress").hidden=true;
      if(clearGuidance)options.onRoute?.(null);request();
    }
    function current(){
      const pos=options.pose?.();return pos?[pos.lon,pos.lat]:options.initial;
    }
    function setStart(){
      const key=el("start").value,s=starts.find(it=>it.id===key);
      startPoint=key==="current"?current():key==="custom"?startPoint:s?.coordinate;
      el("start-help").textContent=s?.note||"";
      el("explore").hidden=!(options.onStart && key!=="current" && startPoint);
      if(key!=="current"&&startPoint)viewAt(startPoint,1.7);
      resetRoute();setPicking(false);el("status").textContent="Choose a building to find a walk along mapped paths.";
    }
    function showStep(){
      if(!activeRoute)return;const coords=activeRoute.coordinates,i=steps.stops[step],j=steps.stops[step+1];
      el("prev").disabled=step===0;el("next").disabled=step===steps.stops.length-1;
      el("step").textContent=j==null?"End of mapped route near "+activeRoute.name:
        "Step "+(step+1)+" of "+(steps.stops.length-1)+" · Head "+compass(heading(coords[i],coords[j]))+" for "+fmt(steps.cumulative[j]-steps.cumulative[i])+".";
      const nearby=points.map(p=>({p,d:distance([p.lon,p.lat],coords[i])})).filter(it=>it.d<=40).sort((a,b)=>a.d-b.d)[0];
      const near=el("near");near.hidden=!nearby;
      if(nearby){
        near.textContent="Nearby: "+nearby.p.name;
        near.onclick=()=>selectPoint(nearby.p,true);
      }
      request();
    }
    function advance(delta){
      if(!activeRoute)return;
      step=Math.max(0,Math.min(steps.stops.length-1,step+delta));showStep();
      const coords=activeRoute.coordinates,i=steps.stops[step];
      viewAt(coords[i],4);
      if(!options.pose)options.onPreview?.(coords[i],heading(coords[Math.max(0,i-1)],coords[Math.min(i+1,coords.length-1)]));
    }
    function plan(){
      setPicking(false);if(el("start").value==="current")startPoint=current();
      const target=byID.get(el("destination").value);if(!target||!startPoint)return;
      const poly=target.geometry.type==="Polygon"?target.geometry.coordinates[0]:target.geometry.coordinates[0][0];
      const xy=poly.reduce((a,p)=>[a[0]+p[0],a[1]+p[1]],[0,0]).map(x=>x/poly.length);
      const route=network.route(startPoint,xy,target.id);
      if(!route?.coordinates?.length){resetRoute();el("status").textContent="No connected outdoor route is mapped between these places. Try another start or inspect local viewpoints.";return;}
      activeRoute={...route,id:target.id,name:target.name};steps=stopsAlong(route.coordinates,route.junctions);step=0;
      const startGap=route.startGap||0,endGap=route.endGap||0;
      el("status").textContent=fmt(route.distance)+" on mapped paths to "+target.name+"."+
        (startGap>=6?" First path is "+fmt(startGap)+" from the chosen start.":"")+
        (endGap>=5?" Path ends "+fmt(endGap)+" from the building.":" Route ends on a nearby path.")+" Entrance access is unverified.";
      el("progress").hidden=false;el("follow").hidden=!options.onRoute||!options.pose||route.coordinates.length<2;
      if(!options.pose)options.onRoute?.(activeRoute);
      showStep();fitRoute(route.coordinates);
    }
    el("follow").onclick=()=>{
      if(!activeRoute)return;
      const [first,second]=activeRoute.coordinates;
      if(el("start").value!=="current" && options.onStart?.(first,second?heading(first,second):null)===false){
        el("status").textContent="This start is outside the walkable scene. Choose another path.";return;
      }
      options.onRoute?.(activeRoute);dialog.close();
    };
    el("explore").onclick=()=>{
      if(!startPoint || options.onStart?.(startPoint)===false){
        el("status").textContent="This starting point is outside the walkable scene.";return;
      }
      resetRoute(true);dialog.close();
    };
    let drag=null;
    canvas.onpointerdown=e=>{if(drag||e.button!==0)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:0};canvas.setPointerCapture(e.pointerId);};
    canvas.onpointermove=e=>{
      if(drag?.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      drag.x=e.clientX;drag.y=e.clientY;drag.moved+=Math.abs(dx)+Math.abs(dy);
      if(drag.moved>4){center=[center[0]-dx/scale,center[1]-dy/scale];limitCenter();request(true);}
    };
    canvas.onpointercancel=canvas.onlostpointercapture=()=>{drag=null;};
    canvas.onpointerup=e=>{
      if(drag?.id!==e.pointerId)return;const moved=drag.moved;drag=null;if(moved>5)return;
      const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
      if(picking){
        const pos=network.nearest(unproject(world(x,y)));
        if(!pos||pos.distance>22){el("status").textContent="No mapped path nearby. Zoom in and pick directly on a path.";return;}
        if(!el("start").querySelector('[value="custom"]'))addOption(el("start"),"custom","Picked path");
        startPoint=pos.coordinate;el("start").value="custom";setStart();return;
      }
      const near=points.map(p=>[p,screen(project([p.lon,p.lat]))]).map(([p,xy])=>[p,Math.hypot(xy[0]-x,xy[1]-y)]).sort((a,b)=>a[1]-b[1])[0];
      if(near&&near[1]<=16)selectPoint(near[0],true);
    };
    canvas.onwheel=e=>{e.preventDefault();const r=canvas.getBoundingClientRect();zoom(e.deltaY<0?1.25:.8,e.clientX-r.left,e.clientY-r.top);};
    canvas.onkeydown=e=>{
      const arrows={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
      if(arrows[e.key]){e.preventDefault();const [x,y]=arrows[e.key];center=[center[0]+x*55/scale,center[1]+y*55/scale];limitCenter();request(true);}
      else if(["+","=","-","Home"].includes(e.key)){e.preventDefault();if(e.key==="Home")fit();else zoom(e.key==="-" ? .75 : 1.35);}
    };
    el("zoom-in").onclick=()=>zoom(1.6);el("zoom-out").onclick=()=>zoom(1/1.6);el("fit").onclick=fit;
    el("walk-tab").onclick=()=>setTab("walk");el("views-tab").onclick=()=>setTab("views");
    el("viewpoint").onchange=()=>selectPoint(points.find(p=>p.id===el("viewpoint").value),true);
    el("pick").onclick=()=>{
      setPicking(!picking);
      if(!picking)el("status").textContent=activeRoute?fmt(activeRoute.distance)+" on mapped paths to "+activeRoute.name+".":"Choose a building to find a walk along mapped paths.";
    };el("start").onchange=setStart;
    el("destination").onchange=()=>{resetRoute();el("status").textContent="Ready to find a route.";};
    el("plan").onclick=plan;el("prev").onclick=()=>advance(-1);el("next").onclick=()=>advance(1);
    el("clear").onclick=()=>{resetRoute(true);el("status").textContent="Route cleared.";};
    el("close").onclick=()=>dialog.close();
    dialog.addEventListener("close",()=>{setPicking(false);lastTrigger?.focus({preventScroll:true});});
    const observer=new ResizeObserver(()=>request(true));observer.observe(canvas);
    function open(settings={}){
      if(dialog.open)return;
      lastTrigger=document.activeElement instanceof HTMLElement?document.activeElement:button;
      if(!activeRoute){
        const id=settings.destination||options.activeBuilding?.();
        if(id && byID.has(id))el("destination").value=id;
        else if(!fitted&&byID.has("UCA-764BF050"))el("destination").value="UCA-764BF050";
        if(el("start").value==="current")startPoint=current();
        if(!el("status").textContent)el("status").textContent="Choose a building to find a walk along mapped paths.";
      }
      dialog.showModal();loadImages();request(true);
      const pointId=settings.pointId||settings.point;
      if(pointId){
        draw();
        selectPoint(points.find(p=>p.id===pointId),true);
      }
    }
    selectPoint(null,false);
    if(button){button.disabled=false;button.onclick=()=>open();}
    return {open,clearRoute(){resetRoute(false);el("status").textContent="Route cleared.";},updatePose(){if(dialog.open)request();},destroy(){observer.disconnect();dialog.remove();if(button)button.onclick=null;}};
  }
  return {attach,landmarks};
})();
