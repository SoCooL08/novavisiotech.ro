/** Scriptul din Services.astro (mutat aici ca pagina să facă mai puține cereri). */
import firmCss from '../../components/home/firm.css?url';
import deckCss from '../../components/home/services-deck.css?url';
import type { Locale } from '../../i18n/config';
import { FIRMA } from '../../i18n/firma';
import {
  finePointer,
  loadMotion,
  onFirstInteraction,
  reducedMotion,
  refreshScroll,
  stillBelow,
} from '../motion';

const section = document.querySelector<HTMLElement>('#servicii');
const cards = [...document.querySelectorAll<HTMLElement>('[data-service-card]')];
const steps = [...document.querySelectorAll<HTMLElement>('[data-rail-step]')];
const n = cards.length;

// Mini-animațiile pornesc doar când cardul intră în ecran (până atunci nu consumă procesor).
const inView = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.target.toggleAttribute('data-inview', e.isIntersecting)),
  { rootMargin: '0px 0px -10% 0px' },
);
cards.forEach((card) => inView.observe(card));

// Spot de lumină și margine care urmăresc cursorul; ilustrația se înclină 3D (doar mouse).
if (finePointer() && !reducedMotion()) {
  cards.forEach((card) => {
    const inner = card.querySelector<HTMLElement>('[data-card-inner]')!;
    const visual = card.querySelector<HTMLElement>('[data-anim=visual]')!;
    inner.addEventListener('pointermove', (e) => {
      const r = inner.getBoundingClientRect();
      inner.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      inner.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
      const v = visual.getBoundingClientRect();
      const vx = Math.max(-0.6, Math.min(0.6, (e.clientX - v.left) / v.width - 0.5));
      const vy = Math.max(-0.6, Math.min(0.6, (e.clientY - v.top) / v.height - 0.5));
      visual.style.setProperty('--ry', `${(vx * 12).toFixed(2)}deg`);
      visual.style.setProperty('--rx', `${(-vy * 9).toFixed(2)}deg`);
    });
    inner.addEventListener('pointerleave', () => {
      visual.style.setProperty('--rx', '0deg');
      visual.style.setProperty('--ry', '0deg');
    });
  });
}

/*
 * Pachetul de carduri (stilurile și descrierea: services-deck.css). Cardurile stau unul peste altul;
 * `active` e cel din față, iar poziția fiecăruia în pachet (0 = în față) ajunge în CSS ca `--p`.
 * Ordinea e ciclică: când alegi un card, cele din fața lui zboară pe rând în spatele pachetului, iar
 * dacă e mai aproape pe partea cealaltă, cardurile din spate vin în față. Zborul e o animație WAAPI
 * pe transform + opacity; restul cardurilor își schimbă locul cu tranziția din CSS.
 */
