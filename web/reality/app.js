(() => {
  const byId = id => document.getElementById(id);
  const canvas = byId('model');
  const embedded = window.REALITY_DATA;
  const ids = {burdick:'UCA-8BDB67D2', torreyson:'UCA-764BF050'};
  const siteButtons = document.querySelectorAll('[data-site]');
  const modelControls = document.querySelectorAll('.tools button, .display-mode button');
  const defaultSample = 'Click the roof or a wall to inspect a surface.';
  const modelCache = new Map();
  let generation = 0;
  let activeSite = '';
  let manifest;

  function jsonFile(name) {
    if (embedded) {
      if (!embedded[name]) throw Error('The offline package is missing ' + name);
      return Promise.resolve(embedded[name]);
    }
    return fetch('data/' + name).then(response => {
      if (!response.ok) throw Error('Could not load ' + name);
      return response.json();
    });
  }
  function imagePath(name) {
    if (!embedded) return 'data/' + name;
    if (!embedded[name]) throw Error('The offline package is missing ' + name);
    return embedded[name];
  }
  async function getModel(slug) {
    if (modelCache.has(slug)) return modelCache.get(slug);
    if (!manifest) manifest = await jsonFile('imagery.json');
    const crop = manifest[slug];
    const image = new Image();
    image.src = imagePath(crop.href);
    const [mesh] = await Promise.all([jsonFile(slug+'-mesh.json'), image.decode()]);
    const model = {mesh,crop,image};
    modelCache.set(slug,model);
    return model;
  }
  function updateView({yaw,elevation,scale,marker}) {
    // North projected into the same oblique camera basis as the roof.
    const angle = Math.atan2(Math.sin(yaw), Math.cos(yaw)*Math.sin(elevation));
    byId('north').style.transform = 'rotate('+angle+'rad)';
    const length = [1,2,5,10,20,50,100].reduce((best,n) =>
      Math.abs(n*scale-58)<Math.abs(best*scale-58) ? n : best);
    byId('scale-label').textContent = length+' m';
    byId('scale-line').style.width = length*scale+'px';
    byId('picked-marker').hidden = !marker;
    if (marker) {
      byId('picked-marker').style.left = marker[0]+'px';
      byId('picked-marker').style.top = marker[1]+'px';
    }
  }
  function reportPick(hit) {
    if (!hit) {
      byId('sample').textContent = scene.mode==='points' ? 'Select a LiDAR point to read its observed height.' : defaultSample;
      return;
    }
    const explanation = {roof:'Roof surface',wall:'Inferred wall',return:'Observed LiDAR return'};
    byId('sample').textContent = explanation[hit.kind]+' · '+hit.height.toFixed(2)+' m above local ground.'+
      (hit.kind==='wall' ? ' This wall joins modeled edges and has no measured texture.' : '');
  }
  const scene = new RoofScene(canvas,updateView,reportPick);
  function displayMode(mode) {
    scene.setMode(mode);
    canvas.dataset.mode = mode;
    byId('mode-photo').setAttribute('aria-pressed',String(mode==='photo'));
    byId('mode-height').setAttribute('aria-pressed',String(mode==='height'));
    byId('mode-points').setAttribute('aria-pressed',String(mode==='points'));
    scene.point=null;
    reportPick(null);
    const roof = document.createElement('span');
    roof.className = 'legend-key';
    const swatch = document.createElement('i');
    swatch.className = mode==='photo' ? 'swatch photo' : 'swatch ramp';
    roof.append(swatch, {photo:'Aerial roof color',height:'Roof height · 0–20 m',points:'LiDAR return height · 0–20 m'}[mode]);
    const walls = document.createElement('span');
    walls.className = 'legend-key';
    const wall = document.createElement('i');wall.className='swatch';
    walls.append(wall,'Inferred wall');
    byId('map-legend').replaceChildren(...(mode==='points' ? [roof] : [roof,walls]));
  }
  function siteRecord(slug,mesh,crop) {
    byId('site-use').textContent = mesh.use;
    byId('site-name').textContent = mesh.name;
    byId('site-id').textContent = mesh.uca_bldg_id;
    byId('area').textContent = Math.round(mesh.footprint_area_m2).toLocaleString('en-US')+' m²';
    byId('typical-height').textContent = mesh.representative_height_m.toFixed(1)+' m';
    const period = mesh.period.split('/').map(date => new Date(date+'T12:00:00Z')
      .toLocaleDateString('en-US',{month:'short',year:'numeric',timeZone:'UTC'}));
    byId('geometry-source').textContent = 'USGS 3DEP LiDAR · '+period.join(' – ');
    byId('image-source').textContent = crop.title;
    byId('image-source').href = crop.source_url;
    byId('image-date').textContent = Math.round(crop.gsd_m*100)+' cm ground sampling';
    const q = mesh.diagnostics;
    byId('coverage').textContent = 'Modeled roof area covers '+q.roof_coverage_pct.toFixed(2)+
      '% of the City of Conway footprint. Main roof levels above ground are '+mesh.roof_levels_m.map(n=>n.toFixed(1)).join(', ')+
      ' m. In a spatial holdout within this LiDAR survey, the mean absolute height error was '+q.heldout_mae_m.toFixed(2)+' m.';
    byId('exterior').open = false;
    byId('exterior').hidden = slug!=='torreyson';
    byId('points-method').textContent = mesh.roof_returns_xyz.length.toLocaleString('en-US')+
      ' observations are shown in LiDAR points. '+mesh.return_sample_note;
    byId('credit').textContent = 'Imagery · '+crop.attribution+'   /   Footprints · City of Conway   /   LiDAR · USGS 3DEP';
    document.title = mesh.name+' · UCA Building Models';
  }
  async function choose(slug) {
    const ticket = ++generation;
    activeSite = slug;
    for (const button of siteButtons) button.setAttribute('aria-pressed',String(button.dataset.site===slug));
    canvas.dataset.ready = 'false';
    canvas.setAttribute('aria-busy','true');
    byId('stage-message').hidden = false;
    byId('stage-message').textContent = 'Loading building model…';
    byId('picked-marker').hidden = true;
    reportPick(null);
    for (const button of modelControls) button.disabled = true;
    try {
      const {mesh,crop,image} = await getModel(slug);
      if (generation!==ticket) return;
      scene.load(mesh,crop,image);
      scene.draw();
      siteRecord(slug,mesh,crop);
      canvas.dataset.building = slug;
      canvas.dataset.ready = 'true';
      byId('stage-message').hidden = true;
      for (const button of modelControls) button.disabled = false;
      if (!embedded && window.top===window.self && location.protocol!=='file:') {
        const url = new URL(location.href);
        url.searchParams.set('building',slug);url.hash='';
        history.replaceState(null,'',url);
      }
    } catch(error) {
      if(generation!==ticket) return;
      console.error(error);
      canvas.dataset.ready = 'error';
      byId('stage-message').textContent = 'Unable to open the model. Use the supplied offline atlas or open this page through the local atlas launcher.';
    } finally {
      if(generation===ticket) canvas.setAttribute('aria-busy','false');
    }
  }
  for (const button of siteButtons) button.addEventListener('click',()=>choose(button.dataset.site));
  byId('mode-photo').onclick=()=>displayMode('photo');
  byId('mode-height').onclick=()=>displayMode('height');
  byId('mode-points').onclick=()=>displayMode('points');
  byId('orbit-left').onclick=()=>scene.orbit(-Math.PI/8,0);
  byId('orbit-right').onclick=()=>scene.orbit(Math.PI/8,0);
  byId('zoom-in').onclick=()=>scene.magnify(1.25);
  byId('zoom-out').onclick=()=>scene.magnify(.8);
  byId('fit').onclick=()=>scene.fit();
  byId('plan').onclick=()=>scene.plan();
  byId('exterior').addEventListener('toggle',()=>{
    const photo = byId('entrance-image');
    if (activeSite==='torreyson' && byId('exterior').open && !photo.getAttribute('src'))
      photo.src = imagePath('torreyson-exterior.jpg');
  });
  byId('atlas-link').hidden = Boolean(embedded) || window.self!==window.top;
  document.querySelector('.campus-mast').hidden=window.self!==window.top;
  displayMode('photo');
  const requested = String(window.REALITY_START || new URLSearchParams(location.search).get('building') ||
    location.hash.slice(1) || 'burdick').toLowerCase();
  const start = Object.keys(ids).find(slug=>slug===requested || ids[slug].toLowerCase()===requested);
  choose(start || 'burdick');
})();
