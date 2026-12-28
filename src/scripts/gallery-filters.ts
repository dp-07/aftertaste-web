// Gallery filters replica (src/components/app/GalleryFilters.astro). An
// enhancement: without it the preset (Food, Taste 4+) shows and the controls
// stay disabled. Mirrors the app's rule: any choice within a group matches,
// and groups combine. The grid changes at once (the app re-derives it with no
// animation); the new count is announced politely.

for (const root of document.querySelectorAll<HTMLElement>('[data-gallery-filters]')) {
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-group]')];
  const switches = [...root.querySelectorAll<HTMLButtonElement>('[data-switch]')];
  const clears = [...root.querySelectorAll<HTMLButtonElement>('[data-clear]')];
  const tiles = [...root.querySelectorAll<HTMLElement>('.tile')];
  const show = root.querySelector<HTMLElement>('[data-show]');
  const empty = root.querySelector<HTMLElement>('[data-empty]');
  const status = root.querySelector<HTMLElement>('[data-gf-status]');

  const chosen = (group: string) =>
    chips
      .filter((c) => c.dataset.group === group && c.getAttribute('aria-pressed') === 'true')
      .map((c) => c.dataset.value);
  const on = (name: string) => switches.find((s) => s.dataset.switch === name)?.getAttribute('aria-checked') === 'true';

  const apply = (announce: boolean) => {
    const types = chosen('type');
    const diets = chosen('diet');
    const taste4 = on('taste4');
    const mustTry = on('mustTry');
    let n = 0;
    for (const t of tiles) {
      const pass =
        (types.length === 0 || types.includes(t.dataset.type)) &&
        (diets.length === 0 || diets.includes(t.dataset.diet)) &&
        (!taste4 || Number(t.dataset.taste) >= 4) &&
        (!mustTry || t.dataset.must === 'true');
      t.hidden = !pass;
      if (pass) n += 1;
    }
    const label = n === 1 ? 'Show 1 photo' : `Show ${n} photos`;
    if (show) show.textContent = label;
    if (empty) empty.hidden = n > 0;
    const any = types.length + diets.length > 0 || taste4 || mustTry;
    for (const c of clears) c.disabled = !any;
    if (announce && status) status.textContent = n === 0 ? 'Nothing matches' : `${n} ${n === 1 ? 'photo' : 'photos'}`;
  };

  for (const c of chips) {
    c.disabled = false;
    c.addEventListener('click', () => {
      c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true'));
      apply(true);
    });
  }
  for (const s of switches) {
    s.disabled = false;
    s.addEventListener('click', () => {
      s.setAttribute('aria-checked', String(s.getAttribute('aria-checked') !== 'true'));
      apply(true);
    });
  }
  for (const c of clears) {
    c.addEventListener('click', () => {
      for (const x of chips) x.setAttribute('aria-pressed', 'false');
      for (const x of switches) x.setAttribute('aria-checked', 'false');
      apply(true);
      // The pressed button may now be disabled or hidden: keep focus in the sheet.
      chips[0]?.focus();
    });
  }
  apply(false);
}

export {};
