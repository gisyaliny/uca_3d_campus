"use strict";
const CampusWalkSetup=(()=>{
  const mx=91150,my=110950;
  function metres(a,b){return Math.hypot((a[0]-b[0])*mx,(a[1]-b[1])*my);}
  function bearing(a,b){return Math.atan2((b[0]-a[0])*mx,(b[1]-a[1])*my);}
  function progress(coords,p){
    let best={gap:Infinity,along:0,index:0},sum=0;
    for(let i=1;i<coords.length;i++){
      const a=coords[i-1],b=coords[i],dx=(b[0]-a[0])*mx,dy=(b[1]-a[1])*my,length=Math.hypot(dx,dy);
      if(!length)continue;
      const t=Math.max(0,Math.min(1,((p[0]-a[0])*mx*dx+(p[1]-a[1])*my*dy)/(length*length)));
      const gap=Math.hypot((p[0]-a[0])*mx-t*dx,(p[1]-a[1])*my-t*dy);
      if(gap<best.gap)best={gap,along:sum+t*length,index:i-1};
      sum+=length;
    }
    return {...best,total:sum};
  }
  function turns(c,junctions){
    const marks=[0];for(let i=1;i<c.length;i++)marks.push(marks[i-1]+metres(c[i-1],c[i]));
    const cues=[];
    for(const i of (junctions||[])){
      if(i<=0||i>=c.length-1)continue;
      let a=i-1,b=i+1;
      while(a>0 && marks[i]-marks[a]<5)a--;
      while(b<c.length-1 && marks[b]-marks[i]<5)b++;
      const delta=bearing(c[i],c[b])-bearing(c[a],c[i]);
      const angle=Math.atan2(Math.sin(delta),Math.cos(delta));
      if(Math.abs(angle)<.65)continue;
      const cue={along:marks[i],angle},last=cues[cues.length-1];
      if(last && cue.along-last.along<8){if(Math.abs(angle)>Math.abs(last.angle))cues[cues.length-1]=cue;}
      else cues.push(cue);
    }
    return cues;
  }
  function attach(options){
    const {button,root="",pose,onRoute,records}=options;
    let component,pending,coverage,networkData,route,cues=[],lastPose,lastDraw=0,queued,nearest,arrived=false;
    const guidance=options.guidance,near=options.near;
    function navigation(value){
      route=value?.coordinates?.length>1?value:null;cues=route?turns(route.coordinates,route.junctions):[];
      arrived=false;
      if(guidance)guidance.hidden=!route;lastPose=null;onRoute?.(route);update();
    }
    function imageUrl(path){return window.CAMPUS_ASSETS?.[path]||root+path;}
    async function load(name){
      const path="walk-data/"+name;
      if(window.CAMPUS_ASSETS?.[path])return window.CAMPUS_ASSETS[path];
      const response=await fetch(root+path);if(!response.ok)throw Error("Could not load "+name);return response.json();
    }
    async function open(config){
      if(!component){
        if(!pending)pending=Promise.all([load("network.json"),load("ground-views.json")]).then(([data,views])=>{
          networkData=data;coverage=views;
          component=CampusWalkExplore.attach({...options,network:CampusWalkNetwork.create(data),coverage:views,imageUrl,onRoute:navigation});
          update();
        }).finally(()=>{pending=null;});
        try{await pending;}catch(e){button.title=e.message;button.textContent="Walking map unavailable · Retry";console.error(e);return;}
      }
      component.open(config||{});
    }
    button.onclick=()=>open();button.disabled=false;
    if(guidance)document.getElementById("walk-end").onclick=()=>{component?.clearRoute?.();navigation(null);};
    if(near)near.onclick=()=>nearest&&open({pointId:nearest.id});
    function update(){
      component?.updatePose?.();
      if(!pose||!coverage)return;
      const state=pose();if(!state)return;
      const p=[state.lon,state.lat],yaw=state.yaw;
      if(lastPose && metres(lastPose,p)<.35 && Math.abs(lastPose[2]-yaw)<.04)return;
      const now=performance.now();
      if(now-lastDraw<110 && lastPose){if(!queued)queued=setTimeout(()=>{queued=0;update();},115);return;}
      lastDraw=now;lastPose=[...p,yaw];
      if(near){
        let range=25;nearest=null;
        for(const v of coverage.points){const d=metres(p,[v.lon,v.lat]);if(d<range){nearest=v;range=d;}}
        near.hidden=!nearest;if(nearest)near.textContent="Nearby real view · "+nearest.name;
      }
      if(!route||!guidance)return;
      const coords=route.coordinates,at=progress(coords,p),remaining=Math.max(0,at.total-at.along);
      const cue=cues.find(c=>c.along>at.along+2.5);
      let hint;
      if(at.gap>15)hint="Rejoin the marked path";
      else if(remaining<5){
        hint="At the mapped approach";
        if(!arrived){arrived=true;options.onArrival?.(route);}
      }
      else if(cue && cue.along-at.along<35)hint=(cue.angle>0?"Turn right":"Turn left")+" in "+Math.round(cue.along-at.along)+" m";
      else hint="Follow the marked path";
      document.getElementById("walk-instruction").textContent=hint;
      document.getElementById("walk-remaining").textContent=at.gap>15?Math.round(at.gap)+" m from the route":Math.round(remaining)+" m along path · "+(route.name||"Destination");
      const can=document.getElementById("walk-mini"),ctx=can.getContext("2d"),cx=can.width/2,cy=can.height/2,scale=1.12;
      const xy=ll=>[cx+(ll[0]-p[0])*mx*scale,cy-(ll[1]-p[1])*my*scale];
      ctx.fillStyle="#f5f4ed";ctx.fillRect(0,0,can.width,can.height);
      ctx.lineWidth=1;ctx.strokeStyle="#bbbcb2";ctx.beginPath();
      for(const [i,j] of networkData.edges){
        const a=networkData.nodes[i],b=networkData.nodes[j];
        if(Math.abs(a[0]-p[0])>.0014 && Math.abs(b[0]-p[0])>.0014)continue;
        if(Math.abs(a[1]-p[1])>.001 && Math.abs(b[1]-p[1])>.001)continue;
        ctx.moveTo(...xy(a));ctx.lineTo(...xy(b));
      }
      ctx.stroke();ctx.strokeStyle="#582c83";ctx.lineWidth=3;ctx.beginPath();coords.forEach((ll,i)=>i?ctx.lineTo(...xy(ll)):ctx.moveTo(...xy(ll)));ctx.stroke();
      ctx.save();ctx.translate(cx,cy);ctx.rotate(yaw);ctx.beginPath();ctx.moveTo(0,-9);ctx.lineTo(6,6);ctx.lineTo(0,3);ctx.lineTo(-6,6);ctx.closePath();
      ctx.fillStyle="#066075";ctx.fill();ctx.strokeStyle="white";ctx.lineWidth=1.5;ctx.stroke();ctx.restore();
      ctx.fillStyle="#41384a";ctx.font="bold 11px sans-serif";ctx.fillText("N ↑",5,13);
    }
    // Ground views are small; the walk network is only needed once the map opens.
    if(near)load("ground-views.json").then(c=>{coverage=c;update();}).catch(()=>{});
    return {open,update,clear:()=>{if(route){component?.clearRoute?.();navigation(null);}}};
  }
  return {attach};
})();
