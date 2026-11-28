/**
 * Comportamente comune tuturor paginilor: header, bara de jos pe telefon, meniul, butoanele magnetice.
 * Script mic, fără dependențe; animațiile grele stau în motion.ts și se încarcă separat.
 */
import wowCss from '../styles/wow.css?url';
import { PUBLIC_ASSISTANT } from 'astro:env/client';
import {
  afterPaint,
  finePointer,
  glideTo,
  onFirstInteraction,
  reducedMotion,
  whenIdle,
} from './motion';

// Invoker Commands (commandfor/command) pentru browserele care nu le au încă.
if (!('commandForElement' in HTMLButtonElement.prototype)) {
  import('invokers-polyfill');
}

// Vitezele reale ale vizitatorilor (vitale.ts), după idle, și conversațiile pornite de pe site (mai
// jos). Nu local și nu în Lighthouse CI (acolo /api/ nu există); `?rum=1` le pornește oricum, pentru test.
const measure =
  !/^(localhost|127\.|\[::1\])/.test(location.hostname) || /[?&]rum=1\b/.test(location.search);
if (measure) whenIdle(() => import('./vitale'));

// Asistentul AI (asistent.ts): butonul de chat apare doar cu PUBLIC_ASSISTANT=true la build (și cheia
// Anthropic pusă în Cloudflare); modulul vine după idle, deci HTML-ul paginilor nu crește.
if (PUBLIC_ASSISTANT) whenIdle(() => import('./asistent'));

/*
 * Conversațiile pornite de pe site (/api/click/): click pe WhatsApp (numărul nostru, nu butonul de
 * distribuire din articole), telefon sau email. Pleacă pagina, zona (secțiunea, meniul, bara de jos,
 * subsolul), începutul mesajului precompletat și telefon/calculator. Sincron, cu sendBeacon: linkul
 * spre WhatsApp poate părăsi pagina imediat.
 */
if (measure)
  addEventListener(
    'click',
    (e) => {
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href]');
      if (!a) return;
      const href = a.href;
      const k = /^https:\/\/wa\.me\/\d/.test(href)
        ? 'whatsapp'
        : href.startsWith('tel:')
          ? 'telefon'
          : href.startsWith('mailto:')
            ? 'email'
            : '';
      if (!k) return;
      const z = a.closest('[data-mobile-bar]')
        ? 'bara'
        : a.closest('header')
          ? 'meniu'
          : a.closest('footer')
            ? 'subsol'
            : (a.parentElement?.closest('[id]')?.id ?? '');
      const m = k === 'whatsapp' ? (new URL(href).searchParams.get('text') ?? '').slice(0, 80) : '';
      const d = matchMedia('(pointer: coarse)').matches ? 'm' : 'd';
      const body = JSON.stringify({ page: location.pathname, k, z, m, d });
      navigator.sendBeacon?.('/api/click/', new Blob([body], { type: 'application/json' }));
    },
    { capture: true },
  );

/*
 * Efectele „wow” ale cardurilor (styles/wow.css, docs/DESIGN-WOW.md): stilurile nu intră în HTML
 * (bugetul primei pagini), ci se cer la prima interacțiune (scroll, atingere, mouse, tastă). Nu și
 * după idle: aplicarea lor recalculează stilul întregii pagini, iar în Lighthouse (fără
 * interacțiune) sarcina aia cădea în TBT. Cardurile de deasupra fold-ului arată la fel și fără ele. Fără `animation-timeline` (iOS < 26, Firefox), intrările
 * vin dintr-un IntersectionObserver mic (wow-io.ts).
 */
let wow = false;
const loadWow = () => {
  if (wow) return;
  wow = true;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = wowCss;
  document.head.appendChild(link);
  if (!CSS.supports('animation-timeline', 'view()')) import('./wow-io');
};
onFirstInteraction(loadWow);

/*
 * Efectele-semnătură (27 nov): etichetele mici se „decodează” când intră în ecran (decode.ts) și,
 * cu mouse, câmpul de puncte (hero-urile și finalul „Hai să vorbim”, `[data-dots]`) se aprinde în jurul cursorului
 * (dot-field.ts). Ambele după idle și doar fără „reduce motion”; pe telefon, doar decodarea.
 */
if (!reducedMotion()) {
  whenIdle(() => import('./decode'));
  if (finePointer() && document.querySelector('.page-hero, [data-dots]'))
    onFirstInteraction(() => import('./dot-field'));
}

