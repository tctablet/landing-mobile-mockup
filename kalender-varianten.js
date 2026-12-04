/* Isolated interaction studies. All availability is synthetic; no booking API. */
'use strict';
const app=document.querySelector('#app');
const variants={morph:{title:'Monat wird Woche',description:'Deine Idee: Tag wählen, Monat einklappen, Uhrzeit wählen.'},monat:{title:'Monat + Zeiten',description:'Der Monat bleibt sichtbar. Mehr Überblick, mehr Scrollen.'},tage:{title:'Tagesleiste',description:'Kurze Tageswahl. Der Monat öffnet sich bei Bedarf.'},agenda:{title:'Terminliste',description:'Datum und Zeit zusammen wählen. Ideal, wenn ihr flexibel seid.'}};
const variant=new URLSearchParams(location.search).get('variante');
const icon=(name)=>`<svg aria-hidden="true" viewBox="0 0 24 24">${{left:'<path d="m14 6-6 6 6 6"/>',right:'<path d="m10 6 6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18"/>',check:'<path d="m5 12 4 4L19 6"/>'}[name]}</svg>`;
if(!variants[variant]){
 app.className='comparison has-morph';
 app.innerHTML=`<header><h1>Vier mobile Kalender</h1><p>Bedienbare Entwürfe · 390 × 740 · Beispieldaten</p></header><div class="versions">${Object.entries(variants).map(([key,v])=>`<section class="version"><div class="version-heading"><h2>${v.title}</h2><a href="?variante=${key}" target="_blank" rel="noopener">Einzeln öffnen</a></div><p>${v.description}</p><iframe src="?variante=${key}" title="${v.title} – bedienbarer mobiler Entwurf" width="390" height="740"></iframe></section>`).join('')}</div><details><summary>Recherche & Unterschiede</summary><div class="sources"><p><strong>Monat wird Woche:</strong> Philips Idee: zunächst nur der Monat. Nach der Tageswahl rückt die gewählte Woche nach oben; darunter erscheinen die Zeiten. Ein Klick auf die Wochenzeile öffnet den ganzen Monat zur Datumsauswahl.</p><p><strong>Monat + Zeiten:</strong> Der gesamte Monat bleibt stehen; die Zeiten darunter wechseln. Gut für einen konkreten Wunschtermin, benötigt mehr Höhe. Grundlage: <a href="https://help.acuityscheduling.com/hc/en-us/articles/16676870180237-Choosing-scheduler-templates" target="_blank" rel="noopener">Acuity: Monthly / Daily</a>.</p><p><strong>Tagesleiste:</strong> Mein Favorit für wenig Scrollen. Zeiten bleiben an ihrer Position; ein separater Monatsdialog ermöglicht größere Datumssprünge. Eigene Kombination aus <a href="https://help.simplybook.me/index.php?title=How_to_change_the_way_time_slots_are_shown/en" target="_blank" rel="noopener">SimplyBook.me: kompakter Datepicker</a> und Acuitys Tagesansicht.</p><p><strong>Terminliste:</strong> Zwei Tage mit ihren Zeiten sind direkt vergleichbar. Gut bei flexibler Terminwahl; schwächer für den Überblick über einen Monat. Grundlage: <a href="https://support.youcanbook.me/hc/en-us/articles/17321803685911-Optimised-Calendar-Layouts" target="_blank" rel="noopener">YouCanBookMe: Agenda</a>. Acuity zeigt mobil ebenfalls zwei Tage.</p><p><strong>Bewegung:</strong> Reservierte Inhaltsflächen, kurze Überblendungen und keine automatische Scrollnavigation bei der Auswahl. CSS orientiert an <a href="https://web.dev/articles/animations-guide" target="_blank" rel="noopener">web.dev: performante Animationen</a>; reduzierte Bewegung wird respektiert. Die konkreten Entwürfe und Übergänge sind eigene Team-Clash-Übertragungen.</p><p>Recherche vom 24.11.2026. Keine echten Verfügbarkeiten oder Buchungen. Die bestehende Landingpage bleibt unverändert.</p></div></details>`;
}else if(variant==='morph'){
 window.renderMorphCalendar(app);
}else{
 document.body.classList.add('single');
 document.title=`${variants[variant].title} · Team Clash`;
 const first=new Date(2026,10,26,12),last=new Date(2027,4,31,12);
 const fmt=new Intl.DateTimeFormat('de-DE',{weekday:'short',day:'numeric',month:'short'});
 const full=new Intl.DateTimeFormat('de-DE',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 const monthFmt=new Intl.DateTimeFormat('de-DE',{month:'long',year:'numeric'});
 const dayFmt=new Intl.DateTimeFormat('de-DE',{weekday:'short'});
 const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 const fromKey=k=>new Date(`${k}T12:00:00`);
 const add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12);
 const state={date:first,time:null,persons:12,start:first,month:new Date(2026,10,1,12),dialogMonth:new Date(2026,10,1,12)};
 let dialogOrigin=null;
 const dates=(start,n)=>Array.from({length:n},(_,i)=>add(start,i));
 function times(d){
  if(d<first||d>last||d.getDate()%7===0)return [];
  let values=d.getDate()%5===0?['13:30','18:00']:d.getDate()%3===0?['13:30','16:30','19:30']:['09:00','10:30','13:30','15:00','18:00','19:30'];
  if(state.persons>100)values=values.filter(t=>t==='18:00');else if(state.persons>70)values=values.filter(t=>t>='15:00');
  return values;
 }
 const arrows=(kind)=>`<div class="arrows"><button class="icon" data-action="prev-${kind}" aria-label="${kind==='month'?'Vorheriger Monat':'Vorherige Tage'}">${icon('left')}</button><button class="icon" data-action="next-${kind}" aria-label="${kind==='month'?'Nächster Monat':'Nächste Tage'}">${icon('right')}</button></div>`;
 app.className=`demo ${variant==='tage'?'strip':variant==='monat'?'month':'agenda'}`;
 app.innerHTML=`<div class="demo-top"><span class="wordmark">TEAM <span>CLASH</span></span><span>Entwurf · Beispieldaten</span></div><h1>Euer Termin.</h1><p class="facts">2,5 Stunden Gameshow in Hamburg</p><div class="group"><label for="persons">Personen</label><div class="stepper"><button class="icon" data-action="minus" aria-label="Eine Person weniger">${icon('minus')}</button><input id="persons" type="number" inputmode="numeric" min="4" max="120" step="1" value="12" aria-describedby="group-error"><button class="icon" data-action="plus" aria-label="Eine Person mehr">${icon('plus')}</button></div></div><p class="group-error" id="group-error" hidden>Bitte 4 bis 120 Personen eingeben.</p><section class="date-area" aria-label="Datum auswählen">${variant==='monat'?`<div class="picker-head"><strong id="month-name"></strong>${arrows('month')}</div><div id="calendar"></div>`:`<div class="picker-head"><button class="calendar-toggle" data-action="open-calendar" aria-haspopup="dialog">${icon('calendar')}<span id="period-label"></span></button>${arrows('days')}</div>${variant==='tage'?'<div class="date-strip" id="strip"></div>':'<div class="agenda-days" id="agenda"></div>'}`}</section>${variant!=='agenda'?'<section class="time-area" aria-label="Uhrzeit auswählen"><div class="times-head"><h2 id="times-title"></h2><span>Startzeit</span></div><div class="slots" id="times"></div></section>':''}<footer class="selection"><p id="selection-text" aria-live="polite"></p><button class="primary" id="continue" disabled>Termin übernehmen ${icon('right')}</button><p class="notice" id="notice" role="status"></p></footer><p class="sr" id="availability-status" aria-live="polite"></p><dialog id="date-dialog" aria-labelledby="dialog-title"><div class="dialog-title"><h2 id="dialog-title">Datum wählen</h2><button class="icon" data-action="close-calendar" aria-label="Kalender schließen">${icon('close')}</button></div><div class="picker-head"><strong id="dialog-month"></strong>${arrows('month')}</div><div id="dialog-calendar"></div><p class="dialog-hint">Beispieldaten bis Mai 2027</p></dialog>`;
 const el=id=>document.getElementById(id);
 const dialog=el('date-dialog');
 const validGroup=()=>el('persons').validity.valid&&el('persons').value!=='';
 function animate(node){node.classList.remove('change-content');void node.offsetWidth;node.classList.add('change-content');}
 function updatePressed(){
  app.querySelectorAll('[data-date]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.date===key(state.date))));
  app.querySelectorAll('[data-time]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.time===state.time&&b.dataset.slotDate===key(state.date))));
 }
 function summary(){
  const enabled=!!state.time&&validGroup();
  el('selection-text').innerHTML=enabled?`<strong>${fmt.format(state.date)}, ${state.time} Uhr</strong><br>${state.persons} Personen · 2,5 Stunden`:'Wählt euren Wunschtermin und eine Startzeit.';
  el('continue').disabled=!enabled;
  el('continue').innerHTML=`Termin übernehmen ${icon('right')}`;
  el('notice').textContent='';
  updatePressed();
 }
 function calendarMarkup(month){
  const offset=(month.getDay()+6)%7,count=new Date(month.getFullYear(),month.getMonth()+1,0).getDate();
  return `<div class="weekdays" aria-hidden="true">${['Mo','Di','Mi','Do','Fr','Sa','So'].map(x=>`<span>${x}</span>`).join('')}</div><div class="month-grid">${'<span></span>'.repeat(offset)}${Array.from({length:count},(_,i)=>{const d=add(month,i),available=times(d).length>0;return `<button class="day ${available?'':'unavailable'}" data-date="${key(d)}" aria-label="${full.format(d)}${available?'':', nicht verfügbar'}" aria-pressed="${key(d)===key(state.date)}" ${available?'':'disabled'}>${i+1}</button>`;}).join('')}</div><div class="legend"><span><i></i>Verfügbar</span><span class="off"><i></i><s>Tag</s> nicht verfügbar</span></div>`;
 }
 function renderMonth(inDialog=false){
  const month=inDialog?state.dialogMonth:state.month,container=el(inDialog?'dialog-calendar':'calendar');
  el(inDialog?'dialog-month':'month-name').textContent=monthFmt.format(month);
  container.innerHTML=calendarMarkup(month);
  const region=inDialog?dialog:app.querySelector('.date-area');
  region.querySelector('[data-action="prev-month"]').disabled=month.getFullYear()===2026&&month.getMonth()===10;
  region.querySelector('[data-action="next-month"]').disabled=month.getFullYear()===2027&&month.getMonth()===4;
 }
 function slotMarkup(d){return times(d).map(t=>`<button class="slot" data-time="${t}" data-slot-date="${key(d)}" aria-label="${fmt.format(d)}, ${t} Uhr" aria-pressed="false">${t}</button>`).join('')||'<p class="empty">Keine Zeiten frei. Wählt einen anderen Tag.</p>';}
 function renderTimes(){el('times-title').textContent=fmt.format(state.date);el('times').innerHTML=slotMarkup(state.date);animate(el('times'));}
 function renderDays(){
  el('period-label').textContent=monthFmt.format(state.start);
  const n=variant==='agenda'?2:5;
  if(variant==='tage')el('strip').innerHTML=dates(state.start,n).map(d=>{const available=times(d).length>0;return `<button class="date-chip" data-date="${key(d)}" aria-label="${full.format(d)}${available?'':', nicht verfügbar'}" aria-pressed="false" ${available?'':'disabled'}><span>${dayFmt.format(d)}</span><strong>${d.getDate()}</strong><small>${available?'frei':'voll'}</small></button>`;}).join('');
  else{el('agenda').innerHTML=dates(state.start,n).map(d=>`<section class="agenda-day"><header><h2>${fmt.format(d)}</h2><span>${times(d).length?'Startzeiten':'Ausgebucht'}</span></header><div class="slots">${slotMarkup(d)}</div></section>`).join('');animate(el('agenda'));}
  app.querySelector('[data-action="prev-days"]').disabled=state.start<=first;
  app.querySelector('[data-action="next-days"]').disabled=add(state.start,n)>last;
  updatePressed();
 }
 function chooseDate(d){
  if(key(d)!==key(state.date)){state.date=d;state.time=null;if(variant!=='agenda')renderTimes();}
  summary();
  el('availability-status').textContent=`${full.format(d)}: ${times(d).length} Startzeiten.`;
 }
 function closeDialog(){dialog.close();if(dialogOrigin)dialogOrigin.focus({preventScroll:true});}
 function setPersons(){
  const valid=validGroup();el('group-error').hidden=valid;el('persons').setAttribute('aria-invalid',String(!valid));
  if(!valid){summary();return;}
  state.persons=Number(el('persons').value);
  app.querySelector('[data-action="minus"]').disabled=state.persons<=4;app.querySelector('[data-action="plus"]').disabled=state.persons>=120;
  if(!times(state.date).includes(state.time))state.time=null;
  if(variant==='monat')renderMonth();else renderDays();
  if(variant!=='agenda')renderTimes();summary();
  el('availability-status').textContent=`Zeiten für ${state.persons} Personen aktualisiert.`;
 }
 el('persons').addEventListener('input',setPersons);
 app.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.date){
   const d=fromKey(b.dataset.date);chooseDate(d);
   if(dialog.contains(b)){state.start=d;renderDays();closeDialog();}
   return;
  }
  if(b.dataset.time){state.date=fromKey(b.dataset.slotDate);state.time=b.dataset.time;summary();return;}
  const action=b.dataset.action;
  if(action==='minus'||action==='plus'){const value=validGroup()?Number(el('persons').value):state.persons;el('persons').value=Math.min(120,Math.max(4,value+(action==='plus'?1:-1)));setPersons();}
  if(action==='open-calendar'){dialogOrigin=b;state.dialogMonth=new Date(state.date.getFullYear(),state.date.getMonth(),1,12);renderMonth(true);dialog.showModal();}
  if(action==='close-calendar')closeDialog();
  if(action==='prev-month'||action==='next-month'){
   const field=dialog.contains(b)?'dialogMonth':'month',m=state[field];state[field]=new Date(m.getFullYear(),m.getMonth()+(action==='next-month'?1:-1),1,12);renderMonth(dialog.contains(b));animate(el(dialog.contains(b)?'dialog-calendar':'calendar'));
  }
  if(action==='prev-days'||action==='next-days'){
   const n=variant==='agenda'?2:5;let d=add(state.start,action==='next-days'?n:-n);if(d<first)d=first;state.start=d;renderDays();
  }
  if(b.id==='continue'){el('notice').textContent='In diesem Entwurf ausgewählt. Es wurde nichts gebucht.';b.innerHTML=`Termin ausgewählt ${icon('check')}`;}
 });
 dialog.addEventListener('cancel',e=>{e.preventDefault();closeDialog();});
 if(variant==='monat')renderMonth();else renderDays();
 if(variant!=='agenda')renderTimes();summary();
}
