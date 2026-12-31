// Each view shares Atlas selection. The isolated walking renderer keeps its
// controls isolated. With memory to spare both 3D views stay loaded and the
// hidden one sleeps; otherwise the one left behind is released.
window.mountCampus=({state,scene,selectBuilding,clearSelection})=>{
  const root=document.querySelector('.maparea');
  const assets=window.CAMPUS_DATA?'web/runtime/':'runtime/';
  const host=document.createElement('div');
  host.id='campus-engine';
  host.innerHTML='<section id="campus-orbit" aria-label="Orbit"><div class="orbit-controls"><button data-home>Full campus</button><button data-north>North up</button><button aria-label="Zoom in" data-zoom="0.7">+</button><button aria-label="Zoom out" data-zoom="1.4">−</button></div><div id="orbit-tag" hidden></div><div class="orbit-hint">Drag to orbit &nbsp; · &nbsp; Right drag to pan &nbsp; · &nbsp; Scroll to zoom</div></section><div id="campus-progress" hidden><img class="load-logo" alt="University of Central Arkansas Geography" src="'+(window.CAMPUS_DATA?'web/':'')+'assets/uca-brand/geography.png"><div class="load-copy"><p>CONWAY, ARKANSAS</p><h2></h2><div><span role="status"></span><b></b></div><progress max="100" aria-label="Loading"></progress><small></small></div></div>';
  const marker=document.createElement('span');
  marker.id='field-location';marker.title='Walking position';marker.hidden=true;
  root.append(host,marker);
  const stage=host.firstElementChild, status=host.lastElementChild, tag=stage.querySelector('#orbit-tag');
  const secret=crypto.getRandomValues(new Uint32Array(4)).join('-');
  let orbit,loading,frame,ready=false,mode,pose,go=state.selected,external=false;
  let person,locale,selecting=false,picker,setup,pendingIdentity=true
  try{
    person=JSON.parse(localStorage.getItem('virtue.player.v1')||'null')
    // Migrate only untouched pairs from the previous default profiles.
    if(person && person.kit===undefined){
      const legacy={"f07": ["Alex", "United States"], "m18": ["Marcus Silva", "Brazil"], "f14": ["Mia Ito", "Japan"], "m17": ["Noah Okafor", "Nigeria"], "f13": ["Sofía León", "Mexico"], "m04": ["Eli Chen", "Canada"], "f08": ["Zoe Kapoor", "India"], "m12": ["Jay Mensah", "Ghana"], "f04": ["Nina Moreau", "France"], "m06": ["Liam Ellis", "Australia"], "f17": ["Ava Lin", "China"], "m10": ["Leo Kamau", "Kenya"], "m01": ["Sam Seo", "South Korea"], "f01": ["Iris Vega", "Colombia"], "m07": ["Owen Roth", "Germany"], "f02": ["June Tran", "Vietnam"], "m09": ["Theo Kaya", "Türkiye"]}[person.model]
      if(legacy&&person.name===legacy[0]&&person.country===legacy[1]){
        person.name=legacy[0].split(' ')[0]
        person.country='Unspecified'
        if(person.hair===0)delete person.hair
      }
    }
    locale=localStorage.getItem('virtue.locale')
  }catch{}
  locale=new URLSearchParams(location.search).get('lang')||locale||'en'
  const profile=document.getElementById('wardrobe')
  function indicate(){
    if(!person)return
    profile.title=person.name+' · '+(locale==='zh'?'更换角色':'Change character')
    profile.setAttribute('aria-label',profile.title)
  }
  indicate()
  async function welcome(initial=false){
    if(selecting)return
    selecting=true;sync()
    document.body.classList.add('opening-virtue')
    const curtain=document.createElement('div')
    curtain.className='virtue-curtain';curtain.textContent='UCA Virtue'
    document.body.append(curtain)
    try{
      setup??=Promise.all(['studio.js','cast.js'].map(name=>load(name)))
      await setup
      picker??=window.virtueStudio()
      const result=await picker.open({person,locale,initial,mode,onPaint:()=>curtain.remove()})
      if(result){
        person=result.person;locale=result.locale;pendingIdentity=true
        try{
          localStorage.setItem('virtue.player.v1',JSON.stringify(person))
          localStorage.setItem('virtue.locale',locale)
        }catch{}
        indicate()
      }
      selecting=false
      if(result&&result.mode!==mode)await change(result.mode)
      else sync()
    }catch(error){
      setup=null;selecting=false;sync();console.error(error)
      alert('Character selection unavailable. Check the runtime files and try again.')
    }finally{curtain.remove();document.body.classList.remove('opening-virtue')}
  }
  profile.onclick=()=>welcome()
  const scripts=new Map()
  // The four Skyline files, in bytes (written by virtua/tools/release100/pages.py).
  const sizes={"viewer.js": 6517490, "orbit.js": 12945087, "live.js": 18427314, "skin.js": 17501370}
  // Same readout as the Stride gate: what is happening, percent, megabytes.
  const readout=status.querySelector('[role=status]'),figure=status.querySelector('b'),meter=status.querySelector('progress'),detail=status.querySelector('small')
  function progress(n,label){
    n=Math.round(n);meter.value=n;figure.textContent=n+'%'
    if(readout.textContent!==label)readout.textContent=label
  }
  async function stream(name,received){
    const reply=await fetch(assets+name+'?v=1006')
    if(!reply.ok)throw new Error('Missing '+name)
    const reader=reply.body.getReader(),parts=[]
    for(;;){
      const {done,value}=await reader.read()
      if(done)return URL.createObjectURL(new Blob(parts,{type:'text/javascript'}))
      parts.push(value);received(value.length)
    }
  }
  // received: report bytes as they arrive. A file:// copy has no fetch and takes the script tag.
  function load(name,received){
    if(!scripts.has(name)){
      scripts.set(name,(typeof received==='function'&&!window.CAMPUS_DATA?stream(name,received).catch(error=>{scripts.delete(name);throw error}):Promise.resolve()).then(url=>new Promise((ok,no)=>{
        const script=document.createElement('script')
        script.onload=()=>ok()
        script.onerror=()=>{scripts.delete(name);script.remove();no(new Error('Missing '+name))}
        script.src=url||assets+name+(window.CAMPUS_DATA?'':'?v=1006')
        document.head.append(script)
      }).finally(()=>url&&URL.revokeObjectURL(url))))
    }
    return scripts.get(name)
  }
  let generation=0, orbitRequest, watchdog, low=false
  // A tab that runs out of memory is reopened by the browser, straight into the view that broke it.
  // The mark is only there while a 3D view is on screen, so finding it at start means such a crash.
  const crashKey='virtue.crash'
  let crashes=0
  try{
    const mark=JSON.parse(sessionStorage.getItem(crashKey)||'{}')
    crashes=(mark.count||0)+(mark.open?1:0)
    if(mark.open)sessionStorage.setItem(crashKey,JSON.stringify({count:crashes}))
  }catch{}
  low=crashes>0
  const guard=()=>{try{sessionStorage.setItem(crashKey,JSON.stringify({count:crashes,open:mode!=='map'&&!document.hidden}))}catch{}}
  document.addEventListener('visibilitychange',guard)
  addEventListener('pagehide',()=>{try{sessionStorage.setItem(crashKey,JSON.stringify({count:crashes}))}catch{}})
  addEventListener('pageshow',event=>{if(event.persisted)guard()})
  let keep=!crashes&&matchMedia('(pointer:fine)').matches&&(navigator.deviceMemory?navigator.deviceMemory>=8:navigator.hardwareConcurrency>=8)
  function closeWalk(){
    clearTimeout(watchdog)
    frame?.remove()
    frame=null;ready=false;pendingIdentity=true
  }
  // Graphics lost in a view that is out of sight: drop it, and from then on hold one view at a time.
  function lost(view){
    if(view===mode)return failed('gpu-lost')
    keep=false
    if(view==='walk')closeWalk()
    else{orbitRequest?.abort();orbit?.dispose();orbit=null}
  }
  function failed(kind){
    if(mode==='map')return
    if(mode==='walk')closeWalk()
    else{orbitRequest?.abort();orbit?.dispose();orbit=null}
    const zh=locale==='zh'
    if(kind==='gpu-lost'){low=true;keep=false}
    console.warn('[Virtue]',mode,kind)
    status.hidden=false;status.classList.add('failed')
    status.querySelector('h2').textContent=mode==='walk'?'Stride':'Skyline'
    status.querySelector('button')?.remove()
    readout.textContent=kind==='gpu-lost'?(zh?'图形渲染中断。':'Graphics interrupted. '):(zh?'校园加载中断。':'Campus loading interrupted. ')
    const retry=document.createElement('button')
    retry.textContent=low?(zh?'低画质重试':'Retry in low quality'):(zh?'重新加载':'Retry')
    retry.onclick=()=>change(mode,true)
    status.querySelector('.load-copy').append(retry)
  }
  function locate(){
    marker.hidden=!pose||mode!=='map';
    if(marker.hidden)return;
    const p=scene.local([-92.457631+pose.e/91150,35.0779143+pose.n/110950]);
    const [x,y]=scene.project(p,scene.layers.has('terrain')?scene.groundAt(...p):0);
    marker.style.left=x+'px';marker.style.top=y+'px';
  }
  function updateUrl(){
    const url=new URL(location.href);
    url.searchParams.set('mode',mode);
    if(state.selected)url.searchParams.set('building',state.selected);
    else url.searchParams.delete('building');
    url.searchParams.delete('site');
    try{history.replaceState(null,'',url)}catch{}
  }
  function select(id){
    if(!external){go=id;pose=null}
    updateUrl();locate();
    if(mode==='orbit')orbit?.focus(id,pose);
    if(mode==='walk'&&!external)sync();
  }
  function sync(){
    if(!ready)return;
    const active=mode==='walk'&&!selecting;
    frame.contentWindow.postMessage({atlasKey:secret,active,go:active?go:null,person:active&&pendingIdentity?person:null,locale:pendingIdentity?locale:null},'*');
    if(active){pendingIdentity=false;go=null;frame.focus({preventScroll:true})}
  }
  window.addEventListener('message',e=>{
    if(!frame||e.source!==frame.contentWindow||e.data?.atlasKey!==secret)return;
    const data=e.data;
    if(data.type==='identity-error'){pendingIdentity=true;alert('This character could not load. Select another character.');return}
    if(data.type==='gpu-lost'){lost('walk');return}
    if(data.type==='load-error'){mode==='walk'?failed(data.type):closeWalk();return}
    if(data.type==='ready'){clearTimeout(watchdog);ready=true;sync();return}
    if(data.type==='sleep'||mode!=='walk'||!Number.isFinite(data.e)||!Number.isFinite(data.n))return;
    const xy=scene.local([-92.457631+data.e/91150,35.0779143+data.n/110950]);
    pose={...data,z:scene.groundAt(...xy)+1.65};
    if(data.id!==state.selected&&state.byID.has(data.id)){
      external=true;
      try{selectBuilding(data.id,true)}finally{external=false}
    }
    if(data.type==='map')change('map');
  });
  async function change(next,retry=false){
    if(!['map','orbit','walk'].includes(next))next='map';
    // Twice in a row is no accident: open the map and leave the choice to the visitor.
    if(mode===undefined&&crashes>1&&next!=='map')next='map'
    if(mode===next&&!retry)return;
    const ticket=++generation;
    mode=next;document.body.dataset.mode=mode;updateUrl();guard();
    for(const link of document.querySelectorAll('.campus-modes [data-campus-mode]')){
      if(link.dataset.campusMode===mode)link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    host.hidden=mode==='map';stage.hidden=mode!=='orbit';
    status.hidden=true;locate();
    if(mode!=='orbit'&&!keep){
      orbitRequest?.abort()
      orbit?.dispose();orbit=null
    }
    if(frame)frame.hidden=mode!=='walk'
    sync()
    if(mode==='map'){
      if(!ready&&!keep)closeWalk()
      scene.drawSoon();return
    }
    if(mode==='walk'){
      // Wait for any aborted decode to release its GPU context first.
      if(loading&&orbitRequest.signal.aborted)await loading.catch(()=>{})
      if(ticket!==generation||frame)return
      frame=document.createElement('iframe')
      frame.title='Campus walk';frame.allow='fullscreen; autoplay'
      const query=new URLSearchParams({atlas:secret,ground:'1',lang:locale,building:state.selected||'UCA-A253BAF3'})
      const params=new URLSearchParams(location.search)
      const quality=low?'low':params.get('quality')
      if(['low','medium','high','ultra'].includes(quality))query.set('quality',quality)
      if(params.has('qa'))query.set('qa','1')
      if(state.selected==='UCA-B3872485'&&params.get('terrace')==='1'){
        query.set('terrace','1')
        query.set('hour','12')
      }
      if(!go&&pose?.free&&pose.id===state.selected){
        const {e,n,id,yaw,pitch,third,riding,hour,season,weather}=pose
        query.set('scene',JSON.stringify({p:[e,n],house:id,yaw,pitch,third,riding,hour,season,weather}))
      }
      if(person){
        const {model,style,hair,top,tone,kit,shape}=person
        query.set('look',JSON.stringify({model,style,hair,top,tone,kit,shape}))
      }
      go=null
      frame.src=(window.CAMPUS_DATA?assets+'field.html':'virtua/v1.html')+'?'+query
      watchdog=setTimeout(()=>{if(!ready&&frame)mode==='walk'?failed('timeout'):closeWalk()},120000)
      host.append(frame)
      return
    }
    if(!keep)closeWalk()
    if(orbit){orbit.focus(state.selected,pose);return}
    const zh=locale==='zh',names=['viewer.js','orbit.js','live.js','skin.js']
    status.querySelector('button')?.remove();status.classList.remove('failed')
    status.querySelector('h2').textContent='Skyline';status.hidden=false
    if(loading&&!orbitRequest.signal.aborted)return // still on its way from an earlier visit
    const total=names.reduce((sum,name)=>sum+(sizes[name]||0),0),fetching=zh?'正在下载校园模型':'Downloading the campus model'
    let bytes=0
    detail.textContent='';progress(0,fetching)
    const received=n=>{
      bytes+=n
      if(mode!=='orbit'||signal.aborted)return
      detail.textContent=(bytes/1e6).toFixed(1)+(total?' / '+(total/1e6).toFixed(1):'')+' MB'
      if(total)progress(Math.min(70,70*bytes/total),fetching)
    }
    const steps=zh?['展开建筑与地面','贴上建筑立面','种植树木','停放车辆','绘制首帧']:['Unpacking buildings and grounds','Applying facades','Planting trees','Parking cars','Drawing the first view']
    if(loading)await loading.catch(()=>{})
    if(ticket!==generation)return
    orbitRequest=new AbortController()
    const {signal}=orbitRequest
    let started
    try{
      started=Promise.all(names.map(name=>load(name,received))).then(()=>{
        signal.throwIfAborted()
        return window.createOrbit(stage,tag,id=>selectBuilding(id),id=>state.byID.get(id)?.name,signal,
          ()=>{if(!signal.aborted)lost('orbit')},low,
          i=>{if(mode==='orbit'&&!signal.aborted){detail.textContent='';progress(70+6*i,steps[i])}})
      })
      loading=started
      const result=await started
      if(signal.aborted){result.dispose();return}
      orbit=result
      // Unpacked and on the graphics card: let go of the download. A rebuild takes it from the browser cache.
      if(!window.CAMPUS_DATA)for(const name of names.slice(1))scripts.delete(name)
      if(mode==='orbit'){orbit.focus(state.selected,pose);status.hidden=true}
    }catch(error){
      if(mode==='orbit'&&!signal.aborted){
        console.error(error);failed(/webgl|context/i.test(String(error))?'gpu-lost':'load-error')
      }
    }finally{if(loading===started)loading=null}
  }
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[data-campus-mode]');
    if(!link||link.dataset.campusMode==='studio')return;
    event.preventDefault();
    if(link.closest('#details')&&state.selected)select(state.selected);
    change(link.dataset.campusMode);
  },true);
  stage.querySelector('[data-home]').onclick=()=>{clearSelection();orbit?.focus(null)};
  stage.querySelector('[data-north]').onclick=()=>orbit?.north();
  for(const b of stage.querySelectorAll('[data-zoom]'))b.onclick=()=>orbit?.zoom(+b.dataset.zoom);
  return {change,select,locate,welcome};
};
