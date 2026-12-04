/* Local, opt-in diagnostic only. No requests, storage or layout correction. */
(async () => {
  'use strict';
  if (new URLSearchParams(location.search).get('viewport') !== '1') return;
  const style = document.createElement('link');
  style.rel = 'stylesheet';style.href = './viewport-check.css';
  const loaded = new Promise(resolve => {style.onload = () => resolve(true);style.onerror = () => resolve(false);});
  document.head.append(style);
  if (!await loaded) {style.remove();return;}
  const probes = document.createElement('div');
  probes.setAttribute('aria-hidden', 'true');
  probes.className = 'viewport-probes';
  const units = {};
  for (const unit of ['vh', 'svh', 'lvh', 'dvh']) {
    const probe = document.createElement('div');
    probe.className = 'probe-' + unit;
    probes.append(probe);
    units[unit] = probe;
  }
  const safe = document.createElement('div');
  safe.className = 'probe-safe';
  probes.append(safe);
  document.body.append(probes);

  const panel = document.createElement('aside');
  panel.id = 'viewport-check';
  panel.setAttribute('aria-label', 'Safari-Messwerte');
  const title = document.createElement('h2');
  title.textContent = 'Safari-Messwerte';
  const report = document.createElement('textarea');
  report.readOnly = true;
  report.setAttribute('aria-label', 'Messwerte zum Kopieren');
  report.spellcheck = false;
  const actions = document.createElement('div');
  actions.className = 'viewport-actions';
  function button(label, action) {
    const node = document.createElement('button');
    node.type = 'button';node.textContent = label;node.addEventListener('click', action);actions.append(node);
  }
  const round = value => Number.isFinite(value) ? Math.round(value * 100) / 100 : '—';
  function measure() {
    const hero = document.querySelector('#start').getBoundingClientRect();
    const header = document.querySelector('.mobile-header').getBoundingClientRect();
    const proof = document.querySelector('.hero-proof').getBoundingClientRect();
    const viewport = window.visualViewport;
    const insets = getComputedStyle(safe);
    report.value = [
      'CSS-Pixel · ' + new Date().toISOString(),
      'screen ' + screen.width + '×' + screen.height + '; avail ' + screen.availWidth + '×' + screen.availHeight,
      'inner ' + innerWidth + '×' + innerHeight + '; outer ' + outerWidth + '×' + outerHeight,
      'client ' + document.documentElement.clientWidth + '×' + document.documentElement.clientHeight,
      viewport ? 'visual ' + round(viewport.width) + '×' + round(viewport.height) + '; offsetTop ' + round(viewport.offsetTop) + '; scale ' + round(viewport.scale) : 'visual nicht verfügbar',
      Object.entries(units).map(([unit, probe]) => unit + ' ' + (CSS.supports('height', '100' + unit) ? round(probe.getBoundingClientRect().height) : 'nicht unterstützt')).join('; '),
      'safe top/right/bottom/left ' + ['Top', 'Right', 'Bottom', 'Left'].map(side => insets['padding' + side]).join('/'),
      'scrollY ' + round(scrollY) + '; dpr ' + devicePixelRatio,
      'header height ' + round(header.height),
      'hero top/bottom/height ' + [hero.top, hero.bottom, hero.height].map(round).join('/'),
      'hero documentBottom ' + round(hero.bottom + scrollY),
      'proof top ' + round(proof.top) + '; documentTop ' + round(proof.top + scrollY),
      'hero min-height ' + getComputedStyle(document.querySelector('#start')).minHeight
    ].join('\n');
  }
  button('Neu messen', measure);
  button('Text markieren', () => {report.focus({preventScroll:true});report.select();});
  button('Schließen', () => {panel.remove();probes.remove();style.remove();});
  panel.append(title, report, actions);document.body.append(panel);
  // A stable snapshot avoids disrupting selection or changing values while copying.
  document.fonts.ready.then(() => requestAnimationFrame(() => {if(panel.isConnected) measure();}));
})();
