(() => {
  'use strict';
  const scope = document.getElementById('spielwelten');
  const worlds = [...scope.querySelectorAll('.world')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const moving = new Map();
  function stopMotion() {
    for (const [world, animation] of moving) {
      animation.cancel();
      world.classList.remove('world-moving');
    }
    moving.clear();
  }
  function openWorld(selected, animate = true) {
    if (selected.classList.contains('is-open')) {
      if (!animate) stopMotion();
      return;
    }
    // Read the displayed heights before canceling an interrupted transition.
    const heights = worlds.map(world => world.getBoundingClientRect().height);
    stopMotion();
    for (const world of worlds) {
      const open = world === selected;
      world.classList.toggle('is-open', open);
      world.querySelector('button').setAttribute('aria-expanded', String(open));
      world.querySelector('.world-detail').hidden = !open;
    }
    if (!animate || reduced.matches || !selected.animate) return;
    const style = getComputedStyle(scope);
    const duration = parseFloat(style.getPropertyValue('--motion-large')) || 320;
    const easing = style.getPropertyValue('--motion-ease').trim() || 'ease-out';
    const targets = worlds.map(world => world.getBoundingClientRect().height);
    worlds.forEach((world, index) => {
      if (Math.abs(heights[index] - targets[index]) < 1) return;
      world.classList.add('world-moving');
      const animation = world.animate(
        [{height: heights[index] + 'px'}, {height: targets[index] + 'px'}],
        {duration, easing}
      );
      moving.set(world, animation);
      animation.addEventListener('finish', () => {
        if (moving.get(world) !== animation) return;
        moving.delete(world);
        world.classList.remove('world-moving');
      }, {once: true});
    });
  }
  worlds.forEach((world, index) => {
    const button = world.querySelector('button');
    button.addEventListener('click', event => openWorld(world, event.detail !== 0));
    button.addEventListener('keydown', event => {
      let next;
      if (['ArrowRight', 'ArrowDown'].includes(event.key)) next = (index + 1) % worlds.length;
      if (['ArrowLeft', 'ArrowUp'].includes(event.key)) next = (index - 1 + worlds.length) % worlds.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = worlds.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      openWorld(worlds[next], false);
      worlds[next].querySelector('button').focus();
    });
  });
  window.addEventListener('resize', stopMotion);
  reduced.addEventListener('change', stopMotion);
})();