/*
 * Ancorele din aceeași pagină (#servicii, #portofoliu...) se derulează lin pe desktop, ca înainte
 * cu Lenis. Activarea de la tastatură (detail 0, ex. „Sari la conținut”) rămâne cea nativă, care
 * mută și focusul; pe telefon saltul e cel nativ, ca până acum.
 */
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button || e.detail === 0 || e.metaKey || e.ctrlKey || e.shiftKey)
    return;
  const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[href*="#"]');
  if (!link?.hash || link.origin !== location.origin || link.pathname !== location.pathname) return;
  const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
  if (!target || !finePointer()) return;
  e.preventDefault();
  history.pushState(null, '', link.hash);
  glideTo(target, -(parseFloat(getComputedStyle(target).scrollMarginTop) || 0));
});

/* Header: fundal după primii pixeli, se ascunde la scroll în jos, reapare la scroll în sus. */
const header = document.querySelector<HTMLElement>('[data-header]');
if (header) {
  let lastY = 0;
  let y = 0;
  let ticking = false;
  const update = () => {
    header.toggleAttribute('data-scrolled', y > 8);
    if (Math.abs(y - lastY) > 6) {
      header.toggleAttribute('data-hidden', y > lastY && y > 160);
      lastY = y;
    }
    ticking = false;
  };
  // Poziția se citește în evenimentul scroll (stilurile sunt încă cele din cadrul trecut), nu în
  // requestAnimationFrame: acolo vine după animațiile GSAP din același cadru, iar citirea lui
  // scrollY ar forța recalcularea stilurilor lor.
  addEventListener(
    'scroll',
    () => {
      y = scrollY;
      if (!ticking) requestAnimationFrame(update);
      ticking = true;
    },
    { passive: true },
  );
  header.addEventListener('focusin', () => header.removeAttribute('data-hidden'));
  // starea de pornire (pagină redeschisă la jumătate) abia după prima afișare: vezi afterPaint
  afterPaint(() => {
    lastY = y = scrollY;
    update();
  });
}

/*
 * Mega-meniul „Servicii” (desktop): butonul-săgeată îl deschide și îl închide (aria-expanded),
 * mouse-ul îl deschide la intrare și îl închide la 180 ms după ieșire (timp să treci până la panou),
 * Escape îl închide și întoarce focusul pe buton, iar focusul care pleacă din el îl închide.
 */
const mega = document.querySelector<HTMLElement>('[data-mega]');
const megaToggle = mega?.querySelector<HTMLButtonElement>('[data-mega-toggle]');
if (mega && megaToggle) {
  let timer = 0;
  const setOpen = (open: boolean) => {
    clearTimeout(timer);
    mega.toggleAttribute('data-open', open);
    megaToggle.setAttribute('aria-expanded', String(open));
  };
  megaToggle.addEventListener('click', () => setOpen(!mega.hasAttribute('data-open')));
  if (matchMedia('(hover: hover)').matches) {
    mega.addEventListener('pointerenter', () => setOpen(true));
    mega.addEventListener('pointerleave', () => {
      timer = window.setTimeout(() => setOpen(false), 180);
    });
  }
  mega.addEventListener('focusout', (e) => {
    if (!mega.contains(e.relatedTarget as Node | null)) setOpen(false);
  });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !mega.hasAttribute('data-open')) return;
    setOpen(false);
    megaToggle.focus();
  });
  // headerul se ascunde la scroll în jos: panoul pleacă odată cu el
  addEventListener('scroll', () => mega.hasAttribute('data-open') && setOpen(false), {
    passive: true,
  });
}

/* Bara WhatsApp / Sună de pe telefon apare după ce butoanele din hero au ieșit pe sus din ecran. */
const bar = document.querySelector<HTMLElement>('[data-mobile-bar]');
const heroCta = document.querySelector('[data-hero-cta]');
if (bar) {
  if (heroCta) {
    new IntersectionObserver(([entry]) => {
      const passed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      bar.toggleAttribute('data-visible', passed);
    }).observe(heroCta);
  } else {
    bar.setAttribute('data-visible', '');
  }
}

/* Meniul de pe telefon: închidere animată și în browserele fără tranziții pe `display`. */
const menu = document.querySelector<HTMLDialogElement>('[data-menu]');
if (menu) {
  const supportsExit = () => CSS.supports('overlay', 'auto');
  const close = async () => {
    if (!supportsExit() && !reducedMotion()) {
      menu.setAttribute('data-closing', '');
      await Promise.race([
        Promise.allSettled(menu.getAnimations({ subtree: true }).map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 600)),
      ]);
      menu.removeAttribute('data-closing');
    }
    menu.close();
  };
  menu.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });
  menu.querySelectorAll('[data-menu-close]').forEach((el) => el.addEventListener('click', close));
}

