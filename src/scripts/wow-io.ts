/**
 * Fallback pentru browserele fără `animation-timeline` (iOS < 26, Firefox): cardurile `.wow-depth`
 * intră cu o tranziție simplă când ajung în ecran. Se încarcă din site.ts doar acolo.
 *
 * Clasa `wow-io` (care le ascunde pe cele încă neintrate) se pune abia după primul răspuns al
 * observatorului, când cele deja vizibile au primit `data-in`: altfel ar clipi o dată.
 */
const cards = [...document.querySelectorAll<HTMLElement>('.wow-depth')];
if (cards.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let first = true;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.setAttribute('data-in', '');
        io.unobserve(e.target);
      }
      if (first) {
        first = false;
        document.documentElement.classList.add('wow-io');
      }
    },
    { rootMargin: '0px 0px -6% 0px' },
  );
  cards.forEach((card) => io.observe(card));
}

export {};
