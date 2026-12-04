(()=>{'use strict';
const $=s=>document.querySelector(s),header=$('.mobile-header'),bar=$('.action-bar'),calendar=$('#calendar-mobile');
const morph=window.renderMorphCalendar(calendar,{embedded:true});
// Keep enlarged text clear of the actual sticky controls.
const measureControls=()=>{document.documentElement.style.setProperty('--header-height',header.getBoundingClientRect().height+'px');document.documentElement.style.setProperty('--action-height',bar.getBoundingClientRect().height+'px')};
const controlSizes=new ResizeObserver(measureControls);controlSizes.observe(header);controlSizes.observe(bar);measureControls();
function go(id,focus=true){const node=document.getElementById(id);if(!node)return;const faq=node.closest('.faq-item');if(faq)faq.open=true;$('.menu').open=false;syncMenu();if(!node.hasAttribute('tabindex'))node.tabIndex=-1;node.scrollIntoView({behavior:'auto',block:'start'});if(focus)node.focus({preventScroll:true});history.replaceState(null,'','#'+id)}
document.addEventListener('click',e=>{const close=e.target.closest('[data-close-details]');if(close){const d=close.closest('details');d.open=false;d.querySelector('summary').focus();return}const a=e.target.closest('a[href^="#"]');if(a){const id=a.hash.slice(1);if(document.getElementById(id)){e.preventDefault();go(id)}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.menu').open){$('.menu').open=false;syncMenu();$('.menu summary').focus()}});
const video=$('.hero-media video'),heroMedia=$('.hero-media');
const motion=matchMedia('(prefers-reduced-motion: reduce)'),connection=navigator.connection;
let heroVisible=false,videoFailed=false;
const shouldPlay=()=>heroVisible&&!document.hidden&&!motion.matches&&!connection?.saveData&&!videoFailed;
function syncVideo(){
 if(!shouldPlay()){video.pause();video.hidden=true;return}
 video.play().catch(()=>{videoFailed=true;video.hidden=true});
}
video.addEventListener('playing',()=>{if(shouldPlay())video.hidden=false;else syncVideo()});
video.addEventListener('error',()=>{videoFailed=true;video.hidden=true});
new IntersectionObserver(entries=>{heroVisible=entries[0].isIntersecting;syncVideo()},{threshold:0}).observe(heroMedia);
document.addEventListener('visibilitychange',syncVideo);motion.addEventListener('change',syncVideo);connection?.addEventListener('change',syncVideo);

function updateBar(){
 const keyboard=document.activeElement?.matches('input,select,textarea');
 const visibleTask=id=>{const r=$(id).getBoundingClientRect();return r.top<innerHeight*.5&&r.bottom>header.getBoundingClientRect().bottom};
 const inPlan=visibleTask('#planung'),inInquiry=visibleTask('#anfrage'),inPrices=visibleTask('#preise');
 const hero=$('#start').getBoundingClientRect().bottom>innerHeight*.4;
 const hide=Boolean(keyboard||inPlan||inInquiry||inPrices||hero||$('.menu').open);
 bar.classList.toggle('is-hidden',hide);bar.inert=hide;
}
function syncMenu(){const menu=$('.menu');menu.querySelector('nav').inert=!menu.open;menu.querySelector('summary').setAttribute('aria-label',menu.open?'Menü schließen':'Menü öffnen');updateBar()}
$('.menu').addEventListener('toggle',syncMenu);syncMenu();
// Closing content stays painted briefly for CSS, but stops accepting focus immediately.
document.querySelectorAll('main details').forEach(details=>{
 const sync=()=>{if(!details.open&&[...details.children].some(child=>child.tagName!=='SUMMARY'&&child.contains(document.activeElement)))details.querySelector('summary').focus({preventScroll:true});for(const child of details.children)if(child.tagName!=='SUMMARY')child.inert=!details.open};
 details.addEventListener('toggle',sync);sync();
});
addEventListener('scroll',updateBar,{passive:true});addEventListener('resize',updateBar);document.addEventListener('focusin',updateBar);document.addEventListener('focusout',()=>requestAnimationFrame(updateBar));window.visualViewport?.addEventListener('resize',updateBar);updateBar();
// Preferences keep their own React state; the calendar owns its local selection.
const enhancePreferences=()=>{
 document.querySelectorAll('#preferences-original input[name$="-movement"]').forEach(input=>{const caption=input.closest('label')?.lastElementChild;if(caption&&caption!==input.nextElementSibling)caption.setAttribute('data-movement-caption','')});
 document.querySelectorAll('#preferences-original [data-language]').forEach(label=>{const face=label.querySelector('input+span');if(face){face.children[0]?.setAttribute('data-language-flag','');face.children[1]?.setAttribute('data-language-caption','')}});
 updateBar();
};
new MutationObserver(enhancePreferences).observe($('#preferences-original'),{childList:true,subtree:true});enhancePreferences();
const form=$('.offer');form.noValidate=true;
const required=[['inquiry-name','Bitte euren Namen eingeben.'],['inquiry-company','Bitte eure Firma eingeben.'],['inquiry-email','Bitte eine gültige E-Mail-Adresse eingeben.']];
function validate(input,message){const valid=input.value.trim()!==''&&input.checkValidity();let error=document.getElementById(input.id+'-error');if(!valid){if(!error){error=document.createElement('p');error.id=input.id+'-error';error.className='field-error';input.after(error)}error.textContent=message;input.setAttribute('aria-invalid','true');input.setAttribute('aria-describedby',error.id)}else{error?.remove();input.removeAttribute('aria-invalid');input.removeAttribute('aria-describedby')}return valid}
form.addEventListener('submit',e=>{e.preventDefault();let first;for(const[id,message]of required){const input=document.getElementById(id);if(!validate(input,message)&&!first)first=input}if(first){$('#offer-feedback').textContent='Bitte die markierten Angaben ergänzen.';first.focus();return}$('#offer-feedback').textContent=''});for(const[id,message]of required)document.getElementById(id).addEventListener('input',e=>{if(e.target.hasAttribute('aria-invalid'))validate(e.target,message)});
if(location.hash)requestAnimationFrame(()=>go(location.hash.slice(1),false));
})();

// CSS moves the logos. JS only hands position between autoplay and native scrolling.
(()=>{'use strict';
 const slider=document.querySelector('.customer-slider');if(!slider)return;
 const viewport=slider.querySelector('.logo-viewport'),track=slider.querySelector('.logo-track'),set=slider.querySelector('.logo-set');
 const duplicate=set.cloneNode(true);duplicate.setAttribute('aria-hidden','true');duplicate.inert=true;duplicate.querySelectorAll('img').forEach(img=>img.alt='');track.append(duplicate);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const speed=32,span=()=>set.getBoundingClientRect().width;
 track.style.setProperty('--logo-duration',`${span()/speed}s`);
 slider.dataset.ready='true';
 let hovered=false,visible=false,manual=false;
 function enterManual(){
  if(manual)return;
  const transform=getComputedStyle(track).transform;
  const offset=viewport.scrollLeft-(transform==='none'?0:new DOMMatrixReadOnly(transform).m41);
  manual=true;slider.dataset.manual='true';
  viewport.scrollLeft=span()?offset%span():0;
 }
 function sync(){
  const interacting=reduced.matches||hovered||slider.contains(document.activeElement);
  if(interacting)enterManual();
  else if(manual){
   const offset=span()?viewport.scrollLeft%span():0;
   track.style.setProperty('--logo-delay',`${-offset/speed}s`);
   viewport.scrollLeft=0;manual=false;slider.dataset.manual='false';
  }
  slider.dataset.running=String(!interacting&&visible&&!document.hidden);
 }
 function pause(){enterManual();viewport.focus({preventScroll:true});sync()}
 for(const event of ['pointerdown','wheel'])viewport.addEventListener(event,pause,{passive:true});
 slider.addEventListener('focusin',sync);slider.addEventListener('focusout',()=>queueMicrotask(sync));
 slider.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;sync()}});
 slider.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hovered=false;sync()}});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:0}).observe(viewport);
 document.addEventListener('visibilitychange',sync);
 reduced.addEventListener('change',sync);
 sync();
})();
