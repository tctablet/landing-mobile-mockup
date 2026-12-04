(()=>{
 const dialog=document.querySelector('dialog'),large=document.getElementById('large-image'),area=document.querySelector('.image-area'),size=document.getElementById('actual-size');
 document.querySelectorAll('.capture').forEach(link=>link.addEventListener('click',event=>{
  event.preventDefault();large.src=link.href;large.alt=link.querySelector('img').alt;
  document.getElementById('image-title').textContent=link.dataset.title;
  area.classList.remove('actual');size.setAttribute('aria-pressed','false');size.textContent='1:1 ansehen';
  document.body.classList.add('viewer-open');dialog.showModal();area.scrollTo(0,0);
 }));
 document.getElementById('close-viewer').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>document.body.classList.remove('viewer-open'));
 size.addEventListener('click',()=>{const active=area.classList.toggle('actual');size.setAttribute('aria-pressed',String(active));size.textContent=active?'Einpassen':'1:1 ansehen';area.scrollTo(0,0)});
 document.getElementById('section-choice').addEventListener('change',event=>{const target=document.getElementById(event.target.value);if(target){target.scrollIntoView({behavior:'instant'});history.replaceState(null,'','#'+target.id)}else{scrollTo({top:0,behavior:'instant'});history.replaceState(null,'',location.pathname)}});
})();
(()=>{
 const controls=[...document.querySelectorAll('[data-view]')];let view='compare';
 function fit(){
  if(view==='compare')return;const gallery=document.getElementById('gallery-'+view);
  if(innerWidth<=700){gallery.style.gridTemplateColumns='';return;}
  const count=gallery.children.length,ratio=view==='desktop'?1920/1080:390/844;
  const width=gallery.clientWidth,height=innerHeight-document.querySelector('.toolbar').getBoundingClientRect().height-56,gap=14,label=24;
  let best={height:0,columns:1};
  for(let columns=1;columns<=count;columns++){const rows=Math.ceil(count/columns);const h=Math.min((width-gap*(columns-1))/columns/ratio,(height-gap*(rows-1))/rows-label);if(h>best.height)best={height:h,columns};}
  gallery.style.gridTemplateColumns=`repeat(${best.columns},minmax(0,1fr))`;
  gallery.querySelectorAll('img').forEach(img=>{img.style.maxHeight=Math.floor(best.height)+'px';img.loading='eager'});
 }
 function change(next){view=next;controls.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));document.getElementById('comparison').hidden=view!=='compare';for(const device of ['desktop','mobil'])document.getElementById('gallery-'+device).hidden=view!==device;document.body.classList.toggle('gallery-mode',view!=='compare');scrollTo(0,0);fit();}
 controls.forEach(button=>button.addEventListener('click',()=>change(button.dataset.view)));
 const resized=()=>{document.documentElement.style.setProperty('--toolbar-height',document.querySelector('.toolbar').getBoundingClientRect().height+'px');fit()};new ResizeObserver(resized).observe(document.querySelector('.toolbar'));addEventListener('resize',resized);resized();
})();

(()=>{
 const comparison=document.getElementById('comparison'),desktop=document.getElementById('show-desktop'),mobil=document.getElementById('show-mobil');
 function update(){
  for(const device of ['desktop','mobil']){const visible=device==='desktop'?desktop.checked:mobil.checked;comparison.querySelectorAll(`figure[data-device="${device}"]`).forEach(figure=>figure.hidden=!visible);}
  comparison.classList.toggle('only-desktop',desktop.checked&&!mobil.checked);
  comparison.classList.toggle('only-mobil',mobil.checked&&!desktop.checked);
  comparison.classList.toggle('no-devices',!desktop.checked&&!mobil.checked);
  document.getElementById('comparison-empty').hidden=desktop.checked||mobil.checked;
  document.getElementById('section-choice').disabled=!desktop.checked&&!mobil.checked;
  comparison.querySelectorAll('.screen-scroll').forEach(row=>row.scrollLeft=0);
 }
 desktop.addEventListener('change',update);mobil.addEventListener('change',update);update();
})();
