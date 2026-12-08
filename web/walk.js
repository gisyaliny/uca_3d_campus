/* Shared field guide for the Cesium globe and portable atlas. */
const walkBuildingIds = new Set(['UCA-A253BAF3','UCA-764BF050','UCA-ABCA284A']);
function campusWalk(button, root, map) {
  const panel = document.createElement('section');
  panel.id = 'walk-panel';
  panel.hidden = true;
  panel.setAttribute('aria-label', 'Campus field walk');
  panel.innerHTML = [
    '<div class="walk-head"><h2>Campus field walk</h2><button id="walk-close" aria-label="Close field walk">×</button></div>',
    '<p id="walk-status" role="status">Loading the walk…</p><p id="walk-summary" hidden></p>',
    '<div id="walk-guide" hidden><div class="walk-stops" role="group" aria-label="Walk stops"></div>',
    '<h3 id="walk-place"></h3><div class="walk-actions"><button id="walk-eye">View from path</button><button id="walk-fit">Show route</button></div>',
    '<figure class="walk-photo"><button id="walk-enlarge" aria-label="Enlarge site photograph"><img id="walk-image" alt=""></button><figcaption id="walk-credit"></figcaption></figure>',
    '<p id="walk-note"></p><a id="walk-source" target="_blank" rel="noopener noreferrer"></a>',
    '<div class="walk-profile"><label for="walk-leg">Walkway elevation</label><select id="walk-leg"></select>',
    '<div class="walk-plot"><svg viewBox="0 0 300 80" preserveAspectRatio="none" role="img" aria-label="Ground elevation versus distance along the selected path">',
    '<path class="profile-fill"/><path class="profile-line"/><line id="walk-line" y1="0" y2="80"/><circle id="walk-dot" r="4"/></svg></div>',
    '<input type="range" id="walk-distance" min="0" value="0" step="1" aria-label="Sample the ground along the walkway">',
    '<div class="walk-axis"><span>0 m</span><span id="walk-length"></span></div>',
    '<label id="walk-follow-label" hidden><input type="checkbox" id="walk-follow"> Follow cursor at eye level</label>',
    '<output id="walk-readout" for="walk-distance"></output><small id="walk-grade"></small><small id="walk-change"></small></div>',
    '<details><summary>Route and elevation sources</summary><p id="walk-method"></p></details></div>'
  ].join('');
  document.body.append(panel);
  const el = id => panel.querySelector('#walk-' + id);
  button.setAttribute('aria-controls', panel.id);
  button.setAttribute('aria-expanded', 'false');
  const lightbox = document.createElement('dialog');
  lightbox.id = 'walk-lightbox';
  lightbox.setAttribute('aria-label', 'Site photograph');
  lightbox.innerHTML = '<button autofocus>Close photograph</button><img alt=""><p></p>';
  document.body.append(lightbox);
  lightbox.querySelector('button').onclick = () => lightbox.close();
  const asset = path => window.CAMPUS_ASSETS?.[path] ?? root + path;
  async function json(path) {
    if (window.CAMPUS_ASSETS?.[path]) return window.CAMPUS_ASSETS[path];
    const response = await fetch(root + path);
    if (!response.ok) throw Error('Walk data unavailable');
    return response.json();
  }
  let route, profiles, leg = 0, stop = 0, current = 0, initialized = false;
  let pending, x, y;

  function sample(index) {
    current = Math.max(0, Math.min(profiles[leg].length - 1, index));
    const rows = profiles[leg], row = rows[current];
    el('distance').value = current;
    const readout = Math.round(row[0]) + ' m along path · ' + row[3].toFixed(1) + ' m elevation';
    el('readout').textContent = readout;
    const first = rows.findLast(r=>r[0]<=row[0]-6) || rows[0];
    const last = rows.find(r=>r[0]>=row[0]+6) || rows.at(-1);
    const rise = (last[3]-first[3])/(last[0]-first[0])*100;
    el('grade').textContent = (Math.abs(rise)<.5 ? 'Near level' :
      (rise>0 ? 'Uphill' : 'Downhill') + ' ≈ ' + Math.abs(rise).toFixed(1) + '%') +
      ' over ' + Math.round(last[0]-first[0]) + ' m in the direction of travel';
    el('distance').setAttribute('aria-valuetext', readout);
    el('line').setAttribute('x1', x(row)); el('line').setAttribute('x2', x(row));
    el('dot').setAttribute('cx', x(row)); el('dot').setAttribute('cy', y(row));
    map.sample(row, leg);
    if (el('follow').checked) map.follow(rows,current);
  }
  function chooseLeg(index, end = false) {
    leg = index;
    const rows = profiles[leg], length = rows.at(-1)[0];
    const zs = rows.map(r => r[3]), min = Math.min(...zs), max = Math.max(...zs);
    x = r => r[0] / length * 294 + 3;
    y = r => 70 - (r[3] - min) / Math.max(.25, max - min) * 60;
    const line = rows.map((r,i) => (i ? 'L' : 'M') + x(r).toFixed(2) + ',' + y(r).toFixed(2)).join(' ');
    panel.querySelector('.profile-line').setAttribute('d',line);
    panel.querySelector('.profile-fill').setAttribute('d',line+' L297,80 L3,80 Z');
    el('length').textContent = Math.round(length) + ' m';
    el('distance').max = rows.length - 1;
    el('leg').value = index;
    const change = rows.at(-1)[3] - rows[0][3];
    el('change').textContent = 'Start to finish ' + (change >= 0 ? '+' : '−') + Math.abs(change).toFixed(1) +
      ' m · NAVD88 · range ' + min.toFixed(1) + '–' + max.toFixed(1) + ' m';
    sample(end ? rows.length - 1 : 0);
  }
  function link(text, url) {
    const a = document.createElement('a');
    a.textContent = text; a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    return a;
  }
  function chooseStop(index, fly = true) {
    stop = index;
    el('follow').checked = false;
    const s = route.stops[index];
    el('place').textContent = s.name;
    [...panel.querySelector('.walk-stops').children].forEach((b,i) => b.setAttribute('aria-pressed', String(i === index)));
    const img = el('image'), credit = el('credit');
    panel.querySelector('.walk-photo').hidden = !s.image;
    if (s.image) {
      img.src = asset(s.image);
      img.alt = s.imageAlt || s.viewNote || s.name + ' exterior';
      credit.replaceChildren(s.photoUrl ? link(s.imageCredit, s.photoUrl) : s.imageCredit || '');
      if (s.imageDate) credit.append(' · ' + s.imageDate);
      if (s.imageLicenseUrl) credit.append(' · ', link(s.imageLicense || 'License', s.imageLicenseUrl));
      else if (s.imageLicense) credit.append(' · ' + s.imageLicense);
    }
    el('note').textContent = s.viewNote || '';
    el('source').textContent = s.sourceLabel || 'View site reference';
    el('source').href = s.sourceUrl;
    el('source').hidden = !s.sourceUrl;
    chooseLeg(Math.min(index,profiles.length-1), index === route.stops.length-1);
    map.stop(s, fly);
  }
  async function open(buildingId) {
    panel.hidden = false; button.setAttribute('aria-expanded','true'); document.body.classList.add('field-walk-open');
    el('close').focus({preventScroll:true});
    try {
      if (!pending) pending = Promise.all([json('walk-data/route.json'), json('walk-data/profile.json')]);
      [route, profiles] = await pending;
      if (panel.hidden) return;
      if (!initialized) {
        route.stops.forEach((s,i) => {
          const b = document.createElement('button');
          b.textContent = ['Old Main','Library','Student Center'][i];
          b.title = s.name; b.onclick = () => chooseStop(i); panel.querySelector('.walk-stops').append(b);
        });
        route.legs.forEach((_,i) => el('leg').add(new Option(
          ['Old Main → Library','Library → Student Center'][i], i)));
        el('summary').textContent = Math.round(route.length_m) + ' m on mapped campus paths';
        el('summary').hidden = false;
        el('method').textContent = 'Distances follow OpenStreetMap walkways. The line joins outdoor viewpoints near each building. Elevations sample a 2 m USGS 3DEP bare-earth grid from the 2023–24 survey. The local slope compares two ground estimates on either side of the cursor, using a shorter interval at the ends. Path conditions and ramp grades require field measurements.';
        el('eye').hidden = !map.eye;
        el('follow-label').hidden = !map.follow;
        initialized = true;
      }
      map.show(route, profiles);
      const requested = route.stops.findIndex(s=>s.id===buildingId);
      chooseStop(requested<0 ? stop : requested, requested>=0);
      if(requested<0)map.fit();
      el('status').hidden = true;
      el('guide').hidden = false;
    } catch (error) {
      pending = null;
      el('status').hidden = false;
      el('status').textContent = 'The field walk could not load. Close and reopen it to retry.';
      console.error(error);
    }
  }
  function close() {
    el('follow').checked = false;
    panel.hidden = true; document.body.classList.remove('field-walk-open'); button.setAttribute('aria-expanded','false');
    map.hide();button.focus({preventScroll:true});
  }
  button.onclick = () => panel.hidden ? open() : close();
  el('close').onclick = close;
  el('fit').onclick = () => {el('follow').checked=false;map.fit();};
  el('eye').onclick = () => {el('follow').checked=false;map.eye(route.stops[stop]);};
  el('follow').onchange = () => {if(el('follow').checked) sample(current);else map.fit();};
  el('enlarge').onclick = () => {
    const img = lightbox.querySelector('img');
    img.src = el('image').src; img.alt = el('image').alt;
    lightbox.querySelector('p').replaceChildren(...[...el('credit').childNodes].map(n => n.cloneNode(true)),
      document.createTextNode(' · ' + (route.stops[stop].imageChanges || '')));
    lightbox.showModal();
  };
  el('leg').onchange = () => chooseLeg(Number(el('leg').value));
  el('distance').oninput = () => sample(Number(el('distance').value));
  panel.querySelector('.walk-plot').onclick = e => {
    const box = e.currentTarget.getBoundingClientRect(), rows = profiles[leg];
    const d = rows.at(-1)[0] * Math.min(1,Math.max(0,(e.clientX-box.left)/box.width));
    const nearest = rows.reduce((a,b,i) => Math.abs(b[0]-d) < Math.abs(rows[a][0]-d) ? i : a, 0);
    sample(nearest);
  };
  return {open, chooseStop, chooseLeg, close, get visible(){return !panel.hidden;}};
}
