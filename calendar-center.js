/* Only the embedded calendar in the assembled mobile draft gets tap-to-center. */
(() => {
  'use strict';
  if (!document.body.hasAttribute('data-mobile-assembled')) return;
  const calendar = document.getElementById('calendar-mobile');
  const header = document.querySelector('.mobile-header');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!calendar || !header) return;
  let pending = 0;
  // The selection footer is only visible in the week view; in the month view it takes no space.
  // Its open height is measured so CSS can animate between 0 and the real height.
  const footer = calendar.querySelector('#m-selection');
  const openHeight = () => {
    if (!footer) return 0;
    const cs = getComputedStyle(footer);
    const top = footer.getBoundingClientRect().top + parseFloat(cs.borderTopWidth) + parseFloat(cs.paddingTop);
    let bottom = top;
    for (const child of footer.children) {
      const childStyle = getComputedStyle(child);
      if (childStyle.position === 'absolute' || !child.getClientRects().length) continue;
      bottom = Math.max(bottom, child.getBoundingClientRect().bottom + parseFloat(childStyle.marginBottom));
    }
    const num = name => parseFloat(cs.getPropertyValue(name)) || 0;
    return Math.ceil(bottom - top + num('--m-sel-pad') + num('--m-sel-line') + parseFloat(cs.paddingBottom));
  };
  const measureFooter = () => { if (footer) footer.style.setProperty('--m-selection-h', openHeight() + 'px'); measureStage(); };
  // Stage heights for month and week view, measured so the whole panel keeps one height while CSS animates.
  const stage = calendar.querySelector('.morph-stage');
  const legend = calendar.querySelector('#m-legend');
  const times = calendar.querySelector('#m-times-area');
  function measureStage() {
    if (!stage || !legend || !times) return;
    const month = legend.offsetTop + legend.offsetHeight + (parseFloat(getComputedStyle(legend).marginBottom) || 0);
    const week = times.offsetTop + times.offsetHeight + 8;
    // Same panel height in both views: the week view also shows the footer, so the month view
    // takes the larger of both totals and the week stage gives up exactly the footer's share.
    let footerOpen = 0;
    if (footer) {
      const fs = getComputedStyle(footer);
      footerOpen = (parseFloat(footer.style.getPropertyValue('--m-selection-h')) || 0) + (parseFloat(fs.getPropertyValue('--m-sel-gap')) || 0);
    }
    const total = Math.ceil(Math.max(month, week + footerOpen));
    stage.style.setProperty('--stage-month', total + 'px');
    stage.style.setProperty('--stage-week', (total - footerOpen) + 'px');
  }
  if (stage && legend && times) {
    const observer = new ResizeObserver(measureStage);
    for (const node of [legend, times, calendar.querySelector('#m-calendar')]) if (node) observer.observe(node);
    addEventListener('resize', measureStage);
    measureStage();
  }
  if (footer) {
    const observer = new ResizeObserver(measureFooter);
    for (const child of footer.children) observer.observe(child);
    addEventListener('resize', measureFooter);
    measureFooter();
  }
  // Group-size steps re-render the start times; they stay calm instead of re-running the entry fade.
  const quiet = () => {
    calendar.classList.add('cells-quiet');
    requestAnimationFrame(() => requestAnimationFrame(() => calendar.classList.remove('cells-quiet')));
  };
  calendar.addEventListener('input', event => { if (event.target.id === 'm-persons') quiet(); }, true);
  calendar.addEventListener('click', event => { if (event.target.closest('[data-m-action=plus],[data-m-action=minus]')) quiet(); }, true);
  // Final calendar height while the footer is still animating, so centring aims at the end state.
  const settledRect = () => {
    const rect = calendar.getBoundingClientRect();
    if (!footer) return rect;
    const cs = getComputedStyle(footer);
    const now = footer.getBoundingClientRect().height + parseFloat(cs.marginTop);
    const target = calendar.classList.contains('is-compact') ? (parseFloat(cs.getPropertyValue('--m-selection-h')) || 0) + (parseFloat(cs.getPropertyValue('--m-sel-gap')) || 0) : 0;
    let stageDelta = 0;
    if (stage) {
      const goal = parseFloat(stage.style.getPropertyValue(calendar.classList.contains('is-compact') ? '--stage-week' : '--stage-month'));
      if (goal) stageDelta = goal - stage.getBoundingClientRect().height;
    }
    return {top: rect.top, height: rect.height + target - now + stageDelta};
  };
  calendar.addEventListener('click', event => {
    const stage = event.target.closest('.morph-stage');
    if (!stage || !calendar.contains(stage) || event.detail === 0 || event.target.closest('button:disabled')) return;
    cancelAnimationFrame(pending);
    pending = requestAnimationFrame(() => {
      pending = requestAnimationFrame(() => {
        pending = 0;
        const viewport = window.visualViewport;
        if (viewport && Math.abs(viewport.scale - 1) > .01) return;
        const visibleTop = Math.max(viewport?.offsetTop || 0, header.getBoundingClientRect().bottom);
        const visibleBottom = (viewport?.offsetTop || 0) + (viewport?.height || innerHeight);
        const space = visibleBottom - visibleTop;
        if (space <= 24) return;
        let rect = settledRect();
        if (rect.height > space - 24) rect = stage.getBoundingClientRect();
        let delta = 0;
        if (rect.height <= space - 24) {
          delta = rect.top + rect.height / 2 - (visibleTop + visibleBottom) / 2;
        } else {
          // Large text and short screens: keep the active control visible instead of hiding it to center a tall panel.
          const control = calendar.contains(document.activeElement) ? document.activeElement : event.target.closest('button');
          if (!control || control === calendar) return;
          const active = control.getBoundingClientRect();
          if (active.top < visibleTop + 12) delta = active.top - visibleTop - 12;
          else if (active.bottom > visibleBottom - 12) delta = active.height > space - 24 ? active.top - visibleTop - 12 : active.bottom - visibleBottom + 12;
        }
        if (Math.abs(delta) < 8) return;
        window.scrollTo({top:Math.max(0, scrollY + delta),left:scrollX,behavior:reduced.matches ? 'instant' : 'smooth'});
      });
    });
  });
})();
