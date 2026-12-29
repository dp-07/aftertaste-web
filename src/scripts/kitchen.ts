// The home kitchen's pot (src/components/landing/Kitchen.astro). An
// enhancement: without it the pot is a disabled button with nothing to do.
// A tap or Enter/Space stirs once: the lid lifts, the next of the four foods
// pops up and drops back, a puff of steam. CSS does the motion (and skips it
// under reduced motion). Taps while the opening sequence or a stir is still
// playing are ignored, so a food never falls in front of a closed lid; the
// button stays enabled and focusable.

const pot = document.querySelector<HTMLButtonElement>('[data-stir]');
const stove = pot?.closest<HTMLElement>('.stove');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const OPENING_MS = 2500; // the lid lands at 1680ms and stops rattling at 2420ms
const STIR_MS = 950; // the stir's longest part, the lid, takes 900ms

if (pot && stove) {
  pot.disabled = false;
  let next = 0;
  let busyUntil = 0;
  // The opening sequence starts when landing.ts marks the stove .is-on.
  new MutationObserver((_, obs) => {
    if (!stove.classList.contains('is-on')) return;
    busyUntil = performance.now() + OPENING_MS;
    obs.disconnect();
  }).observe(stove, { attributes: true, attributeFilter: ['class'] });

  pot.addEventListener('click', () => {
    const now = performance.now();
    if (!reduced.matches && (!stove.classList.contains('is-on') || now < busyUntil)) return;
    busyUntil = now + STIR_MS;
    pot.dataset.pop = String(next);
    next = (next + 1) % 4;
    pot.classList.remove('is-stirring');
    void pot.offsetWidth; // restart the stir
    pot.classList.add('is-stirring');
  });
}

export {};
