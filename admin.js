const GKEY='mlady_gallery_v1';
const SKEY='mlady_services_v1';
const q=id=>document.getElementById(id);
const gTitle=q('gTitle');
const gDesc=q('gDesc');
const gBefore=q('gBefore');
const gAfter=q('gAfter');
const addGalleryBtn=q('addGallery');
const clearGalleryBtn=q('clearGallery');
const galleryMsg=q('galleryMsg');
const sTitle=q('sTitle');
const sSlug=q('sSlug');
const sDesc=q('sDesc');
const addServiceBtn=q('addService');
const clearServiceBtn=q('clearService');
const serviceMsg=q('serviceMsg');
const savedList=q('savedList');
function load(key){try{return JSON.parse(localStorage.getItem(key)||'[]')}catch(e){return[]}}
function save(key,v){localStorage.setItem(key,JSON.stringify(v))}
function render(){const gallery=load(GKEY);const services=load(SKEY);let out='';out+='<h4>Galerie</h4>';if(gallery.length===0){out+='<div class="muted">Žádné položky</div>'}else{gallery.forEach((it,i)=>{out+=`<div class="saved-row"><div style="flex:1"><strong>${escapeHtml(it.title||'Untitled')}</strong><div class="muted">${escapeHtml(it.desc||'')}</div></div><div><button data-type="g" data-idx="${i}" class="btn">Smazat</button></div></div>`})}
out+='<h4 style="margin-top:1rem">Služby</h4>';if(services.length===0){out+='<div class="muted">Žádné služby</div>'}else{services.forEach((s,i)=>{out+=`<div class="saved-row"><div style="flex:1"><strong>${escapeHtml(s.title)}</strong><div class="muted">${escapeHtml(s.desc||'')}</div><div class="muted">/${escapeHtml(s.slug||'')}</div></div><div><button data-type="s" data-idx="${i}" class="btn">Smazat</button></div></div>`})}
savedList.innerHTML=out;Array.from(savedList.querySelectorAll('button[data-type]')).forEach(b=>b.addEventListener('click',e=>{const t=b.getAttribute('data-type');const i=Number(b.getAttribute('data-idx'));if(t==='g'){const a=load(GKEY);a.splice(i,1);save(GKEY,a);render()}else{const a=load(SKEY);a.splice(i,1);save(SKEY,a);render()}}))}
function escapeHtml(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
addGalleryBtn.addEventListener('click',()=>{const title=gTitle.value.trim();const desc=gDesc.value.trim();const before=gBefore.value.trim();const after=gAfter.value.trim();if(!title||(!before&& !after)){galleryMsg.textContent='Vyplňte název a alespoň jednu URL obrázku';return}const arr=load(GKEY);arr.unshift({title,desc,before,after,created:Date.now()});save(GKEY,arr);gTitle.value='';gDesc.value='';gBefore.value='';gAfter.value='';galleryMsg.textContent='Položka přidána';render();setTimeout(()=>galleryMsg.textContent='',1800)});
clearGalleryBtn.addEventListener('click',()=>{gTitle.value='';gDesc.value='';gBefore.value='';gAfter.value='';galleryMsg.textContent='Pole vyčištěna';setTimeout(()=>galleryMsg.textContent='',1200)});
addServiceBtn.addEventListener('click',()=>{const title=sTitle.value.trim();let slug=sSlug.value.trim();const desc=sDesc.value.trim();if(!title||!slug){serviceMsg.textContent='Vyplňte název a slug';return}slug=slug.replaceAll(' ','-').toLowerCase();const arr=load(SKEY);arr.unshift({title,slug,desc,created:Date.now()});save(SKEY,arr);sTitle.value='';sSlug.value='';sDesc.value='';serviceMsg.textContent='Služba přidána';render();setTimeout(()=>serviceMsg.textContent='',1800)});
clearServiceBtn.addEventListener('click',()=>{sTitle.value='';sSlug.value='';sDesc.value='';serviceMsg.textContent='Pole vyčištěna';setTimeout(()=>serviceMsg.textContent='',1200)});
render();
