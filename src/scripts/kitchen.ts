// The home kitchen's pot (src/components/landing/Kitchen.astro). An
// enhancement: without it the pot is a disabled button with nothing to do.
// A tap or Enter/Space stirs once: the lid lifts, the next of the four foods
// pops up and drops back, a puff of steam. Pressing again restarts it with
// the next food. CSS does the motion (and skips it under reduced motion).

const pot = document.querySelector<HTMLButtonElement>('[data-stir]');

if (pot) {
  pot.disabled = false;
  let next = 0;
  pot.addEventListener('click', () => {
    pot.dataset.pop = String(next);
    next = (next + 1) % 4;
    pot.classList.remove('is-stirring');
    void pot.offsetWidth; // restart the stir
    pot.classList.add('is-stirring');
  });
}

export {};
