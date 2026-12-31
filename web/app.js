(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  let campusRuntime;
  const studioPage=window.CAMPUS_DATA?'UCA-Studio-Map.html':'studio/';
  $('studio-open').href=studioPage;
  let atlasSite=null;
  function modeLink(mode,id) {
    const url=new URL(mode==='studio'?studioPage:location.pathname,location.href);
    if(mode!=='studio')url.searchParams.set('mode',mode);
    if(id)url.searchParams.set('building',id);
    else if(atlasSite && mode!=='studio')url.searchParams.set('site',atlasSite.site);
    return url;
  }
  function linkModes(id) {
    for(const link of document.querySelectorAll('a[data-campus-mode]'))link.href=modeLink(link.dataset.campusMode,id);
  }
  const photoModels = {'UCA-8BDB67D2':'burdick','UCA-764BF050':'torreyson'};
  function openPhotoModel(slug) {
    const frame=$('photo-frame');
    if(window.CAMPUS_REALITY_HTML) {
      frame.srcdoc=window.CAMPUS_REALITY_HTML.replace('<head>', '<head><script>window.REALITY_START='+JSON.stringify(slug)+';<'+ '/script>');
    } else {
      frame.src='reality/?building='+encodeURIComponent(slug);
    }
    $('photo-dialog').showModal();
  }
  $('photo-open').onclick=()=>openPhotoModel(photoModels[state.selected] || 'burdick');
  $('photo-close').onclick=()=>$('photo-dialog').close();
  $('photo-dialog').addEventListener('close',()=>{
    const frame=$('photo-frame');
    frame.src='about:blank';
    frame.removeAttribute('srcdoc');
  });
  const cats = {
    Academic:'#a893b7', Residential:'#d69d7a', Athletics:'#92b39b',
    'Student services':'#c8ac70', 'Arts & culture':'#a4a6cb', Administration:'#8faebd',
    Operations:'#aaa18f', Other:'#c7ba9f', Unknown:'#b7b7b3'
  };
  const colors=['#e0d7e7','#c3adcf','#a287b3','#75518b'];
  const missing='#b8b8b4';
  const guideColors={public:'#9170ac',housing:'#ed885e',support:'#aecddc',unknown:'#d6d2cf'};
  const bands={
    height:{title:'Estimated height',keys:[10,20,30],labels:['Under 10 m','10–<20 m','20–<30 m','30 m and up']},
    area:{title:'Footprint area',keys:[500,2000,5000],labels:['Under 500 m²','500–<2k m²','2k–<5k m²','5k m² and up']},
    rank:{title:'Footprint rank',keys:[11,26,51],labels:['1–10','11–25','26–50','51 and above']}
  };
  const state={records:[],byID:new Map(),theme:'materials',selected:null,missing:[],terrain:null,useNames:[]};
  const num=v=>typeof v==='number' && Number.isFinite(v) ? v : null;
  const formatNumber=n=>n.toLocaleString('en-US',{maximumFractionDigits:0});
  const normalized=s=>String(s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  function element(tag,text,cls) {const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;}
  function icon(name) {const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');const use=document.createElementNS(svg.namespaceURI,'use');use.setAttribute('href','#i-'+name);svg.append(use);return svg;}
  function dot(color) {const d=element('i',null,'dot');d.style.background=color;d.setAttribute('aria-hidden','true');return d;}
  function dataLink(text,href) {const a=element('a',text);a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a;}
  function themeColor(r) {
    if(scene.basemap==='guide' && state.theme==='materials'){
      if(r.use==='Residential')return guideColors.housing;
      if(['Administration','Operations','Other'].includes(r.use))return guideColors.support;
      return r.use==='Unknown'?guideColors.unknown:guideColors.public;
    }
    if(state.theme==='use' || state.theme==='materials') return cats[r.use] || cats.Other;
    const value=state.theme==='height' ? r.height_m : state.theme==='area' ? r.footprint_area_m2 : r.rank;
    if(value===null) return missing;
    const idx=bands[state.theme].keys.filter(c=>value>=c).length;
    return colors[state.theme==='rank' ? 3-idx : idx];
  }
  let navWheel, navNorth=0;  // bottom-right wheel; created once the scene exists
  const scene = new CampusScene($('scene'),{
    color:themeColor,
    select:id=>selectBuilding(id,false),
    hover(id,x,y) {
      const tip=$('hover-label');tip.hidden=!id;
      if(id){tip.textContent=(state.byID.get(id)?.name || id)+(campusSigns.typed(id)?' · '+campusSigns.signs[campusSigns.sign({id})].en:'');tip.style.left=Math.max(3,Math.min(x+12,scene.w-tip.offsetWidth-6))+'px';tip.style.top=Math.max(3,Math.min(y+14,scene.h-tip.offsetHeight-5))+'px';}
    },
    camera(cam,length,pixels) {
      campusRuntime?.locate();
      const north=Math.atan2(Math.sin(cam.angle),Math.cos(cam.angle)*Math.cos(cam.tilt));
      $('north-arrow').style.transform='rotate('+(north*180/Math.PI)+'deg)';
      navNorth=north;navWheel?.north(north);
      $('scale-label').textContent=length>=1000 ? length/1000+' km' : length+' m';
      $('scale-line').style.width=pixels+'px';
      $('view-plan').setAttribute('aria-pressed',String(cam.tilt===0));
      $('view-3d').setAttribute('aria-pressed',String(cam.tilt!==0));
      // Past ~3x the opening zoom the campus no longer fits; offer the way back.
      $('zoom-reset').hidden=cam.zoom<3;
    }
  });
  let walkLines, walkSample, walkLeg;
  const walk = campusWalk($('walk-open'),'',{
    show(route,profiles){
      walkLines=profiles.map(rows=>rows.map(r=>[...scene.local([r[1],r[2]]),r[3]-scene.baseZ]));
    },
    fit(){
      const points=walkLines.flat(), xs=points.map(p=>p[0]), ys=points.map(p=>p[1]);
      scene.animation++;
      Object.assign(scene.camera,{angle:0,tilt:.15,x:(Math.min(...xs)+Math.max(...xs))/2,y:(Math.min(...ys)+Math.max(...ys))/2,
        zoom:Math.min(14,scene.w/((Math.max(...xs)-Math.min(...xs)+120)*scene.baseScale()),
          scene.h/((Math.max(...ys)-Math.min(...ys)+75)*scene.baseScale()))});
      scene.drawSoon();
    },
    stop(s,fly){selectBuilding(s.id,fly);},
    sample(row,leg){walkSample=[...scene.local(row.slice(1,3)),row[3]-scene.baseZ];walkLeg=leg;scene.drawSoon();},
    hide(){walkLines=null;scene.drawSoon();}
  });
  scene.callbacks.drawWalk=()=>{
    if(!walkLines)return;
    const project=p=>scene.project(p,scene.layers.has('terrain')?p[2]:0);
    const g=scene.ctx;
    g.save();
    walkLines.forEach((line,i)=>{
      const path=new Path2D();
      line.forEach((p,j)=>{const xy=project(p);if(j)path.lineTo(...xy);else path.moveTo(...xy);});
      g.strokeStyle='#fff7e8';g.lineWidth=i===walkLeg?7:5;g.stroke(path);
      g.strokeStyle=i===0?'#006b61':'#754b80';g.lineWidth=i===walkLeg?4.5:3;g.stroke(path);
    });
    const [x,y]=project(walkSample);g.beginPath();g.arc(x,y,5.5,0,2*Math.PI);
    g.fillStyle='#ffcf64';g.fill();g.strokeStyle='#473342';g.lineWidth=2;g.stroke();g.restore();
  };
  async function readAtlasJSON(name) {
    for(let attempt=0;;attempt++){
      const controller=new AbortController();
      const timer=setTimeout(()=>controller.abort(),12000);
      try{
        const response=await fetch(name,{signal:controller.signal,cache:attempt?'reload':'default'});
        if(!response.ok)throw Error(response.statusText);
        return await response.json();
      }catch(error){
        if(attempt>=2)throw error;
      }finally{clearTimeout(timer)}
      await new Promise(resolve=>setTimeout(resolve,400*(attempt+1)));
    }
  }
  async function loadData(name,required=false) {
    try {
      if(window.CAMPUS_DATA) {
        if(window.CAMPUS_DATA[name]==null) throw Error('Missing embedded data');
        return window.CAMPUS_DATA[name];
      }
      return await readAtlasJSON('data/'+name);
    } catch(error) {
      if(required) throw Error('The building layer could not be opened. Start the local atlas server or use the standalone edition.');
      state.missing.push(name);return null;
    }
  }
  function prepRecord(f) {
    const p=f.properties || {},id=p.uca_bldg_id;
    const name=p.name?.trim() || 'Unnamed building';
    const aliases=Array.isArray(p.aliases)? p.aliases : p.aliases ? [p.aliases] : [];
    const supplied=String(p.use || '').trim(), use=Object.keys(cats).find(c=>c.toLowerCase()===supplied.toLowerCase()) || supplied || 'Unknown';
    const area=num(p.footprint_area_m2);
    return {...p,id,name,use,aliases,geometry:f.geometry,
      height_m:num(p.height_m),ground_m:num(p.ground_m),
      footprint_area_m2:area,rank:num(p.footprint_rank),named:!!p.name && !['Address only','Unidentified'].includes(p.name_quality) && !/^(\d+\s|unnamed\b|unknown\b|unidentified\b)/i.test(name),
      searchText:normalized([name,id,...aliases].join(' '))};
  }
  function renderLegend() {
    const guide=scene.basemap==='guide' && state.theme==='materials';
    const title=guide?'Illustrated campus':state.theme==='materials'?'Campus materials':state.theme==='use'?'Building use':bands[state.theme].title;
    $('legend-title').textContent=title;$('legend-items').replaceChildren();
    let items;
    if(guide)items=[['Academic, student life & athletics',guideColors.public],['Housing',guideColors.housing],['Administration & other',guideColors.support],['Unclassified',guideColors.unknown],['Playing fields','#79b96e'],['Campus landmark','#f6c349']];
    else if(state.theme==='materials') items=[['Architectural roofs','#c5c4bc'],['Façade materials','#996f58'],['Tree crowns','#7a955d']];
    else if(state.theme==='use') items=state.useNames.map(c=>[c,cats[c] || cats.Other]);
    else {
      items=bands[state.theme].labels.map((label,i)=>[label,colors[state.theme==='rank'?3-i:i]]);
      const key={height:'height_m',area:'footprint_area_m2',rank:'rank'}[state.theme];
      if(state.records.some(r=>r[key]===null)) items.push(['Unavailable',missing]);
    }
    if(scene.visible && scene.visible.size<state.records.length)items.push(['Outside current filter','#c8c3bd']);
    for(const [label,color] of items) {const entry=element('span',null,'legend-item');entry.append(dot(color),label);$('legend-items').append(entry);}
    if(scene.layers.has('signs') && state.records.length)$('legend-items').append(campusSigns.signKey(state.records.map(r=>r.id)));
  }
  function clearSelection() {
    linkModes(null);
    state.selected=null;campusRuntime?.select(null);scene.selected=null;$('directory').hidden=false;$('details').hidden=true;scene.drawSoon();
  }
  const directoryRows=new Map();
  const directoryImages=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      const img=entry.target,record=state.byID.get(img.closest('.result').dataset.id);
      const photo=record.images.find(p=>p.type==='ground') || record.images[0];
      img.src=BuildingPhotos.asset(photo,'');
      directoryImages.unobserve(img);
    }
  },{root:$('results'),rootMargin:'140px 0px'});
  function directoryRow(r){
    if(directoryRows.has(r.id))return directoryRows.get(r.id);
    const btn=element('button',null,'result');btn.type='button';btn.dataset.id=r.id;
    const label=element('small');label.append(dot(cats[r.use] || cats.Other),r.use+(r.named?'':' · '+r.id));
    const text=element('span');text.append(element('span',r.name,'name'),label);
    const thumb=element(r.images?.length?'img':'span',null,'thumb');
    btn.append(thumb,text,icon('arrow'));
    if(r.images?.length){thumb.alt='';thumb.decoding='async';directoryImages.observe(thumb);}
    directoryRows.set(r.id,btn);
    return btn;
  }
  function filterRecords() {
    clearSelection();
    const query=normalized($('search').value), tokens=query.split(' '), category=$('use-filter').value;
    const min=$('min-height').value===''?null:Math.max(0,Number($('min-height').value));
    document.querySelector('.sidebar').classList.toggle('is-filtered',Boolean(query || category || min!==null));
    const rows=state.records.filter(r=>(!category || r.use===category) && (!query || tokens.every(token=>r.searchText.includes(token)))
      && (min===null || (r.height_m!==null && r.height_m>=min)));
    scene.visible=new Set(rows.map(r=>r.id));scene.drawSoon();renderLegend();$('export-features').disabled=state.exporting || !rows.length;
    $('result-count').textContent=rows.length===state.records.length ? String(rows.length) : rows.length+' / '+state.records.length;
    const dest=$('results');
    if(!rows.length) {
      const empty=element('p','No buildings match these filters.','empty'),reset=element('button','Clear filters');
      reset.onclick=()=>{$('search').value='';$('min-height').value='';$('use-filter').value='';filterRecords();$('search').focus();};
      empty.append(reset);dest.replaceChildren(empty);return;
    }
    dest.replaceChildren(...rows.map(directoryRow));dest.scrollTop=0;
  }
  function selectBuilding(id,fly=true) {
    const r=state.byID.get(id);if(!r)return;
    atlasSite=null;
    linkModes(id);
    state.selected=id;campusRuntime?.select(id);scene.selected=id;scene.hovered=null;$('hover-label').hidden=true;scene.drawSoon();if(fly)scene.fly(id);
    const details=$('details');details.hidden=false;$('directory').hidden=true;details.replaceChildren();
    const back=element('button',null,'backlink');back.append(icon('back'),'Building directory');
    back.addEventListener('click',()=>{clearSelection();const entry=Array.from($('results').children).find(n=>n.dataset.id===id);entry?.focus({preventScroll:true});});
    const heading=element('h2',r.name,'detail-title');heading.tabIndex=-1;
    const use=element('p',null,'use-line');use.append(dot(cats[r.use] || cats.Other),r.use);
    const grid=element('div',null,'detail-grid');
    for(const [value,label] of [[r.height_m===null?'Unknown':r.height_m.toFixed(1)+' m','Estimated height'],[r.footprint_area_m2===null?'Unknown':formatNumber(r.footprint_area_m2)+' m²','Footprint area']]) {
      const box=element('div');box.append(element('strong',value),element('span',label));grid.append(box);
    }
    const dl=element('dl'),points=[];
    function add(label,value){if(value==null || value==='')return;points.push([label,Array.isArray(value)?value.join(', '):String(value)]);}
    add('Campus ID',r.id);add('Aliases',r.aliases.join(', '));add('Address',r.address);
    add('Function',r.function);
    const methods={'pilot':'Locally calibrated LiDAR roof tiers','lidar-surface':'Spatially varying LiDAR roof surface','lidar-height':'Footprint with representative LiDAR roof height','template':'Footprint with illustrative height'};
    add('3D geometry',r.display_roof_geometry||'Generalized architectural roof');
    add('Roof finish',r.roof_material);add('Survey reference',methods[r.roof_geometry]);
    add('Façade appearance',r.facade_material==='East entrance photograph and template walls' ?
      '2016 photograph on the east entrance bay · other walls use templates' :
      id==='UCA-ABCA284A'?'North entrance modeled from a 2016 photograph in Reality View. Other walls use campus templates.':
      id==='UCA-764BF050'?'Repeated photographed library bay · Ronny Willhite, CC BY-SA 4.0':r.facade_style+' · rule-based template');
    add('Footprint rank',r.rank===null ? null : '#'+r.rank+' in the study area');
    add('Orbit / Walk exterior',r.orbit_walk_walls);
    if(r.orbit_walk_photo){
      const ref=r.orbit_walk_photo;add('Exterior photograph',[ref.credit,ref.date,ref.license]);
      add('Photograph source',ref.source_url);
    }
    add('Height source',r.height_m===null ? 'Unavailable' : r.height_source==='lidar' ? 'Airborne LiDAR estimate' : r.height_source || 'Unspecified');add('Height quality',r.height_quality);
    add('LiDAR survey',r.height_period?.replace('/',' – '));
    add('Ground elevation',r.ground_m===null ? null : r.ground_m.toFixed(1)+' m'+(state.terrain?.datum?' · '+state.terrain.datum:''));
    add('Name status',r.name_quality);add('Name reference',r.name_source);add('Use source',r.use_source);add('Geometry source',r.source);
    add('Source ID',r.source_ids?.length>1 ? r.source_ids : r.source_id);
    for(const [label,value] of points) {
      const dd=element('dd');
      if(/^https?:\/\//i.test(value)) dd.append(dataLink('View source ↗',value));else dd.textContent=value;
      dl.append(element('dt',label),dd);
    }
    details.append(back,heading,use,grid);
    const visits=element('div',null,'building-views');
    for(const [mode,label] of [['orbit','Skyline · Orbit'],['walk',id==='UCA-ABCA284A'?'Walk to north entrance':'Stride · Walk here']]){
      const link=element('a',label);link.dataset.campusMode=mode;link.href=modeLink(mode,id);visits.append(link);
    }
    details.append(visits);
    const gallery=element('figure');BuildingPhotos.render(gallery,r,'');details.append(gallery);
    if(photoModels[id]) {
      const photo=element('button','Explore photographed roof →','roof-action');
      photo.onclick=()=>openPhotoModel(photoModels[id]);
      details.append(photo);
    }
    state.profileData ||= loadData('profiles.json');
    state.profileData.then(profiles=>{
      if(!profiles?.[id] || state.selected!==id || !heading.isConnected)return;
      const profile=element('details',null,'lidar-profile');
      const title=element('summary','View LiDAR point profile');
      const chart=element('img');
      chart.src=profiles[id];
      chart.alt='Point elevations above local ground across '+r.name+'. '+(r.height_m===null?'Height estimate withheld.':'Representative roof estimate '+r.height_m+' metres.');
      profile.append(title,chart,element('p','Axes show easting from the building center and elevation above local ground, both in metres. Blue points lie inside the footprint. Green points mark nearby ground. A red line shows the accepted roof estimate.'));
      details.insertBefore(profile,dl);
    });
    details.append(dl);
    if(r.height_m===null) details.append(element('p','A single representative height is unavailable. Height queries exclude this feature.','detail-note'));
    if(r.height_note || r.quality_note || r.reason) details.append(element('p',r.height_note || r.quality_note || r.reason,'detail-note'));
    const actions=element('div',null,'detail-actions'),focus=element('button','Center on building');focus.addEventListener('click',()=>scene.fly(id));actions.append(focus);details.append(actions);
    const save=element('button','Export feature with photos');save.onclick=()=>{
      const feature=state.gisLayer.features.find(f=>f.properties.uca_bldg_id===id);
      if(feature)exportFeatures([feature],save);
    };actions.append(save);
    if(walkBuildingIds.has(id)){
      const site=element('button','View site photograph and walk','globe-link');
      site.onclick=()=>walk.open(id);details.insertBefore(site,grid);
    }
    details.scrollTop=0;heading.focus({preventScroll:true});
  }
  function initLayers(context) {
    const kinds=new Set((context?.features||[]).map(f=>f.properties.kind));
    for(const [key,label] of [['signs','Building type icons'],['trees','LiDAR-derived tree crowns'],['facades','Façade materials'],['labels','Building & street labels'],['boundary','Study boundary'],['terrain','Terrain relief'],['road','Roads'],['path','Walkways'],['parking','Parking'],['green','Green space & fields'],['water','Water']]) {
      const row=element('label',null,'check-row'),box=document.createElement('input');box.type='checkbox';box.value=key;
      box.disabled=key==='terrain' ? !scene.terrain : key==='boundary' ? !scene.aoi.length : ['signs','labels','trees','facades'].includes(key)?false:!kinds.has(key);
      box.checked=!box.disabled;if(box.disabled)scene.layers.delete(key);
      box.addEventListener('change',()=>{if(box.checked)scene.layers.add(key);else scene.layers.delete(key);if(key==='signs')renderLegend();scene.drawSoon();});
      row.append(box,label);$('layer-options').append(row);
    }
  }
  let aerialLoading;
  function useBasemap(value) {
    value=value==='guide'?'guide':value==='aerial'||value==='hybrid'?'aerial':'map';
    scene.basemap=value;$('basemap').value=value;
    const notice=$('basemap-notice');
    notice.textContent='';
    if(value==='aerial' && !aerialLoading){
      if(!scene.aerial)notice.textContent='Loading campus aerial…';
      aerialLoading=scene.detailAerial.load().then(()=>{
        $('scene').dataset.aerials='ready';notice.textContent='';
      }).catch(()=>{
        $('scene').dataset.aerials='unavailable';
        if(scene.basemap==='aerial'){
          useBasemap('map');
          notice.textContent='Campus aerial unavailable. Select Aerial to retry.';
        }
      }).finally(()=>{aerialLoading=null;});
    }
    $('aerial-credit').hidden=value!=='aerial';
    const materials=$('theme').querySelector('[value="materials"]');
    if(materials)materials.textContent=value==='guide'?'Guide colors':'Architectural materials';
    for(const box of $('layer-options').querySelectorAll('input[value="trees"], input[value="facades"]')){
      box.disabled=value==='guide';
      box.checked=!box.disabled && scene.layers.has(box.value);
    }
    renderLegend();
    scene.drawSoon();
  }
  function rememberMap(link) {
    if(!state.records.length)return;
    const snapshot=JSON.stringify({selected:state.selected,search:$('search').value.slice(0,180),
      use:$('use-filter').value,min:$('min-height').value,theme:state.theme,basemap:scene.basemap,
      layers:[...scene.layers],camera:{...scene.camera},scroll:$('results').scrollTop});
    const target=modeLink(link.dataset.campusMode,state.selected);
    target.searchParams.set('returnMap',snapshot);
    link.href=target.href;
    const here=new URL(location.href);
    if(state.selected)here.searchParams.set('building',state.selected);else here.searchParams.delete('building');
    here.searchParams.set('returnMap',snapshot);
    try{history.replaceState(history.state,'',here);}catch{/* Some file viewers restrict history changes. */}
  }
  for(const type of ['pointerdown','click','contextmenu'])document.addEventListener(type,event=>{
    const link=event.target.closest('a[data-campus-mode]');if(link?.dataset.campusMode==='studio')rememberMap(link);
  },true);
  function restoreMap(params) {
    const saved=params.get('returnMap');
    if(!saved||saved.length>2500)return;
    let data;try{data=JSON.parse(saved);}catch{return;}
    if(!data||typeof data!=='object')return;
    $('search').value=typeof data.search==='string'?data.search.slice(0,180):'';
    if(state.useNames.includes(data.use))$('use-filter').value=data.use;
    if(data.min!==''&&Number.isFinite(Number(data.min))&&Number(data.min)>=0){
      $('min-height').value=String(data.min);$('height-filters').hidden=false;$('more-filters').setAttribute('aria-expanded','true');
    }
    if([...$('theme').options].some(o=>o.value===data.theme)){state.theme=data.theme;$('theme').value=data.theme;scene.materialView=data.theme==='materials';}
    if(Array.isArray(data.layers))for(const box of $('layer-options').querySelectorAll('input')){
      box.checked=!box.disabled&&data.layers.includes(box.value);
      if(box.checked)scene.layers.add(box.value);else scene.layers.delete(box.value);
    }
    const cam=data.camera;
    if(cam&&['x','y','angle','tilt','zoom'].every(key=>Number.isFinite(cam[key]))
      &&Math.abs(cam.x)<1e5&&Math.abs(cam.y)<1e5&&cam.zoom>=.35&&cam.zoom<=25&&cam.tilt>=0&&cam.tilt<=1.12){
      for(const key of ['x','y','angle','tilt','zoom'])scene.camera[key]=cam[key];
      scene.drawSoon();
    }
    return data;
  }
  async function initialize() {
    try{
      const [buildings,aoi,context,terrain]=await Promise.all([
        loadData('campus-model.geojson',true),loadData('aoi.geojson'),loadData('context.geojson'),loadData('terrain.json')
      ]);
      const gradePath='immersive/grounds/grade.json';
      const grade=window.CAMPUS_ASSETS?.[gradePath] || await readAtlasJSON(gradePath);
      state.gisLayer=buildings;
      state.terrain=terrain;
      const qualityOrder={'Campus reference':0,'Source label':1,'Address only':2,'Unidentified':3};
      state.records=(buildings.features || []).filter(f=>f.properties?.uca_bldg_id && ['Polygon','MultiPolygon'].includes(f.geometry?.type))
        .map(f=>prepRecord(f)).sort((a,b)=>Number(b.named)-Number(a.named) || (qualityOrder[a.name_quality] ?? 4)-(qualityOrder[b.name_quality] ?? 4) || a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
      if(!state.records.length)throw Error('The building layer contains no modelled footprints.');
      state.byID=new Map(state.records.map(r=>[r.id,r]));state.useNames=[...new Set(state.records.map(r=>r.use))].sort();
      for(const use of state.useNames) $('use-filter').add(new Option(use,use));
      scene.load(state.records,aoi,context,grade);
      $('theme').add(new Option('Architectural materials','materials',true,true),0);
      initLayers(context);
      CampusWalkSetup.attach({button:$('walk-map-open'),records:state.records,
        initial:[-92.4568682,35.0794625],activeBuilding:()=>state.selected});
      const params=new URLSearchParams(location.search);
      if(params.get('view')==='streets' || params.get('view')==='guide' || params.get('basemap')==='guide'){
        $('basemap').value='map';
        scene.rotate(-scene.camera.angle);
        scene.setTilt(0);
      }
      const previous=restoreMap(params);
      useBasemap(previous?.basemap ?? params.get('basemap') ?? params.get('view'));
      filterRecords();$('search').disabled=false;$('map-status').hidden=true;$('walk-open').disabled=false;
      const count=state.records.filter(r=>r.height_m!==null).length;
      const coverage=state.records.length+' buildings · '+count+' with estimated heights';
      $('coverage').textContent=coverage;
      atlasSite=CampusWalkExplore.landmarks.find(site=>site.site===params.get('site'))||null;
      const start=params.get('building')||previous?.selected;
      if(atlasSite){
        const [x,y]=scene.local(atlasSite.center);
        Object.assign(scene.camera,{x,y,zoom:4.2});linkModes(null);scene.drawSoon();
      }else if(state.byID.has(start))selectBuilding(start,start!==previous?.selected);
      campusRuntime=window.mountCampus({state,scene,selectBuilding,clearSelection});
      campusRuntime.change(params.get('mode')||'map');
      if(!params.has('mode')&&!params.has('building')&&!params.has('site')&&!params.has('returnMap')&&!params.has('view')&&!params.has('welcome'))campusRuntime.welcome(true);
      if(previous)requestAnimationFrame(()=>{$('results').scrollTop=previous.scroll||0;});
      // Make the building directory usable before preparing its roof materials.
      requestAnimationFrame(()=>requestAnimationFrame(async ()=>{
        try {
          const appearance=await CampusAppearance.load();
          appearance.attach(scene);scene.appearance=appearance;
          scene.materialView=state.theme==='materials';scene.drawSoon();
          $('coverage').textContent=coverage+' · '+appearance.trees.length.toLocaleString()+' tree crowns';
          $('scene').dataset.materials='ready';
        } catch(error) {
          state.missing.push('building materials');$('coverage').textContent=coverage+' · building materials unavailable';
          $('scene').dataset.materials='unavailable';
        }
      }));
    }catch(err){$('map-status').textContent=err.message;$('results').replaceChildren(element('p',err.message,'empty'));}
  }
  function showDialog(type) {
    const body=$('dialog-body');body.replaceChildren();
    if(type==='about') {
      $('dialog-title').textContent='Data notes';
      const valid=state.records.filter(r=>r.height_m!==null).length;
      const credit=element('p','Campus walk photograph · ');
      credit.append(dataLink('Old Main by Ronny Willhite, 2016','https://commons.wikimedia.org/wiki/File:OldMain.jpg'),
        ' · ',dataLink('CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'),' · displayed as a cropped detail.');
      body.append(credit);
      body.append(element('p','The directory covers the UCA main campus study area in Conway. Each campus ID links a mapped building to its source footprint and campus references. Footprint area measures horizontal plan area.'));
      body.append(element('p','Aerial uses 2023 Arkansas Digital Ortho Program nine-inch imagery, exported at approximately 20 cm per pixel across all 175 mapped buildings. Zoom in to see the full campus survey in both the web and offline Atlas. Beyond the survey boundary, the campus map supplies the ground context.'));
      body.append(element('p','The campus model includes Bear Village. Flat, stepped and hipped display roofs follow the mapped footprints. The photo gallery and two roof studies retain aerial and survey references. Most building walls use templates. Old Main’s east entrance and Torreyson Library’s repeating window bay use 2016 photographs by Ronny Willhite.'));
      body.append(element('p',valid+' of '+state.records.length+' buildings have an estimated representative height. Height filters exclude unknown values. Tree locations, heights and crown sizes are inferred from airborne LiDAR. Roads and green spaces follow mapped OpenStreetMap features.'));
      body.append(dataLink('Torreyson Library photograph · Ronny Willhite','https://commons.wikimedia.org/wiki/File:TorrLib.jpg'),document.createTextNode(' · '),dataLink('Cropped and resampled under CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'));
      if(state.terrain?.period)body.append(element('p','Height estimates use roof returns and surrounding ground from the '+state.terrain.period.replace('/',' to ')+' airborne survey. The quality field flags uncertainty from coverage, roof geometry and nearby terrain.'));
      body.append(element('p',state.terrain ? 'The scene samples a local elevation grid in metres. The plan view looks vertically down on the same footprints.' : 'The current scene uses a level ground surface.'));
      body.append(element('p','Footprint rank joins an external table by campus ID. Rank 1 marks the largest mapped footprint. Buildings outside a query appear as muted outlines.'));
      const sources=element('ul');
      for(const [label,url] of [['City of Conway GIS building footprints','https://data.conwayarkansas.gov/arcgis/rest/services/webmaps/Basic/MapServer/2'],['UCA campus maps and building names','https://uca.edu/maps/'],['USGS 3D Elevation Program','https://www.usgs.gov/3d-elevation-program'],['Arkansas Digital Ortho Program 2023','https://www.arcgis.com/home/item.html?id=d6f9216a30814a9f8075a96a9c11d9ff'],['UCA Geography LiDAR project and point-cloud viewer','https://gisynw.github.io/UCA-Lidar-Project/'],['© OpenStreetMap contributors · ODbL','https://www.openstreetmap.org/copyright']]) {
        const li=element('li');li.append(dataLink(label,url));sources.append(li);
      }
      body.append(sources);
      if(state.missing.length)body.append(element('p','Unavailable local files · '+state.missing.join(', ')));
    }else{
      $('dialog-title').textContent='Map controls';
      body.append(element('p','Drag to pan. Shift-drag or right-drag to rotate and tilt. Scroll or pinch to zoom. Use the compass to face north and Fit campus to restore the opening view.'));
      body.append(element('p','Focus the map and use the arrow keys to pan, Q or E to rotate, T to change tilt, + or − to zoom, and Home to fit campus. Press / to search or Enter on a directory item to select and fly to it.'));
    }
    $('info-dialog').showModal();
  }
  function togglePanel(button,panel) {const open=$(panel).hidden;$(panel).hidden=!open;$(button).setAttribute('aria-expanded',String(open));}
  $('search').addEventListener('input',filterRecords);$('use-filter').addEventListener('change',filterRecords);$('min-height').addEventListener('input',filterRecords);
  async function exportFeatures(selected,button){
    if(state.exporting)return;
    const previousText=button.textContent;
    if($('map-status').dataset.exportError){$('map-status').hidden=true;delete $('map-status').dataset.exportError;}
    state.exporting=true;button.disabled=true;$('export-features').disabled=true;button.textContent='Preparing…';
    try {
      const features=[];
      for(let i=0;i<selected.length;i+=4){
        const batch=await Promise.all(selected.slice(i,i+4).map(async f=>{
          const images=await Promise.all((f.properties.images || []).map(BuildingPhotos.portable));
          return {...f,properties:{...f.properties,images}};
        }));
        features.push(...batch);
      }
      const blob=new Blob([JSON.stringify({...state.gisLayer,features})],{type:'application/geo+json'});
      const url=URL.createObjectURL(blob),a=document.createElement('a');
      a.href=url;a.download='UCA-campus-'+features.length+'-features.geojson';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
    } catch {
      $('map-status').textContent='Export could not load a building photo. Please retry.';$('map-status').dataset.exportError='true';$('map-status').hidden=false;
    } finally {
      state.exporting=false;button.disabled=false;button.textContent=previousText;$('export-features').disabled=!scene.visible.size;
    }
  }
  $('export-features').onclick=()=>exportFeatures(state.gisLayer.features.filter(f=>scene.visible.has(f.properties.uca_bldg_id)),$('export-features'));
  $('search').addEventListener('keydown',e=>{if(e.key==='Enter'){const first=$('results').querySelector('button');if(first)selectBuilding(first.dataset.id);}});
  $('results').addEventListener('click',e=>{const btn=e.target.closest('button[data-id]');if(btn)selectBuilding(btn.dataset.id);});
  $('more-filters').onclick=()=>togglePanel('more-filters','height-filters');
  $('layers-open').onclick=()=>togglePanel('layers-open','map-layers');$('legend-toggle').onclick=()=>togglePanel('legend-toggle','legend-items');
  document.addEventListener('pointerdown',e=>{if(!$('map-layers').hidden && !e.target.closest('.layers-wrap'))togglePanel('layers-open','map-layers');});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && !$('map-layers').hidden) {togglePanel('layers-open','map-layers');$('layers-open').focus();}
    if(e.key==='/' && !document.querySelector('dialog[open]') && !['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName)) {e.preventDefault();$('search').focus();}
  });
  $('theme').onchange=()=>{state.theme=$('theme').value;scene.materialView=state.theme==='materials';renderLegend();scene.drawSoon();};
  // Switching basemaps only redraws content; the camera stays where the user put it.
  $('basemap').onchange=()=>useBasemap($('basemap').value);
  $('zoom-in').onclick=()=>scene.zoom(1.32);$('zoom-out').onclick=()=>scene.zoom(1/1.32);
  $('north').onclick=()=>scene.rotate(-scene.camera.angle);$('orbit').onclick=()=>scene.rotate(Math.PI/8);
  $('tilt').onclick=()=>scene.stepTilt();$('home').onclick=$('zoom-reset').onclick=()=>scene.home();
  // Wheel: arrows pan while held (~520 px/s), ring drag rotates, centre faces north.
  navWheel=createNavWheel($('nav-wheel'),{
    step(dir,dt){const v=520*dt;({up:()=>scene.pan(0,v),down:()=>scene.pan(0,-v),left:()=>scene.pan(v,0),right:()=>scene.pan(-v,0)})[dir]();},
    rotate:r=>scene.rotate(r),center:()=>scene.rotate(-scene.camera.angle),
    keys:{ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}
  });
  navWheel.north(navNorth);
  $('view-plan').onclick=()=>scene.setTilt(0);$('view-3d').onclick=()=>scene.setTilt(.72);
  $('about-open').onclick=()=>showDialog('about');$('help-open').onclick=()=>showDialog('help');
  $('dialog-close').onclick=()=>$('info-dialog').close();
  $('info-dialog').addEventListener('click',e=>{if(e.target===$('info-dialog')){const b=e.target.getBoundingClientRect();if(e.clientX<b.left || e.clientX>b.right || e.clientY<b.top || e.clientY>b.bottom)e.target.close();}});
  initialize();
})();
