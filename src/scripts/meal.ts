// "One meal, start to finish" (src/components/landing/MealStory.astro). An
// enhancement: without it every step shows its finished scene.
// - Wide screens (the sticky phone): the step whose text crosses the middle of
//   the screen is shown (data-step), and its scene plays again each time it
//   comes back, scrolling down or up.
// - Narrower screens (a scene per step): each scene plays once, when 40% of it
//   is in view.
// CSS does the motion and skips it under reduced motion; scrolling is never held.

const story = document.querySelector<HTMLElement>('[data-meal]');

if (story && 'IntersectionObserver' in window) {
  const wide = window.matchMedia('(width >= 64rem)');
  const steps = [...story.querySelectorAll<HTMLElement>('[data-meal-step]')];
  const scenes = steps.map((s) => s.querySelector<HTMLElement>('.scene'));

  const show = (n: number) => {
    if (story.dataset.step === String(n) && scenes[n - 1]?.classList.contains('is-on')) return;
    story.dataset.step = String(n);
    scenes.forEach((sc, i) => sc?.classList.toggle('is-on', i === n - 1));
  };

  const middle = new IntersectionObserver(
    (entries) => {
      if (!wide.matches) return;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const step = (e.target as HTMLElement).closest<HTMLElement>('[data-meal-step]');
        show(Number(step?.dataset.mealStep ?? 1));
      }
    },
    { rootMargin: '-50% 0px -50% 0px' },
  );

  const own = new IntersectionObserver(
    (entries) => {
      if (wide.matches) return;
      for (const e of entries) if (e.isIntersecting) e.target.classList.add('is-on');
    },
    { threshold: 0.4 },
  );

  for (const s of steps) {
    const text = s.querySelector('.text');
    if (text) middle.observe(text);
  }
  for (const sc of scenes) if (sc) own.observe(sc);
}

export {};
