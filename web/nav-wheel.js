// Navigation wheel shared by Map (atlas canvas) and Orbit/Walk (Cesium).
// Outer ring: shows north and turns the view when dragged. Arrows: move
// while held. Centre: face north. The wheel also mirrors keyboard input so
// people see which control their keys drive.
//
//   const wheel = createNavWheel(rootElement, {
//     step(dir, dt) {},        // called every frame while an arrow is held (seconds)
//     press(dir, down) {},     // alternatively: start/stop a held movement
//     rotate(radians) {},      // ring dragged clockwise by `radians`
//     center() {},             // face north
//     keys: {ArrowUp: 'up'}    // keyboard codes to mirror on the arrows
//   });
//   wheel.north(radians);      // where north points, clockwise from screen-up
function createNavWheel(root, options) {
  const DIRS = ['up', 'right', 'down', 'left'];
  const LABELS = { up: 'Forward', down: 'Back', left: 'Left', right: 'Right' };
  root.classList.add('nav-wheel');
  root.innerHTML = `
    <div class="nav-ring" role="slider" tabindex="0" aria-label="Turn the view. Drag around the ring or use the arrow keys" aria-valuemin="0" aria-valuemax="359" aria-valuenow="0">
      <span class="nav-north" aria-hidden="true">N</span>
    </div>
    ${DIRS.map(d => `<button type="button" class="nav-arrow nav-${d}" data-dir="${d}" aria-label="${LABELS[d]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 14 5-5 5 5"/></svg></button>`).join('')}
    <button type="button" class="nav-center" aria-label="Face north"><span class="nav-bearing">N</span></button>`;
  const ring = root.querySelector('.nav-ring'), bearing = root.querySelector('.nav-bearing');
  const arrows = Object.fromEntries(DIRS.map(d => [d, root.querySelector('.nav-' + d)]));
  const held = new Set();
  let frame = 0, last = 0, northAngle = 0;

  const loop = now => {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    for (const d of held) options.step?.(d, dt);
    frame = held.size && options.step ? requestAnimationFrame(loop) : 0;
  };
  const start = d => {
    if (held.has(d)) return;
    held.add(d); arrows[d].classList.add('is-active');
    options.press?.(d, true);
    if (options.step && !frame) { last = performance.now(); frame = requestAnimationFrame(loop); }
  };
  const stop = d => {
    if (!held.delete(d)) return;
    arrows[d].classList.remove('is-active');
    options.press?.(d, false);
  };
  for (const d of DIRS) {
    const b = arrows[d];
    b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); start(d); });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(type, () => stop(d));
    // Keyboard activation on the button: one short nudge.
    b.addEventListener('click', e => { if (e.detail === 0) { start(d); setTimeout(() => stop(d), 180); } });
  }
  root.querySelector('.nav-center').onclick = () => options.center?.();

  // Ring drag: the angle swept around the wheel centre turns the view.
  let dragAngle = null;
  const angleAt = e => { const r = ring.getBoundingClientRect(); return Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))); };
  ring.addEventListener('pointerdown', e => { ring.setPointerCapture(e.pointerId); dragAngle = angleAt(e); root.classList.add('is-turning'); });
  ring.addEventListener('pointermove', e => {
    if (dragAngle === null) return;
    const a = angleAt(e); let d = a - dragAngle;
    d = Math.atan2(Math.sin(d), Math.cos(d));  // shortest way across ±π
    dragAngle = a; if (d) options.rotate?.(d);
  });
  const endTurn = () => { dragAngle = null; root.classList.remove('is-turning'); };
  ring.addEventListener('pointerup', endTurn); ring.addEventListener('pointercancel', endTurn);
  ring.addEventListener('keydown', e => {
    const d = { ArrowLeft: -0.12, ArrowRight: 0.12 }[e.key];
    if (d) { e.preventDefault(); e.stopPropagation(); options.rotate?.(d); }
  });

  // Mirror the keyboard on the arrows, without stealing the keys.
  const keyed = new Set();
  const typing = t => t?.closest?.('input,select,textarea,[contenteditable],dialog');
  addEventListener('keydown', e => { const d = options.keys?.[e.code]; if (d && !typing(e.target) && !e.repeat) { arrows[d].classList.add('is-active'); keyed.add(e.code); } });
  addEventListener('keyup', e => { const d = options.keys?.[e.code]; if (d) { keyed.delete(e.code); if (!held.has(d)) arrows[d].classList.remove('is-active'); } });
  addEventListener('blur', () => { for (const d of [...held]) stop(d); keyed.clear(); for (const b of Object.values(arrows)) b.classList.remove('is-active'); });

  const compass = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return {
    // `radians`: where north points on screen, clockwise from straight up.
    north(radians) {
      if (Math.abs(radians - northAngle) < 1e-4) return;
      northAngle = radians;
      ring.style.setProperty('--north', radians + 'rad');
      const heading = ((-radians * 180 / Math.PI) % 360 + 360) % 360;  // direction the view faces
      const label = compass[Math.round(heading / 45) % 8];
      if (bearing.textContent !== label) bearing.textContent = label;
      ring.setAttribute('aria-valuenow', String(Math.round(heading)));
      ring.setAttribute('aria-valuetext', label + ', ' + Math.round(heading) + ' degrees');
    },
    release() { for (const d of [...held]) stop(d); }
  };
}
