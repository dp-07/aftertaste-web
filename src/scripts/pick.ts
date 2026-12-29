// Try out Today replica (src/components/app/TodaysPickCard.astro). An
// enhancement: without it the first sample place shows with no caption and
// the "Another pick" link is hidden.
// - Each print's caption is today's date ("Saturday, 26 December"), as in the app.
// - "Another pick" slides the old print out, drops the next sample in tilted
//   the other way, and announces the new name politely. Reduced motion: a
//   crossfade (CSS), no movement. On the home hero the plates around the card
//   give a small nudge (.is-nudged on [data-table]).

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const EXIT_MS = 150;

const now = new Date();
const today = `${now.toLocaleDateString('en-GB', { weekday: 'long' })}, ${now.getDate()} ${now.toLocaleDateString('en-GB', { month: 'long' })}`;

for (const card of document.querySelectorAll<HTMLElement>('[data-pick-card]')) {
  const picks = [...card.querySelectorAll<HTMLElement>('[data-pick-panel]')];
  const status = card.querySelector<HTMLElement>('[data-pick-status]');
  for (const c of card.querySelectorAll<HTMLElement>('[data-polaroid-caption]')) c.textContent = today;
  let current = 0;
  let busy = false;
  // The home hero's table: the side dishes give a small nudge as a new pick is served.
  const table = card.closest<HTMLElement>('[data-table]');

  card.querySelector<HTMLButtonElement>('[data-another]')?.addEventListener('click', () => {
    if (busy || picks.length < 2) return;
    busy = true;
    const from = picks[current]!;
    current = (current + 1) % picks.length;
    const to = picks[current]!;

    const swap = () => {
      from.hidden = true;
      from.classList.remove('is-leaving');
      card.dataset.lean = card.dataset.lean === 'left' ? 'right' : 'left';
      to.hidden = false;
      to.classList.remove('is-entering');
      void to.offsetWidth; // restart the drop-in
      to.classList.add('is-entering');
      const name = to.querySelector('[data-pick-name]')?.textContent?.trim() ?? '';
      if (status) status.textContent = `Another pick: ${name}`;
      if (table) {
        table.classList.remove('is-nudged');
        void table.offsetWidth;
        table.classList.add('is-nudged');
      }
      busy = false;
    };

    if (reduced.matches) return swap();
    from.classList.add('is-leaving');
    window.setTimeout(swap, EXIT_MS);
  });
}

export {};
