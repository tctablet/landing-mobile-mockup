
(()=>{const scope=document.getElementById('spielwelten');
'use strict';
const worlds = [...scope.querySelectorAll('.world')];
function openWorld(selected) {
  for (const world of worlds) {
    const open = world === selected;
    world.classList.toggle('is-open', open);
    world.querySelector('button').setAttribute('aria-expanded', String(open));
    world.querySelector('.world-detail').hidden = !open;
  }
}
worlds.forEach((world, index) => {
  const button = world.querySelector('button');
  button.addEventListener('click', () => openWorld(world));
  button.addEventListener('keydown', event => {
    let next;
    if (['ArrowRight', 'ArrowDown'].includes(event.key)) next = (index + 1) % worlds.length;
    if (['ArrowLeft', 'ArrowUp'].includes(event.key)) next = (index - 1 + worlds.length) % worlds.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = worlds.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    worlds[next].querySelector('button').focus();
    openWorld(worlds[next]);
  });
});

})();
// Local interactions; explicit booking actions open the existing booking page.
(()=>{
const bookingUrl='https://team-clash.com/booking?eventType=b2b';
// Capture the enabled calendar action before its local demonstration handler.
// Demo dates, availability and preferences must not become real booking input.
document.addEventListener('click',event=>{
 const booking=event.target.closest('[data-booking-href],#calendar-original [data-booking-reserve]');
 if(!booking||booking.disabled)return;
 event.preventDefault();event.stopImmediatePropagation();
 window.top.location.assign(booking.dataset.bookingHref||bookingUrl);
},true);
const go=id=>{const target=document.getElementById(id);if(!target)return;document.querySelectorAll('.site-header details[open]').forEach(n=>n.open=false);if(!target.hasAttribute('tabindex'))target.setAttribute('tabindex','-1');target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});target.focus({preventScroll:true});history.replaceState(null,'','#'+id)};
document.addEventListener('click',event=>{const preview=event.target.closest('[data-preview],[data-local-contact],a[data-target]');if(preview){event.preventDefault();return}const jump=event.target.closest('[data-jump]');if(jump){event.preventDefault();go(jump.dataset.jump);return}const a=event.target.closest('a[href^="#"]');if(a&&!a.hasAttribute('data-target')){const id=a.getAttribute('href').slice(1);if(document.getElementById(id)){event.preventDefault();go(id)}}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.site-header details[open]').forEach(n=>{n.open=false;n.querySelector('summary').focus()})});
const header=document.querySelector('.site-header'),hero=document.getElementById('start');
const onScroll=()=>{
 header.classList.toggle('is-scrolled',scrollY>64);
 const bounds=hero.getBoundingClientRect();
 header.classList.toggle('is-hero-visible',bounds.bottom>header.getBoundingClientRect().bottom&&bounds.top<innerHeight);
};
addEventListener('scroll',onScroll,{passive:true});
addEventListener('resize',onScroll,{passive:true});
new ResizeObserver(onScroll).observe(hero);
onScroll();
// Local visual build: prevent submission without adding production-unrelated notices.
document.querySelector('#angebot .offer').addEventListener('submit',event=>event.preventDefault());
// Keep expansion room outside the visible calendar, preserving its compact frame.
const calendarRoot=document.getElementById('calendar-original');
const planningReserve=document.querySelector('.planning-reserve');
const preferencesRoot=document.getElementById('preferences-original');
let reserveFrame=0;
let reserveKey='',reservedHeight=0;
const observedCalendarNodes=new WeakSet();
const scheduleReserve=()=>{if(!reserveFrame)reserveFrame=requestAnimationFrame(updateReserve)};
const calendarResize=new ResizeObserver(scheduleReserve);
function updateReserve(){
 reserveFrame=0;
 const panel=calendarRoot.querySelector('[data-booking-calendar-panel]');
 const preferences=preferencesRoot.querySelector('[data-event-preferences]');
 const reveal=calendarRoot.querySelector('.local-slot-reveal');
 if(!panel||!preferences||!reveal)return;
 const content=reveal.firstElementChild,grid=planningReserve.firstElementChild;
 for(const node of [panel,preferences,reveal,content])if(!observedCalendarNodes.has(node)){calendarResize.observe(node);observedCalendarNodes.add(node)}
 const base=panel.getBoundingClientRect().height-reveal.getBoundingClientRect().height;
 const right=preferences.getBoundingClientRect().height;
 // The local calendar offers nine standard slots and two labelled alternatives.
 const room=Math.max(19.625*parseFloat(getComputedStyle(reveal).fontSize),content.getBoundingClientRect().height);
 const stacked=matchMedia('(max-width:900px)').matches;
 if(stacked){planningReserve.style.minHeight='0px';reserveKey='';reservedHeight=0;return}
 const height=matchMedia('(min-width:1280px)').matches?Math.max(base,right)+room:Math.max(base+room,right);
 // React may briefly expose an intermediate flex size on reset. Keep the
 // established footprint until width/text scale changes, rather than shrinking it.
 const key=grid.clientWidth+'/'+getComputedStyle(reveal).fontSize+'/'+innerWidth;
 reservedHeight=key===reserveKey?Math.max(reservedHeight,grid.getBoundingClientRect().height):height;reserveKey=key;
 const value=Math.ceil(reservedHeight)+'px';
 if(planningReserve.style.minHeight!==value)planningReserve.style.minHeight=value;
}
new MutationObserver(scheduleReserve).observe(calendarRoot,{childList:true,subtree:true});
addEventListener('resize',scheduleReserve,{passive:true});
document.fonts.ready.then(()=>{reserveKey='';scheduleReserve()});scheduleReserve();

// One scroll per deliberate new day selection; background refreshes never scroll.
let dayScrollFrame=0;
function cancelDayScroll(){cancelAnimationFrame(dayScrollFrame);dayScrollFrame=0}
for(const eventName of ['wheel','touchstart','pointerdown','keydown'])addEventListener(eventName,cancelDayScroll,{capture:true,passive:true});
calendarRoot.addEventListener('click',event=>{
 if(event.target.closest('[data-booking-reserve]')){event.stopPropagation();return}
 const day=event.target.closest('[data-calendar-cell]');
 if(!day||day.disabled||day.getAttribute('aria-pressed')==='true')return;
 cancelDayScroll();
 const date=day.getAttribute('data-calendar-cell'),started=performance.now(),startY=scrollY;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const duration=900; // 600ms × 1.5, requested during local review.
 let previous=started,smoothedTarget=null;
 const scrollFrame=now=>{
  dayScrollFrame=0;
  const selected=calendarRoot.querySelector('.calendar-day[aria-pressed="true"]');
  const times=calendarRoot.querySelector('[data-time-selector]');
  if(selected?.getAttribute('data-calendar-cell')!==date||!times){if(now-started<600)dayScrollFrame=requestAnimationFrame(scrollFrame);return}
  const panel=calendarRoot.querySelector('[data-booking-calendar-panel]');
  if(!panel)return;
  const viewport=window.visualViewport;
  const top=Math.max(header.getBoundingClientRect().bottom,viewport?.offsetTop||0)+24;
  const target=matchMedia('(max-width:900px)').matches?calendarRoot.querySelector('.mobile-slot-summary')||times:panel;
  const destination=Math.max(0,scrollY+target.getBoundingClientRect().top-top);
  const dt=now-previous;previous=now;
  smoothedTarget=reduced||smoothedTarget===null?destination:smoothedTarget+(destination-smoothedTarget)*(1-Math.exp(-dt/60));
  const progress=reduced?1:Math.min(1,(now-started)/duration);
  const eased=progress<.5?4*progress**3:1-(-2*progress+2)**3/2;
  window.scrollTo({top:startY+(smoothedTarget-startY)*eased,left:scrollX,behavior:'instant'});
  if(now-started<duration)dayScrollFrame=requestAnimationFrame(scrollFrame);
 };
 dayScrollFrame=requestAnimationFrame(scrollFrame);
},true);
// Return paths retain both the calendar selection and optional preferences.
function returnToCalendar(toDate){
 cancelDayScroll();
 const selected=calendarRoot.querySelector('.calendar-day[aria-pressed="true"]');
 const panel=calendarRoot.querySelector('[data-booking-calendar-panel]');
 const target=toDate?panel:calendarRoot.querySelector('.mobile-slot-summary')||panel;
 if(!target)return;
 const focus=toDate?selected||panel:calendarRoot.querySelector('[data-time-slot][aria-pressed="true"]')||target;
 if(!focus.hasAttribute('tabindex'))focus.setAttribute('tabindex','-1');
 focus.focus({preventScroll:true});
 window.scrollTo({top:scrollY+target.getBoundingClientRect().top-header.getBoundingClientRect().bottom-24,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
document.addEventListener('calendar-return-date',()=>returnToCalendar(true));
document.addEventListener('calendar-return-times',()=>returnToCalendar(false));
const video=document.querySelector('#start video'),control=document.querySelector('.video-toggle');
// WebKit can ignore media conditions on video sources; select explicitly before play.
const videoWidth=matchMedia('(max-width: 700px)');
const chooseVideo=()=>{const sources=video.querySelectorAll('source');const src=sources[videoWidth.matches?0:1].src;if(video.src!==src){const wasPlaying=!video.paused;video.src=src;video.poster=videoWidth.matches?'./gesamt-media/videos/hero-poster-mobile-v1.webp':'./gesamt-media/videos/hero-poster-desktop-v1.webp';video.load();if(wasPlaying)video.play().catch(()=>{})}};
chooseVideo();videoWidth.addEventListener('change',chooseVideo);
const update=()=>{control.textContent=video.paused?'Video abspielen':'Video pausieren';control.setAttribute('aria-label',video.paused?'Hintergrundvideo abspielen':'Hintergrundvideo pausieren')};
video.addEventListener('play',update);video.addEventListener('pause',update);video.addEventListener('error',()=>{control.textContent='Video erneut laden'});
control.addEventListener('click',()=>{if(video.error)video.load();if(video.paused)video.play().catch(()=>{control.textContent='Video abspielen'});else video.pause()});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)video.play().catch(update);
document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause()});
})();
/* Screen04 r101 integration */
(()=>{
 const split=document.querySelector('#screen04-integrated .drink-split');if(!split)return;
 const panel=split.closest('.beverage-column'),title=panel.querySelector('.panel-heading h2'),offer=panel.querySelector('.offer-yellow');
 let frame=0;
 const measure=()=>{
  frame=0;
  if(matchMedia('(max-width:1000px)').matches){split.style.removeProperty('--drink-top-space');split.style.removeProperty('--drink-full-height');return}
  const rect=split.getBoundingClientRect(),box=offer.getBoundingClientRect();
  const gap=Math.max(0,box.top-title.getBoundingClientRect().bottom-(rect.top-box.bottom))+'px';
  if(split.style.getPropertyValue('--drink-top-space')!==gap)split.style.setProperty('--drink-top-space',gap);
  const height=rect.height+'px';if(split.style.getPropertyValue('--drink-full-height')!==height)split.style.setProperty('--drink-full-height',height);
 };
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(measure)};
 const observer=new ResizeObserver(schedule);for(const el of [split,title,offer])observer.observe(el);
 document.fonts.ready.then(schedule);addEventListener('resize',schedule,{passive:true});schedule();
})();
