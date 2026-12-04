/* Local review only. The content keeps its own viewport, media queries and scroll. */
(() => {
  'use strict';
  const preview = document.getElementById('preview');
  if (!preview) {
    // Only our own fixed-size content frame may use the native document.
    let contentFrame = false;
    try { contentFrame = window.frameElement?.getAttribute('data-preview-content') === '16:9'; } catch {}
    const url = new URL(location.href);
    if (!contentFrame && url.searchParams.get('viewport') === 'native') {
      url.searchParams.delete('viewport');
      location.replace(url.href);
    }
    return;
  }
  const frame = document.createElement('iframe');
  frame.title = 'Team Clash – Gesamt-Landingpage';
  frame.allow = 'autoplay';
  frame.setAttribute('data-preview-content', '16:9');
  const source = new URL(location.href);
  source.searchParams.set('viewport', 'native');
  frame.src = source.href;

  function resize() {
    const width = preview.clientWidth, height = preview.clientHeight;
    preview.style.setProperty('--preview-scale', Math.min(width / 1920, height / 1080, 1));
  }
  new ResizeObserver(resize).observe(preview);
  resize();

  // Keep shareable anchors in the outer address bar. Resizing
  // never reloads the page, so calendar choices and form entries stay intact.
  frame.addEventListener('load', () => {
    const content = frame.contentWindow;
    const syncHash = () => {
      const url = new URL(location.href);
      url.hash = content.location.hash;
      history.replaceState(null, '', url);
    };
    content.addEventListener('hashchange', syncHash);
    content.document.addEventListener('click', () => queueMicrotask(syncHash));
    syncHash();
  });
  addEventListener('hashchange', () => {
    if (frame.contentWindow.location.hash !== location.hash) frame.contentWindow.location.hash = location.hash;
  });
  preview.append(frame);
})();
