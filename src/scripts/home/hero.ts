/** Scriptul din Hero.astro (mutat aici ca pagina să facă mai puține cereri). */
import { loadMotion, onFirstInteraction, reducedMotion, whenActive, whenIdle } from '../motion';

const hero = document.querySelector<HTMLElement>('[data-hero]');

/* Viteza reală a paginii, măsurată în browserul vizitatorului (LCP; în Safari, DOMContentLoaded). */
const badge = document.querySelector<HTMLElement>('[data-speed]');
let lcp = 0;
try {
  new PerformanceObserver((list) => {
    const last = list.getEntries().at(-1);
    if (last) lcp = last.startTime;
  }).observe({ type: 'largest-contentful-paint', buffered: true });
} catch {
  /* browser fără LCP */
}
const showSpeed = () => {
  const nav = performance.getEntriesByType('navigation')[0] as
    (PerformanceNavigationTiming & { activationStart?: number }) | undefined;
  const raw = lcp || nav?.domContentLoadedEventEnd || 0;
  // Pagina pregătită în fundal (pagini instant) se măsoară de la click, nu de la pregătire,
  // ca în biblioteca web-vitals; de obicei era deja gata, deci iese sub 0,1 s.
  const ms = Math.max(raw - (nav?.activationStart ?? 0), 0);
  // Afișăm doar când e o valoare bună; pe o conexiune slabă nu promitem nimic.
  if (!badge || !raw || ms > 2500) return;
  if (!lcp) badge.querySelector('[data-speed-label]')!.textContent = badge.dataset.loadLabel ?? '';
  const s = (n: number) =>
    n.toLocaleString(badge.dataset.numberLocale ?? 'ro-RO', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    });
  badge.querySelector('[data-speed-value]')!.textContent =
    ms < 100 ? `< ${s(0.1)} s` : `${s(ms / 1000)} s`;
  badge.setAttribute('data-ready', '');
};
whenActive(() => {
  if (document.readyState === 'complete') setTimeout(showSpeed, 300);
  else addEventListener('load', () => setTimeout(showSpeed, 300), { once: true });
});

// Coregrafia la scroll: GSAP se încarcă la primul scroll sau când browserul e liber. Fără scrub
// cu întârziere: scroll-ul nativ e deja lin, iar o întârziere în plus lăsa textul în urma lui.
// Doar pe desktop: pe telefon telefonul și cifrele stau sub text, iar hero-ul e lung, deci ar fi
// estompate exact când omul ajunge la ele.
onFirstInteraction(async () => {
  if (!hero || reducedMotion() || !matchMedia('(min-width: 1024px)').matches) return;
  const { gsap } = await loadMotion();
  gsap
    .timeline({
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    })
    .to('[data-hero-copy]', { yPercent: -14, autoAlpha: 0.2, ease: 'none' }, 0)
    .to('[data-stage]', { yPercent: 10, autoAlpha: 0.2, ease: 'none' }, 0)
    .to('[data-hero-stats]', { yPercent: -60, autoAlpha: 0, ease: 'none' }, 0);
});

/*
 * Telefonul din hero: filele (Aplicații / Site-uri / Marketing, cu săgețile ca în orice tablist) și
 * Mai e loc? pe care o poți apăsa: acasă → meci → bilet → înapoi. Starea stă în data-view pe
 * scenă (a0, a1, a2, s, m): CSS-ul aprinde „TU” și lumina, aici arătăm explicația potrivită și
 * încărcăm ecranele (data-src) abia când omul ajunge la ele.
 */
const stage = document.querySelector<HTMLElement>('[data-stage]');
if (stage) {
  const tabs = [...stage.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = [...stage.querySelectorAll<HTMLElement>('[role="tabpanel"]')];
  const screens = [...stage.querySelectorAll<HTMLImageElement>('.scr')];
  const hots = [...stage.querySelectorAll<HTMLButtonElement>('.hot')];
  const caps = [...stage.querySelectorAll<HTMLElement>('[data-k]')];
  const video = stage.querySelector('video');
  const load = (el: HTMLImageElement | HTMLVideoElement | null) => {
    if (el?.dataset.src) {
      el.src = el.dataset.src;
      delete el.dataset.src;
    }
  };
  const show = (view: string) => {
    stage.dataset.view = view;
    caps.forEach((c) => (c.hidden = c.dataset.k !== view));
  };
  const step = (n: number, focus = false) => {
    load(screens[n]);
    load(screens[(n + 1) % 3]);
    screens.forEach((img, i) => img.toggleAttribute('data-on', i === n));
    hots.forEach((b, i) => (b.hidden = i !== n));
    show(`a${n}`);
    if (focus) hots[n]?.focus({ preventScroll: true });
  };
  // Al doilea ecran se încarcă din timp, ca prima apăsare să nu aștepte rețeaua.
  whenIdle(() => load(screens[1]), 1500);
  hots.forEach((b) =>
    b.addEventListener('click', (e) => step(Number(b.dataset.go), e.detail === 0)),
  );

  const select = (i: number) => {
    tabs.forEach((t, j) => {
      t.setAttribute('aria-selected', String(i === j));
      t.tabIndex = i === j ? 0 : -1;
    });
    panels.forEach((p, j) => (p.hidden = i !== j));
    if (i === 0) step(0);
    if (i === 1) {
      load(panels[1].querySelector('img'));
      show('s');
    }
    if (i === 2) {
      load(video);
      show('m');
      if (!reducedMotion()) void video?.play().catch(() => {});
    } else video?.pause();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      const n = (i + d + tabs.length) % tabs.length;
      tabs[n].focus();
      select(n);
    });
  });
}
