/** Scriptul din Process.astro (mutat aici ca pagina să facă mai puține cereri). */
import mobileCss from '../../components/home/process-mobile.css?url';
import { loadMotion, onFirstInteraction, reducedMotion } from '../motion';

const root = document.querySelector<HTMLElement>('[data-rm]');

// Roadmap-ul vertical de pe telefon (process-mobile.css) se cere cu 1,5 ecrane înainte de secțiune.
if (root) {
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = mobileCss;
      document.head.appendChild(link);
    },
    { rootMargin: '150% 0px' },
  );
  io.observe(root);
}
const scroller = document.querySelector<HTMLElement>('[data-rm-scroller]');
const track = document.querySelector<HTMLElement>('[data-rm-track]');
const fill = document.querySelector<HTMLElement>('[data-rm-fill]');
const head = document.querySelector<HTMLElement>('[data-rm-head]');
const line = document.querySelector<HTMLElement>('[data-rm-line]');
const steps = [...document.querySelectorAll<HTMLElement>('[data-rm-step]')];
// Sub 1024 px roadmap-ul e vertical (20 oct): etapele una sub alta, linia coboară cu scroll-ul.
const vertical = matchMedia('(max-width: 1023.98px)');
const timeline = CSS.supports('animation-timeline', 'view()');

// Punctele stau în centrul fiecărei coloane: 1/8, 3/8, 5/8, 7/8 din lungimea liniei.
// Lățimea liniei, măsurată doar când se schimbă: citită la fiecare cadru de scroll, chiar după
// transformarea de mai jos, forța stilul și layout-ul paginii (23 oct, scroll sacadat pe desktop).
let trackWidth = 0;
if (track) new ResizeObserver(() => (trackWidth = track.clientWidth)).observe(track);

const setProgress = (p: number) => {
  const k = Math.max(0, Math.min(1, p));
  if (vertical.matches) {
    // vertical: linia și punctul luminos citesc --rm-k (fără animation-timeline sau cu reduce
    // motion); transformările orizontale de pe desktop nu au ce căuta aici
    fill?.style.removeProperty('transform');
    head?.style.removeProperty('transform');
    line?.style.setProperty('--rm-k', k.toFixed(4));
    steps.forEach((s, i) => s.toggleAttribute('data-on', k >= i / (steps.length - 1) - 0.01));
    return;
  }
  if (fill) fill.style.transform = `scaleX(${k.toFixed(4)})`;
  if (head) head.style.transform = `translateX(${(k * (trackWidth - 32)).toFixed(1)}px)`;
  steps.forEach((s, i) => s.toggleAttribute('data-on', k >= (i + 0.5) / steps.length - 0.01));
};

// Telefon / tabletă: linia urmează scroll-ul orizontal al rândului de etape.
scroller?.addEventListener(
  'scroll',
  () => {
    if (root?.classList.contains('is-pinned')) return;
    const max = scroller.scrollWidth - scroller.clientWidth;
    if (max > 0) setProgress(0.125 + (scroller.scrollLeft / max) * 0.75);
  },
  { passive: true },
);

if (reducedMotion()) {
  setProgress(1);
} else if (root && scroller) {
  // Estomparea pornește abia când roadmap-ul ajunge în ecran (Lighthouse, fără scroll, vede tot).
  new IntersectionObserver(
    ([e], obs) => {
      if (!e.isIntersecting) return;
      root.classList.add('is-live');
      if (!root.classList.contains('is-pinned') && !vertical.matches) setProgress(0.125);
      obs.disconnect();
    },
    { threshold: 0.3 },
  ).observe(scroller);
}

// Vertical: linia se oprește în centrul ultimului punct (cardurile au înălțimi diferite). Se
// măsoară doar când se schimbă mărimea, nu la scroll.
if (track && line) {
  new ResizeObserver(() => {
    const dot = steps[steps.length - 1]?.querySelector('.rm-dot');
    if (!vertical.matches || !dot) return line.style.removeProperty('bottom');
    const t = track.getBoundingClientRect();
    const d = dot.getBoundingClientRect();
    line.style.bottom = `${(t.bottom - d.top - d.height / 2).toFixed(1)}px`;
  }).observe(track);
}

// Vertical: o etapă se aprinde când punctul ei trece de mijlocul ecranului (și se stinge la loc
// dacă urci). Observer-ul se uită doar la jumătatea de sus a ecranului: nimic nu rulează la scroll.
if (!reducedMotion()) {
  const passed = new IntersectionObserver(
    (entries) => {
      if (!vertical.matches) return;
      for (const e of entries) {
        // secțiunea are content-visibility: cât nu e randată, dreptunghiul e gol (top 0) și
        // toate etapele ar părea „trecute”
        if (!e.boundingClientRect.height) continue;
        e.target.toggleAttribute('data-on', e.boundingClientRect.top < innerHeight * 0.5);
      }
      // fără animation-timeline (iOS < 26, Firefox): linia crește până la ultima etapă aprinsă
      if (!timeline && line) {
        const on = steps.filter((s) => s.hasAttribute('data-on')).length;
        line.style.setProperty('--rm-k', on ? String((on - 1) / (steps.length - 1)) : '0');
      }
    },
    { rootMargin: '0px 0px -50% 0px' },
  );
  steps.forEach((s) => passed.observe(s));
}

onFirstInteraction(async () => {
  if (!root || reducedMotion()) return;
  const { gsap } = await loadMotion();
  // Desktop: secțiunea se fixează, iar linia se completează pe măsură ce derulezi.
  gsap.matchMedia().add('(min-width: 1024px) and (min-height: 700px)', () => {
    root.classList.add('is-pinned');
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '[data-rm-pin]',
        pin: true,
        // fixarea cu un cadru mai devreme (scroll nativ, pe compozitor: vezi portfolio.ts)
        anticipatePin: 1,
        start: 'top top',
        end: '+=140%',
        scrub: true,
        onUpdate: (self) => setProgress(self.progress),
      },
    });
    return () => {
      tl.kill();
      root.classList.remove('is-pinned');
    };
  });
});
