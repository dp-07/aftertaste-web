// Digested replicas (src/components/app/DigestStory.astro, DigestReceipt.astro).
// An enhancement: without it the first story card shows, the story buttons and
// the receipt's switch are hidden, and the receipt shows its places.
// - Previous / Next step through the story cards; the progress bar follows and
//   the card is announced politely. The crossfade is CSS (none under reduced motion).
// - A "digest:start" event on a story goes back to its first card; the Profile
//   row (DigestedRow, a link to the story) sends it, and the link itself
//   scrolls to the story and focuses it.
// - "Hide places" hides the "at <Place>" lines, as the app's share switch does.

for (const story of document.querySelectorAll<HTMLElement>('[data-digest]')) {
  const cards = [...story.querySelectorAll<HTMLElement>('[data-digest-card]')];
  const bars = [...story.querySelectorAll<HTMLElement>('[data-digest-bar]')];
  const prev = story.querySelector<HTMLButtonElement>('[data-digest-prev]');
  const next = story.querySelector<HTMLButtonElement>('[data-digest-next]');
  const status = story.querySelector<HTMLElement>('[data-digest-status]');
  const count = story.querySelector<HTMLElement>('[data-digest-at]');
  if (!prev || !next || cards.length < 2) continue;
  let at = 0;
  const go = (to: number) => {
    at = Math.max(0, Math.min(cards.length - 1, to));
    cards.forEach((c, i) => c.classList.toggle('on', i === at));
    bars.forEach((b, i) => b.classList.toggle('on', i <= at));
    prev.disabled = at === 0;
    next.disabled = at === cards.length - 1;
    if (count) count.textContent = String(at + 1);
    // Keep focus on a usable button when the one pressed becomes disabled.
    if (document.activeElement === prev && prev.disabled) next.focus();
    if (document.activeElement === next && next.disabled) prev.focus();
    if (status)
      status.textContent = `Card ${at + 1} of ${cards.length}: ${cards[at]!.getAttribute('aria-label') ?? ''}`;
  };
  prev.addEventListener('click', () => go(at - 1));
  next.addEventListener('click', () => go(at + 1));
  story.addEventListener('digest:start', () => go(0));
}

for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-digest-open]')) {
  link.addEventListener('click', () => {
    document.getElementById(link.hash.slice(1))?.dispatchEvent(new Event('digest:start'));
  });
}

for (const plate of document.querySelectorAll<HTMLElement>('[data-plate]')) {
  const hide = plate.querySelector<HTMLInputElement>('[data-plate-hide]');
  hide?.addEventListener('change', () => plate.classList.toggle('hide-places', hide.checked));
}

export {};
