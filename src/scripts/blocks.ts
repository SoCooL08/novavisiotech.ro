/**
 * Comportamentele blocurilor din paginile de servicii (src/components/blocks/).
 * Tot ce e aici scrie doar variabile CSS și atribute; animațiile propriu-zise sunt în CSS,
 * pe transform și opacity, ca scroll-ul să rămână fluid.
 */
import { finePointer, reducedMotion } from './motion';

// Culoarea clientului pe cardurile din portofoliu (prin CSSOM: atributele style sunt blocate de CSP).
document
  .querySelectorAll<HTMLElement>('[data-accent]')
  .forEach((el) => el.dataset.accent && el.style.setProperty('--accent', el.dataset.accent));

const motion = finePointer() && !reducedMotion();

/* Lumina care urmărește cursorul pe carduri ([data-spot]): un singur listener pentru toată pagina. */
if (motion) {
  let target: HTMLElement | null = null;
  let x = 0;
  let y = 0;
  let raf = 0;
  const paint = () => {
    raf = 0;
    if (!target) return;
    const r = target.getBoundingClientRect();
    target.style.setProperty('--mx', `${(x - r.left).toFixed(0)}px`);
    target.style.setProperty('--my', `${(y - r.top).toFixed(0)}px`);
  };
  addEventListener(
    'pointermove',
    (e) => {
      target = (e.target as Element).closest<HTMLElement>('[data-spot]');
      x = e.clientX;
      y = e.clientY;
      if (target && !raf) raf = requestAnimationFrame(paint);
    },
    { passive: true },
  );
}

/* Ilustrația din hero: se înclină după mouse și stă pe pauză cât nu se vede. */
document.querySelectorAll<HTMLElement>('[data-hero-visual]').forEach((el) => {
  new IntersectionObserver(([entry]) =>
    el.toggleAttribute('data-offscreen', !entry.isIntersecting),
  ).observe(el);
  if (!motion) return;
  let raf = 0;
  let px = 0;
  let py = 0;
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    px = (e.clientX - r.left) / r.width - 0.5;
    py = (e.clientY - r.top) / r.height - 0.5;
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      el.style.setProperty('--ry', `${(px * 12).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${(-py * 9).toFixed(2)}deg`);
    });
  });
  el.addEventListener('pointerleave', () => {
    el.style.removeProperty('--rx');
    el.style.removeProperty('--ry');
  });
});

/* Povestea: pasul din mijlocul ecranului se aprinde, contorul și bara din stânga îl urmează. */
document.querySelectorAll<HTMLElement>('[data-story]').forEach((story) => {
  const items = [...story.querySelectorAll<HTMLElement>('[data-story-item]')];
  const count = story.querySelector<HTMLElement>('[data-story-count]');
  const fill = story.querySelector<HTMLElement>('[data-story-fill]');
  if (!items.length) return;
  story.setAttribute('data-live', '');
  const setCurrent = (i: number) => {
    items.forEach((item, k) => item.toggleAttribute('data-current', k === i));
    if (count) count.textContent = String(i + 1).padStart(2, '0');
    fill?.style.setProperty('--progress', `${(i + 1) / items.length}`);
  };
  setCurrent(0);
  // banda din mijlocul ecranului: pasul care o atinge e cel curent
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) setCurrent(items.indexOf(e.target as HTMLElement));
      }),
    { rootMargin: '-45% 0px -45% 0px' },
  );
  items.forEach((item) => io.observe(item));
});