function deck(root: HTMLElement) {
  const still = reducedMotion();
  let active = 0;
  let lock = 0;
  const pos = (i: number, front = active) => (i - front + n) % n;
  /** Locul din pachet ca transform, pentru cadrele animației (aceeași formulă ca în CSS). */
  const slot = (p: number, extra = '') =>
    `translateY(calc(var(--peek) * ${-p})) ${extra} scale(${1 - p * 0.04})`;
  // cardul plecat din față: iese spre privitor, înclinat, și dispare
  const OUT = 'translateY(16%) rotateX(-14deg) scale(1.03)';

  const place = () => {
    cards.forEach((card, i) => {
      const p = pos(i);
      card.style.setProperty('--p', `${p}`);
      card.toggleAttribute('data-front', p === 0);
      // mini-animațiile rulează doar pe cardul din față
      card.toggleAttribute('data-paused', p !== 0);
      card.querySelector<HTMLElement>('.content')!.inert = p !== 0;
      // cometele de pe ramă (styles/wow.css) merg pe cardul din față
      card.querySelector('[data-card-inner]')!.classList.toggle('beam-on', p === 0);
    });
    steps.forEach((step, i) => {
      if (i === active) step.setAttribute('aria-current', 'true');
      else step.removeAttribute('aria-current');
    });
  };

  /** Cardul trece din față în spate (`back`) sau din spate în față, cu o întârziere pe rând. */
  const fly = (card: HTMLElement, from: number, to: number, back: boolean, order: number) => {
    const cut = 0.44;
    const duration = 950;
    const delay = order * 110;
    const top = { zIndex: 20 };
    const low = { zIndex: 10 - (back ? to : from) };
    card.setAttribute('data-leaving', '');
    setTimeout(() => card.removeAttribute('data-leaving'), delay + duration * cut);
    card.animate(
      back
        ? [
            { transform: slot(from), opacity: 1, ...top, easing: 'cubic-bezier(0.5, 0, 0.75, 0)' },
            { transform: OUT, opacity: 0, ...top, offset: cut },
            { transform: slot(to, 'translateY(-2.5rem)'), opacity: 0, ...low, offset: cut + 0.01 },
            { transform: slot(to), opacity: 1, ...low },
          ]
        : [
            { transform: slot(from), opacity: 1, ...low, easing: 'cubic-bezier(0.5, 0, 0.75, 0)' },
            { transform: slot(from, 'translateY(-2.5rem)'), opacity: 0, ...low, offset: cut },
            { transform: OUT, opacity: 0, ...top, offset: cut + 0.01 },
            { transform: slot(to), opacity: 1, ...top },
          ],
      { duration, delay, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' },
    );
  };

  const go = (k: number, byUser = false) => {
    if (byUser) root.removeAttribute('data-auto');
    const now = performance.now();
    if (k === active || now < lock) return;
    const p = pos(k);
    const prev = active;
    active = k;
    if (!still) {
      lock = now + 550;
      if (p <= n / 2) {
        // înainte: cele p carduri din fața lui trec în spate, pe rând
        for (let j = 0; j < p; j++) fly(cards[(prev + j) % n], j, n - p + j, true, j);
      } else {
        // înapoi: cardurile din spate vin în față, ultimul primul
        for (let j = n - 1; j >= p; j--) fly(cards[(prev + j) % n], j, j - p, false, n - 1 - j);
      }
    }
    place();
  };

  // urechile: numărul și numele serviciului, pe banda de sus a fiecărui card
  cards.forEach((card, i) => {
    const peek = document.createElement('button');
    peek.type = 'button';
    peek.className = 'peek';
    const add = (cls: string, text = '') => {
      const el = document.createElement('span');
      el.className = cls;
      el.textContent = text;
      if (!text) el.setAttribute('aria-hidden', 'true');
      peek.appendChild(el);
    };
    add('peek-num', String(i + 1).padStart(2, '0'));
    add('peek-name', card.querySelector('h3')?.textContent?.trim());
    add('peek-plus');
    peek.addEventListener('click', () => {
      go(i, true);
      // urechea dispare de pe cardul adus în față: focusul trece pe primul lui link (tastatură)
      if (pos(i) === 0)
        card.querySelector<HTMLElement>('.content a')?.focus({ preventScroll: true });
    });
    card.querySelector('[data-card-inner]')!.appendChild(peek);
  });
  steps.forEach((step, i) => step.addEventListener('click', () => go(i, true)));

  // linkurile din pagină spre un serviciu anume (#card-ads) îl aduc în față
  const fromHash = () => {
    const i = cards.findIndex((card) => `#${card.id}` === location.hash);
    if (i >= 0) go(i, true);
  };
  addEventListener('hashchange', fromHash);

  root.style.setProperty('--back', `${n - 1}`);
  place();
  root.setAttribute('data-deck', '');
  fromHash();

  // Schimbarea automată (bara de jos se umple, apoi vine cardul următor): doar cât pachetul e în
  // ecran, cu pauză cât mouse-ul, degetul sau focusul e pe el; prima alegere o oprește de tot.
  const wrap = root.querySelector<HTMLElement>('.stack-wrap')!;
  if (!still) {
    root.setAttribute('data-auto', '');
    const hold = (on: boolean) => () => root.toggleAttribute('data-hold', on);
    wrap.addEventListener('pointerenter', hold(true));
    wrap.addEventListener('pointerleave', hold(false));
    wrap.addEventListener('pointercancel', hold(false));
    wrap.addEventListener('focusin', hold(true));
    wrap.addEventListener('focusout', hold(false));
    wrap.addEventListener('animationend', (e) => {
      if (e.animationName === 'sv-prog' && root.hasAttribute('data-auto')) go((active + 1) % n);
    });
  }

  // Prima apariție: cardurile „se împart” din spate spre față. Doar dacă pachetul e încă sub ecran
  // când pornește (altfel omul l-ar vedea dispărând și apărând).
  let dealt = still;
  new IntersectionObserver(
    ([e]) => {
      root.toggleAttribute('data-inview', e.isIntersecting);
      if (dealt) return;
      if (!e.isIntersecting && e.boundingClientRect.top > 0) {
        root.setAttribute('data-predeal', '');
        return;
      }
      dealt = true;
      if (!root.hasAttribute('data-predeal')) return;
      root.removeAttribute('data-predeal');
      cards.forEach((card, i) => {
        const p = pos(i);
        card.animate(
          [
            { transform: slot(p, 'translateY(7rem) rotateX(16deg)'), opacity: 0 },
            { transform: slot(p), opacity: 1 },
          ],
          {
            duration: 1100,
            delay: (n - 1 - p) * 120,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            fill: 'backwards',
          },
        );
      });
    },
    { threshold: 0.22 },
  ).observe(wrap);
}

// Stilurile pachetului (services-deck.css) se cer cu 1,5 ecrane înainte de secțiune; pachetul
// pornește abia când au ajuns. Până atunci, sau fără JavaScript, cardurile stau unul sub altul.
if (section && n) {
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = deckCss;
      link.onload = () => {
        deck(section);
        // secțiunea se scurtează; secțiunile fixate de dedesubt se recalculează
        refreshScroll();
      };
      document.head.appendChild(link);
    },
    { rootMargin: '150% 0px' },
  );
  io.observe(section);
}

