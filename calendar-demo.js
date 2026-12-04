(() => {
  const root = document.querySelector('.calendar-demo');
  if (!root) return;
  const day = root.querySelector('[data-calendar-cell="2026-11-23"]');
  const time = root.querySelector('.demo-time');
  const times = root.querySelector('.demo-times');
  const status = root.querySelector('.demo-status');
  const next = root.querySelector('.demo-continue');
  const reset = root.querySelector('.demo-reset');
  const people = root.querySelector('input[type="number"]');
  let hasDay = false, hasTime = false, busy = false, revision = 0, timer;
  let previousPeople = people.value;
  const say = text => { status.textContent = text; };
  function render() {
    day.setAttribute('aria-pressed', String(hasDay));
    time.setAttribute('aria-pressed', String(hasTime));
    time.disabled = !hasDay || busy;
    times.setAttribute('aria-busy', String(busy));
    next.setAttribute('aria-disabled', String(busy));
    reset.disabled = !hasDay;
    root.dataset.demoState = busy ? 'checking' : hasTime ? 'selected' : hasDay ? 'ready' : 'empty';
  }
  function check() {
    clearTimeout(timer);
    const current = ++revision;
    busy = true;
    say('Zeiten werden geprüft …');
    render();
    // Deliberate local demonstration only: no fetch, storage or booking route.
    timer = setTimeout(() => {
      if (current !== revision || !hasDay) return;
      busy = false;
      say(hasTime ? '23. November · 18:00 Uhr' : '18:00 Uhr auswählen.');
      render();
    }, 350);
  }
  day.addEventListener('click', () => {
    if (hasDay) return;
    hasDay = true;
    check();
  });
  time.addEventListener('click', () => {
    if (!hasDay || busy) return;
    hasTime = true;
    say('23. November · 18:00 Uhr');
    render();
  });
  reset.addEventListener('click', () => {
    clearTimeout(timer); revision++;
    hasDay = hasTime = busy = false;
    say('23. November auswählen.');
    render();
    day.focus({ preventScroll: true });
  });
  next.addEventListener('click', () => {
    if (busy) return;
    if (!hasDay) { say('Bitte den Testtag auswählen.'); day.focus(); return; }
    if (!hasTime) { say('Bitte 18:00 Uhr auswählen.'); time.focus(); return; }
    say('Test bestätigt · keine Buchung.');
    root.dataset.demoState = 'confirmed';
  });
  // Target handlers in original-preferences.js normalize people first.
  function changedPeople() {
    people.setAttribute('aria-valuenow', people.value);
    if (people.value === previousPeople) return;
    previousPeople = people.value;
    if (hasDay) check();
  }
  root.addEventListener('input', event => { if (event.target.matches('input[type="range"]')) changedPeople(); });
  root.addEventListener('change', event => { if (event.target === people) changedPeople(); });
  root.addEventListener('click', event => { if (event.target.closest('.calendar-stepper button')) changedPeople(); });
  render();
})();
