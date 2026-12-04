'use strict';
const worlds = [...document.querySelectorAll('.world')];
function openWorld(selected) {
  for (const world of worlds) {
    const open = world === selected;
    world.classList.toggle('is-open', open);
    world.querySelector('button').setAttribute('aria-expanded', String(open));
    world.querySelector('.world-detail').hidden = !open;
  }
}
worlds.forEach((world, index) => {
  const button = world.querySelector('button');
  button.addEventListener('click', () => openWorld(world));
  button.addEventListener('keydown', event => {
    let next;
    if (['ArrowRight', 'ArrowDown'].includes(event.key)) next = (index + 1) % worlds.length;
    if (['ArrowLeft', 'ArrowUp'].includes(event.key)) next = (index - 1 + worlds.length) % worlds.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = worlds.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    worlds[next].querySelector('button').focus();
    openWorld(worlds[next]);
  });
});
