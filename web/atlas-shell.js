// Atlas shell: first-visit disclaimer, guided tour (spotlight on each control
// with an example of what it shows), About, collapsible directory panel
// (desktop) and draggable directory sheet (phone). Self-contained so the map,
// data and walk modules stay untouched.
{
  const $ = id => document.getElementById(id);
  const NOTICE_KEY = 'uca-atlas-notice-v1';   // 'hidden' once the visitor opts out
  const PANEL_KEY = 'uca-atlas-panel';        // 'collapsed' when the desktop panel is hidden
  const store = {
    // Storage can be missing or throw (privacy modes, some file:// setups).
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} }
  };
  const closeOnBackdrop = dialog => dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const b = dialog.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dialog.close();
  });
  const phone = matchMedia('(max-width: 760px)');
  const sidebar = $('sidebar');

  // ---- Tip that points at the Guide button after the disclaimer ----
  const tip = $('guide-tip'), guideButton = $('guide-open');
  let tipTimer;
  const hideTip = () => { tip.hidden = true; guideButton.classList.remove('is-pointed'); clearTimeout(tipTimer); };
  const showTip = () => {
    const r = guideButton.getBoundingClientRect();
    tip.hidden = false;
    const left = Math.max(8, Math.min(r.left + r.width / 2 - tip.offsetWidth + 40, innerWidth - tip.offsetWidth - 8));
    tip.style.top = Math.round(r.bottom + 12) + 'px';
    tip.style.left = Math.round(left) + 'px';
    tip.style.setProperty('--arrow-x', Math.round(r.left + r.width / 2 - left - 8) + 'px');
    guideButton.classList.add('is-pointed');
    tipTimer = setTimeout(hideTip, 12000);
  };
  $('guide-tip-close').onclick = hideTip;

  // ---- Guided tour ----
  // Each step spotlights the first visible target and shows an example of the
  // property panel or view that control produces (shot = CSS class in atlas-shell.css).
  const STEPS = [
    { targets: ['#search'], title: 'Search the campus',
      text: 'Type a building name, an abbreviation such as BURD, or a UCA ID. Press / from anywhere to jump here. Matches fill the directory and light up on the map.', shot: 'search' },
    { targets: ['.filter-line'], title: 'Filter by use and height',
      text: 'Building use narrows the directory to one category. The sliders button opens a minimum-height filter in metres; buildings outside the query turn into grey outlines.', shot: 'filter' },
    { targets: ['#details:not([hidden])', '#results'], title: 'Open a building record',
      text: 'Click a row here or a roof on the map. The record shows the estimated height, footprint area, photographs and data sources, and the building’s model edges glow purple.', shot: 'details' },
    { targets: ['.campus-modes'], title: 'Atlas, Skyline and Stride',
      text: 'Atlas shows the map. Skyline orbits the selected building. Stride places your character at the entrance. All three keep the same selected building.', shot: 'orbit' },
    { targets: ['#walk-open:not([hidden])', '#walk-map-open'], title: 'Guided campus walk',
      text: 'Follow the 236 m route from Old Main to the Student Center, with dated site photographs and an elevation profile at each stop.', shot: 'walk' },
    { targets: ['.view-switch'], title: '3D view or Plan',
      text: '3D view tilts the camera to show building heights. Plan looks straight down, which is easier for reading footprints and paths.', shot: 'plan' },
    { targets: ['#basemap'], title: 'Campus Model or Aerial',
      text: 'Switch the ground between the modeled campus and the 2023 aerial photograph at 20 cm. Click any roof on the aerial to find its record.', shot: 'aerial' },
    { targets: ['.layers-wrap'], title: 'Layers',
      text: 'Color buildings by use, estimated height, footprint area or footprint rank, and turn labels, trees, roads and terrain on or off. The legend at the bottom follows your choice.', shot: 'layers' },
    { targets: ['.nav-tools'], title: 'Camera controls',
      text: 'The compass shows north; click it to face north. Plus and minus zoom, the arrows rotate and tilt, and Home returns to the whole campus. Zoom in far and a “Zoom out to campus” button appears.', shot: 'zoom' },
    { targets: ['#panel-toggle:not([hidden])', '#sheet-handle'], title: 'More room for the map',
      text: 'On a computer this tab hides or shows the building panel. On a phone, drag the directory handle up or down.', shot: 'collapsed' },
    { targets: ['#export-features'], title: 'Export GIS',
      text: 'Download the buildings that match your current query as GeoJSON, with stable IDs, names, uses, heights, quality flags and model materials.' },
    { targets: ['.campus-actions'], title: 'Guide and About',
      text: 'Reopen this tour from Guide at any time. About holds the authors, the disclaimer, data credits and copyright.' }
  ];
  const tour = $('tour'), spot = $('tour-spot'), card = $('tour-card');
  let step = 0, lastFocus = null;
  const visible = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight; };
  const placeTour = () => {
    const s = STEPS[step];
    const el = s.targets.map(q => document.querySelector(q)).find(visible);
    const W = innerWidth, H = innerHeight, gap = 14, pad = 6;
    const cw = card.offsetWidth, ch = card.offsetHeight;
    if (!el) {
      spot.hidden = true;
      card.style.left = Math.round((W - cw) / 2) + 'px'; card.style.top = Math.round(Math.max(8, (H - ch) / 2)) + 'px';
      return;
    }
    const r = el.getBoundingClientRect();
    const box = { l: r.left - pad, t: r.top - pad, r: r.right + pad, b: r.bottom + pad };
    spot.hidden = false;
    Object.assign(spot.style, { left: box.l + 'px', top: box.t + 'px', width: (box.r - box.l) + 'px', height: (box.b - box.t) + 'px' });
    // Prefer the side with room: right, left, below, above; then clamp on screen.
    let x, y;
    if (W - box.r - gap >= cw + 8) { x = box.r + gap; y = r.top; }
    else if (box.l - gap >= cw + 8) { x = box.l - gap - cw; y = r.top; }
    else if (H - box.b - gap >= ch + 8) { x = r.left; y = box.b + gap; }
    else { x = r.left; y = box.t - gap - ch; }
    card.style.left = Math.round(Math.max(8, Math.min(x, W - cw - 8))) + 'px';
    card.style.top = Math.round(Math.max(8, Math.min(y, H - ch - 8))) + 'px';
  };
  const showStep = n => {
    step = Math.max(0, Math.min(n, STEPS.length - 1));
    const s = STEPS[step];
    // Targets inside the directory must be on screen before they are measured.
    if (s.targets.some(q => sidebar.querySelector(q.split(':')[0]))) {
      if (phone.matches) setSnap('full'); else setPanel(true);
    } else if (phone.matches) setSnap('peek');
    $('tour-count').textContent = `Step ${step + 1} of ${STEPS.length}`;
    $('tour-title').textContent = s.title;
    $('tour-text').textContent = s.text;
    const shot = $('tour-shot');
    shot.hidden = !s.shot;
    shot.className = 'tour-shot' + (s.shot ? ' shot-' + s.shot : '');
    shot.setAttribute('aria-label', s.shot ? 'Example: ' + s.title : '');
    $('tour-back').disabled = step === 0;
    $('tour-next').textContent = step === STEPS.length - 1 ? 'Finish' : 'Next';
    // Wait for the panel or sheet to settle before measuring.
    requestAnimationFrame(placeTour);
    setTimeout(placeTour, 320);
  };
  const startTour = () => {
    hideTip(); lastFocus = document.activeElement;
    tour.hidden = false; showStep(0); $('tour-next').focus();
  };
  const endTour = () => { tour.hidden = true; lastFocus?.focus?.(); };
  guideButton.onclick = startTour;
  $('guide-tip-open').onclick = startTour;
  $('tour-skip').onclick = endTour;
  $('tour-back').onclick = () => showStep(step - 1);
  $('tour-next').onclick = () => step === STEPS.length - 1 ? endTour() : showStep(step + 1);
  tour.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); endTour(); }
    if (e.key === 'ArrowRight') showStep(step + 1);
    if (e.key === 'ArrowLeft') showStep(step - 1);
  });
  addEventListener('resize', () => { hideTip(); if (!tour.hidden) placeTour(); });

  // ---- First-visit disclaimer ----
  const welcome = $('welcome-dialog');
  let afterWelcome = 'tip';
  $('welcome-accept').onclick = () => { afterWelcome = 'tip'; welcome.close(); };
  $('welcome-tour').onclick = () => { afterWelcome = 'tour'; welcome.close(); };
  // Esc also lands here, so every way out records the opt-out and moves on.
  welcome.addEventListener('close', () => {
    if ($('welcome-hide').checked) store.set(NOTICE_KEY, 'hidden');
    afterWelcome === 'tour' ? startTour() : showTip();
    afterWelcome = 'tip';
  });
  const openWelcome = () => { $('welcome-hide').checked = false; welcome.showModal(); };

  // ---- About ----
  const about = $('about-dialog');
  $('atlas-about-open').onclick = () => { hideTip(); about.showModal(); };
  $('about-close').onclick = () => about.close();
  $('welcome-reset').onclick = () => { store.set(NOTICE_KEY, null); about.close(); openWelcome(); };
  closeOnBackdrop(about);

  // ---- Desktop: collapsible directory panel ----
  const toggle = $('panel-toggle');
  function setPanel(open) {
    document.body.classList.toggle('panel-collapsed', !open);
    sidebar.inert = !open && !phone.matches;
    const label = open ? 'Collapse building panel' : 'Expand building panel';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    toggle.firstElementChild.textContent = open ? '‹' : '›';
  }
  // Stride opens into the view. Keep the separate directory preference
  // intact when the player returns to either overhead mode.
  const syncPanel=()=>{
    if(!phone.matches)setPanel(document.body.dataset.mode!=='walk'&&store.get(PANEL_KEY)!=='collapsed');
  };
  new MutationObserver(syncPanel).observe(document.body,{attributes:true,attributeFilter:['data-mode']});
  toggle.onclick = () => {
    const open = document.body.classList.contains('panel-collapsed');
    setPanel(open);
    if(document.body.dataset.mode!=='walk')store.set(PANEL_KEY, open ? null : 'collapsed');
  };
  syncPanel();

  // ---- Phone: draggable bottom sheet with three snap positions ----
  const workspace = document.querySelector('.workspace'), footer = document.querySelector('body > footer');
  const handle = $('sheet-handle');
  let snap = 'half', drag = null;
  const snaps = () => {
    const h = workspace.clientHeight;
    return { full: 8, half: Math.round(h * 0.48), peek: Math.max(0, h - 156) };
  };
  const place = (y, animate = true) => {
    sidebar.classList.toggle('is-dragging', !animate);
    sidebar.style.setProperty('--sheet-y', Math.round(y) + 'px');
    handle.setAttribute('aria-label', `Drag or tap to resize the building directory (${snap})`);
  };
  function setSnap(name) { snap = name; if (phone.matches) place(snaps()[name]); }
  const cycle = { peek: 'half', half: 'full', full: 'peek' };
  handle.addEventListener('pointerdown', e => {
    if (!phone.matches) return;
    handle.setPointerCapture(e.pointerId);
    drag = { y: e.clientY, start: snaps()[snap], moved: false };
  });
  handle.addEventListener('pointermove', e => {
    if (!drag) return;
    const s = snaps(), dy = e.clientY - drag.y;
    if (Math.abs(dy) > 5) drag.moved = true;
    if (drag.moved) place(Math.min(Math.max(drag.start + dy, s.full), s.peek), false);
  });
  const endDrag = e => {
    if (!drag) return;
    const s = snaps(), moved = drag.moved, y = drag.start + (e.clientY - drag.y);
    drag = null;
    if (!moved) return setSnap(cycle[snap]);
    setSnap(Object.keys(s).reduce((a, k) => Math.abs(s[k] - y) < Math.abs(s[a] - y) ? k : a, 'half'));
  };
  handle.addEventListener('pointerup', endDrag);
  handle.addEventListener('pointercancel', endDrag);
  // Keyboard users get the same three positions.
  handle.addEventListener('keydown', e => {
    const order = ['peek', 'half', 'full'], i = order.indexOf(snap);
    if (e.key === 'ArrowUp') { e.preventDefault(); setSnap(order[Math.min(i + 1, 2)]); }
    if (e.key === 'ArrowDown') { e.preventDefault(); setSnap(order[Math.max(i - 1, 0)]); }
  });
  handle.addEventListener('click', e => { if (e.detail === 0) setSnap(cycle[snap]); });
  $('search').addEventListener('focus', () => { if (phone.matches && snap !== 'full' && tour.hidden) setSnap('full'); });
  // Selecting a building shows its record at half height so the map stays visible.
  new MutationObserver(() => { if (phone.matches && !$('details').hidden) setSnap(document.body.dataset.mode==='orbit'?'peek':'half'); })
    .observe($('details'), { attributes: true, attributeFilter: ['hidden'] });
  new MutationObserver(()=>{
    if(phone.matches && document.body.dataset.mode==='orbit') setSnap('peek');
  }).observe(document.body,{attributes:true,attributeFilter:['data-mode']});
  const layout = () => {
    // The footer (copyright, credits, authors) rides at the end of the sheet on phones.
    if (phone.matches) { sidebar.append(footer); sidebar.inert = false; place(snaps()[snap]); }
    else { workspace.after(footer); setPanel(!document.body.classList.contains('panel-collapsed')); }
  };
  phone.addEventListener('change', layout);
  new ResizeObserver(() => { if (phone.matches && !drag) place(snaps()[snap]); }).observe(workspace);
  layout();

  // Keep the guide available on demand so deep links enter their requested mode.
  if (new URLSearchParams(location.search).has('welcome')) openWelcome();
}
