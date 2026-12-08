// Orbit/Walk header actions, matching the Map view: Guide opens this view's
// control reference; About opens the shared About dialog.
{
  const byId = id => document.getElementById(id);
  byId('guide-open').onclick = () => { if (byId('keys').hidden) byId('controls').click(); byId('controls').focus(); };
  const about = byId('about-dialog');
  byId('atlas-about-open').onclick = () => about.showModal();
  byId('about-close').onclick = () => about.close();
  about.addEventListener('click', e => {
    if (e.target !== about) return;
    const b = about.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) about.close();
  });
}
