"use strict";
function show(value){
 const view=['a','b','c'].includes(value)?value:'all';
 document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
 document.querySelectorAll('[data-variant]').forEach(s=>s.hidden=view!=='all'&&s.dataset.variant!==view);
 const url=new URL(location.href);url.searchParams.set('view',view);history.replaceState(null,'',url);
}
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.view)));
show(new URLSearchParams(location.search).get('view'));