/*
 * Căutarea rapidă (în toate limbile; headerul are lupa [data-search-open]): se deschide
 * din lupă, cu Ctrl+K / ⌘K sau cu „/”. Aici e doar declanșatorul; fereastra, stilurile și indexul
 * limbii paginii (/cautare.json, /en/…, /de/…) vin din search.ts, încărcat abia la prima deschidere sau când mouse-ul / focusul
 * ajunge pe lupă. Stă în scriptul ăsta, nu într-unul separat: un script în plus pe fiecare pagină
 * (plus helperul de import() pe care Vite l-ar scoate atunci într-un fișier comun) însemna
 * două cereri în plus înainte de LCP (~120 ms în Lighthouse pe prima pagină).
 */
const searchButtons = document.querySelectorAll<HTMLElement>('[data-search-open]');
if (searchButtons.length) {
  type Search = { dialog: HTMLDialogElement; open: () => Promise<void> };
  let ready: Promise<Search> | undefined;
  const load = () =>
    (ready ??= import('./search').then(({ createSearch, loadIndex }) => {
      loadIndex().catch(() => {});
      return createSearch();
    }));
  const open = () => load().then((s) => s.open());

  searchButtons.forEach((b) => {
    b.addEventListener('click', open);
    b.addEventListener('pointerenter', load, { once: true });
    b.addEventListener('focus', load, { once: true });
  });
  // pe Mac scurtătura e ⌘K
  if (/Mac|iPhone|iPad/.test(navigator.platform))
    document.querySelectorAll('[data-search-kbd]').forEach((k) => (k.textContent = '⌘K'));

  document.addEventListener('keydown', (e) => {
    const typing =
      e.target instanceof Element && e.target.closest('input, textarea, select, [contenteditable]');
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      load().then((s) => (s.dialog.open ? s.dialog.close() : s.open()));
    } else if (e.key === '/' && !typing) {
      e.preventDefault();
      open();
    }
  });
}

/*
 * Morph între pagini, partea paginii care pleacă: bucățile din cardul apăsat (proiect, articol,
 * ghid), `[data-morph="<nume>"]`, își primesc numele de tranziție chiar când pleacă pagina
 * (`pageswap`), iar pagina nouă își numește țintele din hero (MorphIn.astro); browserul le face
 * să zboare dintr-una în cealaltă. Pe o pagină-țintă (studiu de caz, articol), dacă nu s-a apăsat
 * un card, țintele care se văd rămân numite: „Proiectul următor” trece laptopul direct în
 * laptopul următor. Cu „Înapoi”, cardul e încă numit (pagina vine din bfcache), deci zboară
 * înapoi în el. Stilurile: MorphStyles.astro.
 */
let lastLink: HTMLAnchorElement | null = null;
document.addEventListener(
  'click',
  (e) => (lastLink = e.target instanceof Element ? e.target.closest('a') : null),
  true,
);
addEventListener('pageswap', (event) => {
  const e = event as Event & {
    viewTransition?: unknown;
    activation?: { entry?: { url?: string | null } } | null;
  };
  const url = e.activation?.entry?.url;
  if (!e.viewTransition || !url) return;
  const to = new URL(url);
  const inView = (el: Element) => {
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight && r.width > 0;
  };
  const links = [lastLink, ...document.querySelectorAll('a')].filter(
    (a): a is HTMLAnchorElement =>
      !!a && a.origin === to.origin && a.pathname === to.pathname && inView(a),
  );
  // cardul = elementul cu data-morph-card din jurul linkului sau, altfel, linkul însuși
  const card = links
    .map((a) => a.closest('[data-morph-card]') ?? a)
    .find((c) => c.querySelector('[data-morph]'));
  document
    .querySelectorAll<HTMLElement>('[data-morph]')
    .forEach((el) => (el.style.viewTransitionName = ''));
  const targets = document.querySelectorAll<HTMLElement>('[data-morph-target]');
  // un nume apare o singură dată pe pagină: cu un card apăsat, țintele din hero îi cedează numele
  targets.forEach((t) => {
    t.style.viewTransitionName = !card && inView(t) ? (t.dataset.morphTarget ?? '') : 'none';
  });
  card?.querySelectorAll<HTMLElement>('[data-morph]').forEach((el) => {
    if (inView(el)) el.style.viewTransitionName = el.dataset.morph ?? '';
  });
});

/* Butoane magnetice: se apleacă ușor spre cursor (doar mouse, fără „reduce motion”). */
if (finePointer() && !reducedMotion()) {
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const strength = 0.28;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * strength;
      const y = (e.clientY - (r.top + r.height / 2)) * strength;
      el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    });
    el.addEventListener('pointerleave', () => (el.style.translate = ''));
  });
}