onFirstInteraction(async () => {
  // Titlul secțiunii: cuvintele urcă pe rând, din blur.
  const title = document.querySelector('#servicii-titlu');
  if (!title || reducedMotion() || !stillBelow(title)) return;
  const { gsap } = await loadMotion();
  gsap.from(title.querySelectorAll('.sw'), {
    yPercent: 60,
    opacity: 0,
    // blur-ul animat doar cu mouse: pe telefon (iPhone mai ales) un filter animat pe text e scump
    ...(finePointer() ? { filter: 'blur(10px)' } : {}),
    stagger: 0.07,
    duration: 1.1,
    ease: 'expo.out',
    scrollTrigger: { trigger: title, start: 'top 85%', once: true },
  });
});

// „Vezi-ți firma”: numele scris în câmpul de sub titlu apare în machetele de pe pagină (domeniul,
// reclama, contul de Instagram, contractul) și la finalul mesajelor de WhatsApp. Sufixele (.ro,
// „· Sibiu”, SRL) vin din textul machetei, deci merg în toate limbile. Câmpul și stilul lui vin
// odată cu restul secțiunii (nu stau în HTML: bugetul primei pagini). Ține minte pe sesiune.
const firmSlot = document.querySelector<HTMLElement>('[data-firm]');
if (firmSlot) {
  const lang = document.documentElement.lang.slice(0, 2);
  const text = FIRMA[(lang in FIRMA ? lang : 'ro') as Locale];
  const spots = [...document.querySelectorAll<HTMLElement>('[data-f]')].map((el) => ({
    el,
    kind: el.dataset.f,
    base: el.textContent!.trim(),
  }));
  const links = [
    ...document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me/"][href*="text="]'),
  ].map((a) => ({
    a,
    href: a.href,
  }));
  const cut = (value: string, max: number) =>
    value.length > max ? `${value.slice(0, max - 1).trimEnd()}…` : value;
  const render = (raw: string) => {
    const name = cut(raw.trim().replace(/\s+/g, ' '), 24);
    const slug = name
      .replace(/ß/g, 'ss')
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 22)
      .replace(/^-+|-+$/g, '');
    spots.forEach(({ el, kind, base }) => {
      el.textContent = !slug
        ? base
        : kind === 'd'
          ? slug + base.slice(base.lastIndexOf('.'))
          : kind === 'h'
            ? `@${slug.replaceAll('-', '.')}`
            : kind === 'b'
              ? name + base.slice(base.lastIndexOf(' · '))
              : `${name} ${base.split(' ').pop()}`;
    });
    links.forEach(({ a, href }) => {
      a.href = slug ? `${href}${encodeURIComponent(` ${text.wa} ${name}.`)}` : href;
    });
  };
  let saved = '';
  try {
    saved = sessionStorage.getItem('nvt_firma') ?? '';
  } catch {}
  if (saved) render(saved);

  const build = () => {
    const label = document.createElement('label');
    label.className = 'firm';
    const caption = document.createElement('span');
    caption.className = 'eyebrow text-text-2';
    caption.textContent = text.label;
    const input = document.createElement('input');
    Object.assign(input, {
      name: 'firma',
      autocomplete: 'organization',
      maxLength: 40,
      placeholder: text.placeholder,
      value: saved,
    });
    input.addEventListener('input', () => {
      render(input.value);
      try {
        sessionStorage.setItem('nvt_firma', input.value.trim());
      } catch {}
    });
    label.appendChild(caption);
    label.appendChild(input);
    firmSlot.appendChild(label);
  };
  const near = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = firmCss;
      link.addEventListener('load', build, { once: true });
      document.head.appendChild(link);
    },
    { rootMargin: '150% 0px' },
  );
  near.observe(firmSlot);
}
