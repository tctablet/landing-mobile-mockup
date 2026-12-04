/* Smooth open/close for the page's <details> (Spielwünsche, FAQ, price scale) in the assembled
   mobile draft. Height and a soft fade run via the Web Animations API, so it also works in
   Safari, where CSS can't animate to height:auto. The header menu keeps its own behaviour. */
(() => {
  'use strict';
  if (!document.body.hasAttribute('data-mobile-assembled')) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = 'cubic-bezier(.22,.75,.22,1)';
  const OPEN_MS = 420, CLOSE_MS = 320;
  document.documentElement.classList.add('details-motion');

  document.querySelectorAll('main details:not(.menu)').forEach(details => {
    const summary = details.querySelector(':scope > summary');
    if (!summary) return;
    const content = () => [...details.children].filter(child => child !== summary);
    let running = null;

    const finish = () => {
      running = null;
      details.style.removeProperty('height');
      details.style.removeProperty('overflow');
      for (const child of content()) child.style.removeProperty('opacity');
    };
    const closedHeight = () => {
      const cs = getComputedStyle(details);
      return summary.offsetHeight + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
    };
    const animate = (from, to, opening) => {
      running?.height.cancel();
      running?.fades.forEach(a => a.cancel());
      details.style.overflow = 'hidden';
      const height = details.animate({height: [from + 'px', to + 'px']}, {duration: opening ? OPEN_MS : CLOSE_MS, easing: ease});
      const fades = content().map(child => child.animate(
        {opacity: opening ? [0, 1] : [1, 0]},
        {duration: opening ? 340 : 180, delay: opening ? 80 : 0, easing: ease, fill: 'both'}));
      running = {height, fades, opening};
      height.onfinish = () => {
        if (!opening) details.open = false;
        fades.forEach(a => a.cancel());
        finish();
      };
    };

    summary.addEventListener('click', event => {
      if (reduced.matches) return;
      event.preventDefault();
      const current = details.getBoundingClientRect().height;
      const closing = running ? running.opening : details.open;
      if (closing) {
        // Leaving content stops taking focus right away (mirrors the page's own toggle sync).
        for (const child of content()) child.inert = true;
        animate(current, closedHeight(), false);
      } else {
        details.open = true;
        for (const child of content()) child.inert = false;
        const target = details.scrollHeight + parseFloat(getComputedStyle(details).borderBottomWidth || 0);
        animate(current, target, true);
      }
    });
  });
})();
