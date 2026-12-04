(()=>{'use strict';
const $=s=>document.querySelector(s),header=$('.mobile-header'),bar=$('.action-bar'),calendar=$('#calendar-original'),returnLink=$('.return-planning');
// Keep enlarged text clear of the actual sticky controls.
const measureControls=()=>{document.documentElement.style.setProperty('--header-height',header.getBoundingClientRect().height+'px');document.documentElement.style.setProperty('--action-height',bar.getBoundingClientRect().height+'px')};
const controlSizes=new ResizeObserver(measureControls);controlSizes.observe(header);controlSizes.observe(bar);measureControls();
let returnFromPrice=false;
function markGroupRate(){
 const persons=Number(calendar.querySelector('input[role="spinbutton"]')?.value);
 let selected=null;
 document.querySelectorAll('[data-rate-min]').forEach(row=>{
  const matches=Number.isFinite(persons)&&persons>=Number(row.dataset.rateMin)&&persons<=Number(row.dataset.rateMax);
  row.classList.toggle('selected-rate',matches);
  row.querySelector('.rate-selection')?.remove();row.removeAttribute('aria-current');
  if(matches){selected=row;row.setAttribute('aria-current','true');const note=document.createElement('span');note.className='rate-selection';note.textContent=`Für ${persons} ${persons===1?'Person':'Personen'}`;(row.querySelector('th')||row).append(note)}
 });
 return selected;
}
function go(id,focus=true){const node=document.getElementById(id);if(!node)return;$('.menu').open=false;if(!node.hasAttribute('tabindex'))node.tabIndex=-1;node.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});if(focus)node.focus({preventScroll:true});history.replaceState(null,'','#'+id);if(id==='planung'){returnFromPrice=false;returnLink.hidden=true}}
document.addEventListener('click',e=>{const close=e.target.closest('[data-close-details]');if(close){const d=close.closest('details');d.open=false;d.querySelector('summary').focus();return}const a=e.target.closest('a[href^="#"]');if(a){const id=a.hash.slice(1);if(document.getElementById(id)){e.preventDefault();if(a.hasAttribute('data-price-return')){returnFromPrice=true;returnLink.hidden=false;const row=markGroupRate();if(row){$('.menu').open=false;row.tabIndex=-1;row.focus({preventScroll:true});row.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});history.replaceState(null,'','#preise');return}}go(id)}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.menu').open){$('.menu').open=false;$('.menu summary').focus()}});
const video=$('video'),videoButton=$('.video-toggle');videoButton.addEventListener('click',async()=>{if(!video.paused){video.pause();return}try{await video.play();video.hidden=false}catch{videoButton.textContent='Video erneut abspielen'}});video.addEventListener('play',()=>videoButton.textContent='Video pausieren');video.addEventListener('pause',()=>videoButton.textContent='Video abspielen');video.addEventListener('error',()=>{video.hidden=true;videoButton.textContent='Video erneut laden'});document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause()});
function updateBar(){
 const keyboard=document.activeElement?.matches('input,select,textarea');
 const visibleTask=id=>{const r=$(id).getBoundingClientRect();return r.top<innerHeight*.5&&r.bottom>header.getBoundingClientRect().bottom};
 const inPlan=visibleTask('#planung'),inInquiry=visibleTask('#anfrage');
 const hero=$('#start').getBoundingClientRect().bottom>innerHeight*.4;
 const hide=Boolean(keyboard||inPlan||inInquiry||hero||$('.menu').open);
 bar.classList.toggle('is-hidden',hide);bar.inert=hide;
 if(returnFromPrice)returnLink.hidden=Boolean(keyboard||inPlan||inInquiry);
}
$('.menu').addEventListener('toggle',updateBar);
addEventListener('scroll',updateBar,{passive:true});addEventListener('resize',updateBar);document.addEventListener('focusin',updateBar);document.addEventListener('focusout',()=>requestAnimationFrame(updateBar));window.visualViewport?.addEventListener('resize',updateBar);updateBar();
function scrollToTimes(){const target=calendar.querySelector('.mobile-slot-summary');if(target){target.focus({preventScroll:true});target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})}}
let pendingDay=null,scrollFrame=0;
function cancelPendingScroll(){pendingDay=null;cancelAnimationFrame(scrollFrame);scrollFrame=0}
// Capture intent before React updates aria-pressed during the same click.
calendar.addEventListener('click',e=>{const d=e.target.closest('button[data-calendar-cell]');if(d&&!d.disabled&&d.getAttribute('aria-pressed')!=='true'){cancelPendingScroll();pendingDay=d.dataset.calendarCell}},{capture:true});
addEventListener('wheel',cancelPendingScroll,{passive:true});addEventListener('touchmove',cancelPendingScroll,{passive:true});
document.addEventListener('keydown',e=>{if(['PageDown','PageUp','Home','End'].includes(e.key))cancelPendingScroll()});
document.addEventListener('click',e=>{if(e.target.closest('a,button')&&!e.target.closest('button[data-calendar-cell]'))cancelPendingScroll()},{capture:true});
const enhance=()=>{calendar.querySelectorAll('[title="Dieser Testtag ist ausgebucht."]').forEach(node=>{node.title='Dieser Tag ist ausgebucht.'});const summary=calendar.querySelector('.mobile-slot-summary');const selected=calendar.querySelector('.calendar-day[aria-pressed=true]');const ready=calendar.querySelector('[data-time-selector]')?.getAttribute('aria-busy')==='false';if(summary&&ready&&pendingDay&&selected?.dataset.calendarCell===pendingDay&&!scrollFrame){const day=pendingDay;scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;if(pendingDay!==day)return;pendingDay=null;scrollToTimes()})}
// Existing CSS modules hide labels on hover; expose them for touch, without changing component state.
document.querySelectorAll('#preferences-original input[name$="-movement"]').forEach(input=>{const label=input.closest('label');const caption=label?.lastElementChild;if(caption&&caption!==input.nextElementSibling)caption.setAttribute('data-movement-caption','')});
document.querySelectorAll('#preferences-original [data-language]').forEach(label=>{const face=label.querySelector('input+span');if(face){face.children[0]?.setAttribute('data-language-flag','');face.children[1]?.setAttribute('data-language-caption','')}});updateBar()};
new MutationObserver(enhance).observe(calendar,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-busy']});new MutationObserver(enhance).observe($('#preferences-original'),{childList:true,subtree:true});
document.addEventListener('calendar-return-date',()=>{const selected=calendar.querySelector('.calendar-day[aria-pressed=true]');selected?.focus({preventScroll:true});calendar.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})});document.addEventListener('calendar-return-times',()=>{if(calendar.querySelector('.mobile-slot-summary'))scrollToTimes();else go('planung')});
const form=$('.offer');form.noValidate=true;
const required=[['inquiry-name','Bitte euren Namen eingeben.'],['inquiry-company','Bitte eure Firma eingeben.'],['inquiry-email','Bitte eine gültige E-Mail-Adresse eingeben.']];
function validate(input,message){const valid=input.value.trim()!==''&&input.checkValidity();let error=document.getElementById(input.id+'-error');if(!valid){if(!error){error=document.createElement('p');error.id=input.id+'-error';error.className='field-error';input.after(error)}error.textContent=message;input.setAttribute('aria-invalid','true');input.setAttribute('aria-describedby',error.id)}else{error?.remove();input.removeAttribute('aria-invalid');input.removeAttribute('aria-describedby')}return valid}
form.addEventListener('submit',e=>{e.preventDefault();let first;for(const[id,message]of required){const input=document.getElementById(id);if(!validate(input,message)&&!first)first=input}if(first){$('#offer-feedback').textContent='Bitte die markierten Angaben ergänzen.';first.focus();return}$('#offer-feedback').textContent=''});for(const[id,message]of required)document.getElementById(id).addEventListener('input',e=>{if(e.target.hasAttribute('aria-invalid'))validate(e.target,message)});
if(location.hash)requestAnimationFrame(()=>go(location.hash.slice(1),false));
})();
