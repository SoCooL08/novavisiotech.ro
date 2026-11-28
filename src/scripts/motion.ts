/**
 * Fundația de mișcare: GSAP + ScrollTrigger, pe scroll-ul nativ al browserului.
 * Se încarcă leneș, după prima afișare, ca să nu întârzie conținutul.
 */
import type { gsap as GsapType } from 'gsap';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';

export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = () => matchMedia('(pointer: fine)').matches;

/**
 * Elementul e încă sub punctul de pornire al unei intrări „o singură dată” (ex. 0.85 = „top 85%”).
 * Intrările `once: true` se creează doar atunci: pentru un element deja trecut (pagină reîncărcată
 * la jumătate), declanșarea imediată îl scoate din lista ScrollTrigger chiar în timpul calculului
 * celorlalte, iar GSAP aruncă „Cannot read properties of undefined (reading 'end')”.
 */
export const stillBelow = (el: Element, at = 0.85) =>
  el.getBoundingClientRect().top > innerHeight * at;

/**
 * Rulează abia când omul chiar vede pagina. Cu „pagini instant” (public/speculation-rules.json),
 * Chrome pregătește pagina din link în fundal, înainte de click, și îi rulează scripturile; munca
 * grea și cronometrele (logo-ul 3D, bannerul de limbă, viteza din hero) așteaptă activarea.
 */
export function whenActive(fn: () => void) {
  if ((document as Document & { prerendering?: boolean }).prerendering)
    document.addEventListener('prerenderingchange', () => fn(), { once: true });
  else fn();
}

/**
 * Rulează imediat după următoarea afișare. O citire de layout (scrollY, scrollHeight,
 * getBoundingClientRect) făcută sincron cât pornește un script forțează calculul întregii pagini
 * chiar în sarcina scriptului (sarcină lungă, adică TBT); după afișare layout-ul e deja gata.
 */
export const afterPaint = (fn: () => void) => requestAnimationFrame(() => setTimeout(fn, 0));

/**
 * Rulează după încărcare + o pauză (implicit 1,5 s), când browserul e liber.
 * Așa scripturile grele nu concurează cu prima afișare a textului (LCP). Pe o pagină pregătită
 * în fundal, pauza începe abia când omul o vede.
 */
export function whenIdle(fn: () => void, delay = 1500) {
  const idle = () =>
    'requestIdleCallback' in window
      ? requestIdleCallback(() => fn(), { timeout: 1500 })
      : setTimeout(fn, 0);
  const start = () => setTimeout(idle, delay);
  whenActive(() => {
    if (document.readyState === 'complete') start();
    else addEventListener('load', start, { once: true });
  });
}

/**
 * Rulează o singură dată, la prima interacțiune: scroll, rotița mouse-ului, atingere, mișcarea mouse-ului
 * sau o tastă. Până atunci pagina nu face nicio muncă în plus (animațiile la scroll nu au ce face fără scroll).
 */
export function onFirstInteraction(fn: () => void) {
  const events = ['scroll', 'wheel', 'touchstart', 'pointermove', 'keydown'] as const;
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    events.forEach((e) => removeEventListener(e, run));
    fn();
  };
  events.forEach((e) => addEventListener(e, run, { passive: true, once: true }));
}

type Motion = { gsap: typeof GsapType; ScrollTrigger: typeof ScrollTriggerType };
let motion: Promise<Motion> | undefined;

/** Derulare lină nativă până la o poziție sau un element (imediată, cu „reduce motion”). */
export function glideTo(target: number | Element, offset = 0) {
  const top =
    typeof target === 'number' ? target : target.getBoundingClientRect().top + scrollY + offset;
  scrollTo({ top, behavior: reducedMotion() ? 'instant' : 'smooth' });
}

/**
 * Recalculează pozițiile ScrollTrigger, doar dacă GSAP e deja încărcat: după un CSS cerut la
 * apropiere (apps.css, reels-ui.css), care schimbă înălțimea unei secțiuni de deasupra celor fixate.
 */
export function refreshScroll() {
  void motion?.then(({ ScrollTrigger }) => ScrollTrigger.refresh());
}

export function loadMotion(): Promise<Motion> {
  motion ??= (async () => {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]);
    gsap.registerPlugin(ScrollTrigger);

    /*
     * Scroll-ul e cel nativ și pe desktop (23 oct, Serban: „pare lagat”). Până atunci îl muta Lenis
     * din JavaScript, pe firul principal: pe un laptop obișnuit (CPU 3× mai lent în test) 65% din
     * cadrele afișate n-aveau mișcare, deci pagina mergea la ~20 de cadre pe secundă. Scroll-ul
     * nativ (lin la rotiță și trackpad în toate browserele) îl mută compozitorul, în fiecare cadru,
     * chiar când GSAP întârzie; doar efectele legate de scroll se actualizează pe firul principal.
     */

    // Secțiunile cu content-visibility își primesc înălțimea reală abia când se randează;
    // atunci pozițiile ScrollTrigger trebuie recalculate. Un refresh costă 50–170 ms (recalculează
    // tot layout-ul), deci: doar dacă înălțimea chiar s-a schimbat (după prima randare browserul
    // ține minte mărimea, iar ascunderea/reapariția la scroll nu mai schimbă nimic) și abia după ce
    // scroll-ul s-a oprit, ca să nu sacadeze chiar în mijlocul lui.
    let refreshTimer = 0;
    const refreshWhenStill = () => {
      clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        removeEventListener('scroll', refreshWhenStill);
        ScrollTrigger.refresh();
      }, 300);
    };
    document.querySelectorAll<HTMLElement>('.cv-auto, .cv-mobile').forEach((el) => {
      let height = el.offsetHeight;
      el.addEventListener('contentvisibilityautostatechange', (event) => {
        if ((event as Event & { skipped?: boolean }).skipped) return;
        requestAnimationFrame(() => {
          if (el.offsetHeight === height) return;
          height = el.offsetHeight;
          addEventListener('scroll', refreshWhenStill, { passive: true });
          refreshWhenStill();
        });
      });
    });

    return { gsap, ScrollTrigger };
  })();
  return motion;
}
