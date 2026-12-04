'use strict';
const views = ['a','b','both'];
function show(value) {
  const view = views.includes(value) ? value : 'a';
  document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
  document.querySelectorAll('[data-pane]').forEach(p => p.hidden = view !== 'both' && p.dataset.pane !== view);
  document.querySelector('#frames').classList.toggle('both', view === 'both');
  const u = new URL(location.href); u.searchParams.set('view', view); history.replaceState(null, '', u);
}
document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => show(b.dataset.view)));
document.querySelector('#width').addEventListener('change', e => document.querySelector('#frames').classList.toggle('mobile-width', e.target.value === 'mobile'));
show(new URLSearchParams(location.search).get('view'));
