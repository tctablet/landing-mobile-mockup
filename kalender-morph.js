/* Standalone fourth study: a persistent month grid folds into its chosen week. */
window.renderMorphCalendar=function(app,options){
 'use strict';
 const {embedded=false}=options||{};
 const first=new Date(2026,10,26,12),last=new Date(2027,4,31,12);
 const state={month:new Date(2026,10,1,12),date:null,time:null,persons:12,compact:false};
 const add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12);
 const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 const full=new Intl.DateTimeFormat('de-DE',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 const short=new Intl.DateTimeFormat('de-DE',{weekday:'short',day:'numeric',month:'short'});
 const monthName=new Intl.DateTimeFormat('de-DE',{month:'long',year:'numeric'});
 const icon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24">${{left:'<path d="m14 6-6 6 6 6"/>',right:'<path d="m10 6 6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',edit:'<path d="m15 5 4 4M4 20l4-1L20 7a2.8 2.8 0 0 0-4-4L4 15l-1 6Z"/>',check:'<path d="m5 12 4 4L19 6"/>'}[name]}</svg>`;
 function times(d){if(!d||d<first||d>last||d.getDate()%7===0)return [];let v=d.getDate()%5===0?['13:30','18:00']:d.getDate()%3===0?['13:30','16:30','19:30']:['09:00','10:30','13:30','15:00','18:00','19:30'];return state.persons>100?v.filter(t=>t==='18:00'):state.persons>70?v.filter(t=>t>='15:00'):v;}
 app.className=embedded?'morph mobile-morph':'demo morph';
 if(!embedded){document.body.classList.add('single');document.title='Monat wird Woche · Team Clash';}
 app.innerHTML=`<div class="demo-top"><span class="wordmark">TEAM <span>CLASH</span></span><span>Entwurf · Beispieldaten</span></div><h1>Euer Termin.</h1><p class="facts">2,5 Stunden Gameshow in Hamburg</p><div class="group"><label for="m-persons">Personen</label><div class="stepper"><button class="icon" data-m-action="minus" aria-label="Eine Person weniger">${icon('minus')}</button><input id="m-persons" type="number" inputmode="numeric" min="4" max="120" step="1" value="12" aria-describedby="m-group-error"><button class="icon" data-m-action="plus" aria-label="Eine Person mehr">${icon('plus')}</button></div></div><p id="m-group-error" class="group-error" hidden>Bitte 4 bis 120 Personen eingeben.</p><section class="morph-stage" aria-label="Termin auswählen"><div class="picker-head"><strong id="m-month-name"></strong><div class="arrows" id="m-month-nav"><button class="icon" data-m-action="prev" aria-label="Vorheriger Monat">${icon('left')}</button><button class="icon" data-m-action="next" aria-label="Nächster Monat">${icon('right')}</button></div></div><div class="weekdays" aria-hidden="true">${['Mo','Di','Mi','Do','Fr','Sa','So'].map(x=>`<span>${x}</span>`).join('')}</div><div id="m-calendar" class="morph-rows"></div><div class="legend" id="m-legend"><span><i></i>Viele Zeiten</span><span class="limited"><i></i>Wenige Zeiten</span><span class="off"><i></i>Ausgebucht</span></div><button id="m-week" class="morph-week-open" aria-expanded="false" aria-controls="m-calendar" tabindex="-1" inert><span>${icon('edit')}</span></button><section class="morph-times" id="m-times-area" aria-label="Uhrzeit auswählen" inert aria-hidden="true"><div class="times-head"><h2 id="m-times-title"></h2><span>Startzeit</span></div><div class="slots" id="m-times"></div></section></section><footer id="m-selection" class="selection" inert aria-hidden="true"><p id="m-summary" aria-live="polite">Wählt eine Startzeit.</p><button class="primary" id="m-continue" disabled>Termin übernehmen ${icon('right')}</button><p class="notice" id="m-notice" role="status"></p></footer><p id="m-status" class="sr" aria-live="polite"></p>`;
 const el=id=>app.querySelector('#m-'+id);
 if(embedded){
  app.querySelector('.demo-top').remove();
  el('summary').classList.add('sr');
  app.querySelector('h1').remove();app.querySelector('.facts').remove();
  app.querySelector('.group').insertAdjacentHTML('afterend','<p class="m-group-hint">Bis 5 Tage vorher kostenlos anpassen.</p>');
  app.insertAdjacentHTML('afterbegin',`<button class="m-reset icon" data-m-action="reset" aria-label="Terminauswahl aufheben" hidden><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button>`);
 }
 const stage=app.querySelector('.morph-stage');
 const groupValid=()=>el('persons').validity.valid&&el('persons').value!=='';
 function soften(...nodes){
  for(const node of nodes){node.classList.remove('m-soft-change');void node.offsetWidth;node.classList.add('m-soft-change');}
 }

 function paintDays(){
  app.querySelectorAll('[data-m-date]').forEach(b=>{
   const d=new Date(b.dataset.mDate+'T12:00:00'),outside=d.getMonth()!==state.month.getMonth(),available=times(d).length>0&&!outside;
   b.dataset.state=outside?'outside':d<first?'past':!available?'booked':times(d).length<=2?'limited':'available';
   b.disabled=!available;b.classList.toggle('outside',outside);b.classList.toggle('unavailable',!available);
   b.setAttribute('aria-pressed',String(!!state.date&&key(d)===key(state.date)));
   b.setAttribute('aria-label',`${full.format(d)}${available?(times(d).length<=2?', wenige Zeiten':', viele Zeiten'):', nicht verfügbar'}`);
  });
  app.querySelectorAll('.morph-row').forEach(row=>row.classList.toggle('chosen',!!row.querySelector('[aria-pressed="true"]')));
 }
 function renderMonth(){
  el('month-name').textContent=monthName.format(state.month);
  const start=add(state.month,-((state.month.getDay()+6)%7));
  el('calendar').innerHTML=Array.from({length:6},(_,row)=>`<div class="morph-row" data-row="${row}">${Array.from({length:7},(_,col)=>{const d=add(start,row*7+col);return `<button class="day" data-m-date="${key(d)}">${d.getDate()}</button>`;}).join('')}</div>`).join('');
  app.querySelector('[data-m-action=prev]').disabled=state.month.getFullYear()===2026&&state.month.getMonth()===10;
  app.querySelector('[data-m-action=next]').disabled=state.month.getFullYear()===2027&&state.month.getMonth()===4;
  paintDays();
 }
 function renderTimes(){
  el('times-title').textContent=state.date?short.format(state.date):'';
  const available=times(state.date);
  const starts=['09:00','10:30','12:00','13:30','15:00','16:30','18:00','19:30','21:00'];
  // Explicit demo of the original per-slot limited flag; never inferred live availability.
  el('times').innerHTML=state.date?starts.map(t=>{
   const bookable=available.includes(t),limited=bookable&&(available.length<=2||state.persons>60||t==='18:00');
   return `<button class="slot" data-m-time="${t}" data-time-state="${limited?'limited':bookable?'available':'unavailable'}" aria-pressed="false" aria-label="${short.format(state.date)}, ${t} Uhr${limited?', Letzte Plätze':bookable?', verfügbar':', ausgebucht'}" ${bookable?'':'disabled'}><span>${t}</span>${limited?'<span class="m-last-places">Letzte Plätze</span>':''}</button>`;
  }).join('')+(available.length?'':'<p class="empty">Keine Zeiten für diese Gruppe. Bitte ein anderes Datum wählen.</p>'):'';
 }
 function summary(){
  if(embedded)app.querySelector('.m-reset').hidden=!state.date;
  app.querySelectorAll('[data-m-time]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mTime===state.time)));
  const valid=!!state.time&&groupValid()&&times(state.date).includes(state.time);el('continue').disabled=!valid;
  const copy=valid?`<strong>${short.format(state.date)}, ${state.time} Uhr</strong><br>${state.persons} Personen · 2,5 Stunden`:'Wählt eine Startzeit.';
  if(el('summary').innerHTML!==copy){el('summary').innerHTML=copy;if(state.compact)soften(el('summary'));}
  el('continue').innerHTML=`Termin übernehmen ${icon('right')}`;el('notice').textContent='';
 }
 function view(compact,keyboard=false){
  state.compact=compact;
  app.classList.toggle('keyboard-change',keyboard);
  const selected=app.querySelector('[data-m-date][aria-pressed=true]');
  const row=selected?Number(selected.parentElement.dataset.row):0;
  stage.dataset.row=String(row);
  const week=el('week');
  // Change accessibility immediately; CSS transitions can reverse without timers.
  week.inert=!compact;week.tabIndex=compact?0:-1;week.setAttribute('aria-expanded',String(!compact));
  week.setAttribute('aria-label',`${state.date?full.format(state.date)+'. ':''}Datum ändern, Monatskalender öffnen`);
  el('calendar').inert=compact;el('calendar').setAttribute('aria-hidden',String(compact));
  el('month-nav').inert=compact;el('month-nav').setAttribute('aria-hidden',String(compact));
  el('legend').setAttribute('aria-hidden',String(compact));
  el('times-area').inert=!compact;el('times-area').setAttribute('aria-hidden',String(!compact));
  el('selection').inert=!compact;el('selection').setAttribute('aria-hidden',String(!compact));
  app.classList.toggle('is-compact',compact);
  if(compact)week.focus({preventScroll:true});else selected?.focus({preventScroll:true});
 }
 function chooseDate(b,keyboard){
  const d=new Date(b.dataset.mDate+'T12:00:00');
  if(!state.date||key(d)!==key(state.date))state.time=null;
  state.date=d;paintDays();renderTimes();summary();view(true,keyboard);
  el('status').textContent=`${full.format(d)} gewählt. ${times(d).length} Startzeiten. Datum ändern klappt den Monat wieder auf.`;
 }
 function persons(){
  const valid=groupValid();el('group-error').hidden=valid;el('persons').setAttribute('aria-invalid',String(!valid));
  if(!valid){soften(el('group-error'));summary();return;}
  state.persons=Number(el('persons').value);app.querySelector('[data-m-action=minus]').disabled=state.persons<=4;app.querySelector('[data-m-action=plus]').disabled=state.persons>=120;
  if(!times(state.date).includes(state.time))state.time=null;
  paintDays();renderTimes();summary();soften(el('times'),el('calendar'));el('status').textContent=`Zeiten für ${state.persons} Personen aktualisiert.`;
 }
 el('persons').addEventListener('input',persons);
 app.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.mDate){if(!state.compact)chooseDate(b,e.detail===0);return;}
  if(b.id==='m-week'){if(state.compact)view(false,e.detail===0);return;}
  if(b.dataset.mTime){state.time=b.dataset.mTime;summary();return;}
  const action=b.dataset.mAction;
  if(action==='reset'){state.date=null;state.time=null;renderMonth();renderTimes();summary();view(false,e.detail===0);el('status').textContent='Terminauswahl aufgehoben.';el('persons').focus({preventScroll:true});return;}
  if(action==='next'||action==='prev'){const m=state.month;state.month=new Date(m.getFullYear(),m.getMonth()+(action==='next'?1:-1),1,12);renderMonth();soften(el('calendar'),el('month-name'));}
  if(action==='minus'||action==='plus'){el('persons').value=Math.min(120,Math.max(4,(groupValid()?Number(el('persons').value):state.persons)+(action==='plus'?1:-1)));persons();}
  if(b.id==='m-continue'){el('notice').textContent='In diesem Entwurf ausgewählt. Es wurde nichts gebucht.';b.innerHTML=`Termin ausgewählt ${icon('check')}`;soften(el('notice'));}
 });
 const measureTimes=()=>stage.style.setProperty('--morph-times-height',`${el('times-area').offsetHeight}px`);
 const timesObserver=new ResizeObserver(measureTimes);timesObserver.observe(el('times-area'));
 renderMonth();summary();measureTimes();
 return {focusSelection(){(state.compact?el('week'):el('persons')).focus({preventScroll:true})}};
};
