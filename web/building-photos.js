/* Photo paths in the feature layer resolve relative to data/campus-model.geojson. */
const BuildingPhotos = (() => {
  function asset(photo, root) {
    if (photo.href.startsWith('data:')) return photo.href;
    const path = photo.href.replace(/^\.\.\//,'');
    return window.CAMPUS_ASSETS?.[path] || root + path;
  }
  function sourceLink(text, href) {
    const link = document.createElement('a');
    link.href=href; link.textContent=text; link.target='_blank'; link.rel='noopener noreferrer';
    return link;
  }
  function describe(container, photo) {
    container.replaceChildren();
    const title=document.createElement('strong');
    title.textContent=photo.title; container.append(title);
    const credit=document.createElement('span');
    credit.append([photo.date,photo.credit].filter(Boolean).join(' · '));
    if(photo.source_url)credit.append(' · ',sourceLink('Source',photo.source_url));
    if(photo.license_url)credit.append(' · ',sourceLink(photo.license || 'Use terms',photo.license_url));
    container.append(credit);
  }
  function enlarge(src, photo) {
    const dialog=document.createElement('dialog');dialog.className='building-photo-dialog';
    dialog.setAttribute('aria-label',photo.title);
    const close=document.createElement('button');close.textContent='Close photo';close.onclick=()=>dialog.close();
    const image=new Image();image.src=src;image.alt=photo.title;
    const caption=document.createElement('p');describe(caption,photo);
    if(photo.changes || photo.annotation){
      const note=document.createElement('span');note.className='photo-note';
      note.textContent=photo.changes || photo.annotation;caption.append(note);
    }
    dialog.append(close,image,caption);document.body.append(dialog);
    dialog.addEventListener('close',()=>dialog.remove(),{once:true});dialog.showModal();
  }
  function render(container, record, root) {
    if(container.dataset.building===record.uca_bldg_id)return;
    container.dataset.building=record.uca_bldg_id;container.replaceChildren();
    const photos=record.images || [];
    container.hidden=!photos.length;
    if(!photos.length)return;
    container.classList.add('building-photos');
    container.setAttribute('aria-label',record.name+' photographs');
    const switches=document.createElement('div');switches.className='building-photo-switch';
    const open=document.createElement('button');open.className='building-photo-open';
    const image=new Image();open.append(image);
    const caption=document.createElement('figcaption');
    const activate=(photo,i)=>{
      image.alt=photo.title;image.src=asset(photo,root);open.setAttribute('aria-label','Enlarge '+photo.title);
      open.onclick=()=>enlarge(image.src,photo);describe(caption,photo);
      [...switches.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    };
    const ground=photos.filter(p=>p.type==='ground');
    if(photos.length>1)photos.forEach((photo,i)=>{
      const btn=document.createElement('button');btn.type='button';
      btn.textContent=photo.type==='aerial'?'Aerial':ground.length===1?'Ground photo':'Ground '+(ground.indexOf(photo)+1);
      btn.title=photo.title;btn.onclick=()=>activate(photo,i);switches.append(btn);
    });
    container.append(switches,open,caption);
    if(record.uca_bldg_id==='UCA-ABCA284A'){
      const portable=window.CAMPUS_FILE_ROOT || window.CAMPUS_DATA;
      const url=portable ? new URL('UCA-Student-Center-Splat.html',location.href).href : root+'splat-lab/';
      const lab=sourceLink('Explore the Gaussian splat study ↗',url);
      lab.className='splat-study-link';
      const note=document.createElement('small');
      note.textContent='Entrance photograph and two AI-generated views';
      lab.append(note);container.append(lab);
    }
    if(record.county_aerial_2025_url){
      const county=sourceLink('View 2025 county aerial online ↗',record.county_aerial_2025_url);
      county.className='county-aerial-link';container.append(county);
    }
    const index=Math.max(0,photos.findIndex(p=>p.type==='ground'));
    activate(photos[index],index);
  }
  async function portable(photo) {
    const src=asset(photo,'');
    if(src.startsWith('data:'))return {...photo,href:src};
    const response=await fetch(src);
    if(!response.ok)throw Error('Missing building photograph');
    const blob=await response.blob();
    const href=await new Promise((resolve,reject)=>{
      const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error);
      reader.readAsDataURL(blob);
    });
    return {...photo,href};
  }
  return {asset,render,portable};
})();
