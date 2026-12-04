/* iOS: smooth root scrolling fights the native scroll to a focused field and misplaces
   the select/date picker popovers. Fields get instant native scrolling; anchor jumps keep smooth. */
(() => {
  'use strict';
  if (!document.body.hasAttribute('data-mobile-assembled')) return;
  const root = document.documentElement;
  const isField = node => node instanceof Element && !!node.closest('input,select,textarea,label');
  let restore = 0;
  const scheduleRestore = delay => {
    clearTimeout(restore);
    restore = setTimeout(() => { if (!isField(document.activeElement)) root.style.removeProperty('scroll-behavior'); }, delay);
  };
  const instant = () => { clearTimeout(restore); root.style.scrollBehavior = 'auto'; };
  const onPress = event => { if (isField(event.target)) { instant(); scheduleRestore(1200); } };
  document.addEventListener('touchstart', onPress, {capture: true, passive: true});
  document.addEventListener('pointerdown', onPress, {capture: true, passive: true});
  document.addEventListener('focusin', event => { if (isField(event.target)) instant(); });
  document.addEventListener('focusout', () => scheduleRestore(800));
})();
