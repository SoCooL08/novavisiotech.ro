/** Scriptul din Reels.astro (mutat aici ca pagina să facă mai puține cereri). */
import uiCss from '../../components/home/reels-ui.css?url';
import { loadMotion, onFirstInteraction, reducedMotion, refreshScroll } from '../motion';

const videos = [...document.querySelectorAll<HTMLVideoElement>('[data-reel]')];
const wall = document.querySelector<HTMLElement>('[data-reels]');

/*
 * Interfața de reel peste fiecare telefon (reels-ui.css, 24 oct): stilurile și elementele se pun cu
 * 1,5 ecrane înainte de secțiune, deci nimic în HTML-ul primei pagini (bugetul, AGENTS.md). Doar
 * elemente goale, decorative (aria-hidden); titlul reel-ului rămâne legenda figurii.
 */
const add = (tag: string, cls: string, parent: Element) => {
  const node = document.createElement(tag);
  node.className = cls;
  parent.appendChild(node);
  return node;
};
if (wall) {
  const near = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = uiCss;
      link.onload = refreshScroll;
      document.head.appendChild(link);
      wall.querySelectorAll('figure').forEach((phone) => {
        const ui = document.createElement('span');
        ui.className = 'rui';
        ui.setAttribute('aria-hidden', 'true');
        const side = add('span', 'rui-side', ui);
        ['h', 'c', 's'].forEach((icon) => add('i', icon, side));
        add('span', 'rui-heart', ui);
        add('i', '', add('span', 'rui-bar', ui));
        phone.insertBefore(ui, phone.querySelector('figcaption'));
      });
    },
    { rootMargin: '150% 0px' },
  );
  near.observe(wall);
}

// Telefonul care rulează se aprinde (data-on), iar bara de jos urmează clipul: o animație de
// transform pe compozitor, potrivită după timpul clipului la pornire, la buclă (seeked) și când
// se depărtează (timeupdate vine de ~4 ori pe secundă).
videos.forEach((v) => {
  const phone = v.closest('figure');
  if (!phone) return;
  let bar: Animation | undefined;
  const sync = () => {
    const fill = phone.querySelector<HTMLElement>('.rui-bar i');
    if (!fill || !v.duration) return;
    bar ??= fill.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
      duration: v.duration * 1000,
      fill: 'both',
    });
    bar.currentTime = v.currentTime * 1000;
    if (v.paused) bar.pause();
    else bar.play();
  };
  v.addEventListener('playing', () => {
    phone.setAttribute('data-on', '');
    sync();
  });
  v.addEventListener('pause', () => {
    phone.removeAttribute('data-on');
    bar?.pause();
  });
  v.addEventListener('seeked', sync);
  v.addEventListener('timeupdate', () => {
    if (bar && Math.abs(Number(bar.currentTime) - v.currentTime * 1000) > 250) sync();
  });
});

// Copertele se încarcă doar când peretele se apropie de ecran (nu concurează cu prima afișare).
const posters = new IntersectionObserver(
  (entries, obs) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const v = e.target as HTMLVideoElement;
      if (v.dataset.poster) v.poster = v.dataset.poster;
      obs.unobserve(v);
    }),
  { rootMargin: '600px 0px' },
);
videos.forEach((v) => posters.observe(v));

// Video-urile se încarcă doar când ajung în ecran și se opresc când ies (fără „reduce motion”).
if (reducedMotion()) {
  videos.forEach((v) => (v.controls = true));
} else {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) {
          const source = v.querySelector<HTMLSourceElement>('source[data-src]');
          if (source) {
            source.src = source.dataset.src!;
            source.removeAttribute('data-src');
            v.load();
          }
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      }),
    // Pe telefon (2 coloane) se văd până la 4 deodată, iar 4 video-uri pornite odată sacadau
    // scroll-ul: rulează doar rândul care trece prin mijlocul ecranului (o bandă de 20%).
    matchMedia('(max-width: 1023.98px)').matches
      ? { rootMargin: '-40% 0px -40% 0px' }
      : { threshold: 0.35 },
  );
  videos.forEach((v) => io.observe(v));
}

onFirstInteraction(async () => {
  if (reducedMotion()) return;
  const { gsap } = await loadMotion();
  // Coloanele alunecă în sensuri opuse cât timp secțiunea trece prin ecran.
  gsap.matchMedia().add('(min-width: 1024px)', () => {
    document.querySelectorAll<HTMLElement>('[data-reel-col]').forEach((col, i) => {
      gsap.fromTo(
        col,
        { yPercent: i === 1 ? -6 : 8 },
        {
          yPercent: i === 1 ? 10 : -8,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-reels]',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
    });
  });
});
