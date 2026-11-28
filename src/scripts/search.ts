/**
 * Căutarea rapidă: se încarcă abia la prima deschidere (site.ts o importă dinamic), împreună
 * cu indexul limbii paginii (/cautare.json, /en/cautare.json, /de/cautare.json). Potrivirea ignoră diacriticele și majusculele („pret” găsește „Prețuri”); toate
 * cuvintele scrise trebuie să apară undeva în intrare. Rezultatele sunt linkuri obișnuite, deci
 * merg și cu click, și cu Ctrl+click; tastele ↑ ↓ Enter le aleg din câmpul de căutare.
 *
 * Fereastra (și CSS-ul ei, src/styles/search.css) se construiește tot de aici, la prima deschidere:
 * în HTML-ul fiecărei pagini rămâne doar butonul cu lupă, ca prima pagină să-și păstreze bugetul.
 */
import { waLink } from '../config/site';
import {
  indexUrl,
  searchUi,
  type SearchEntry,
  type SearchIndex,
  type SearchKind,
} from '../i18n/cautare';
import type { Locale } from '../i18n/config';
// ca fișier separat (?url), nu importat direct: Astro ar pune CSS-ul importat în fiecare pagină
import cssUrl from '../styles/search.css?url';

/** Limba paginii, din <html lang> (ro-RO, en, de): textele ferestrei și indexul vin din ea. */
const lang = document.documentElement.lang.slice(0, 2);
const locale: Locale = lang === 'en' || lang === 'de' ? lang : 'ro';
const t = searchUi(locale);

/** Stilurile ferestrei, încărcate o singură dată, înainte de prima deschidere. */
let cssReady: Promise<void> | undefined;
const loadCss = () =>
  (cssReady ??= new Promise<void>((resolve) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = cssUrl;
    link.onload = () => resolve();
    // fără stiluri, căutarea merge oricum (și arată simplu)
    link.onerror = () => resolve();
    document.head.appendChild(link);
  }));

const SVG = 'http://www.w3.org/2000/svg';
const make = (tag: string, cls?: string, text?: string) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text) el.textContent = text;
  return el;
};

/**
 * Iconița din pătrățelul rândului, după felul grupei (același și în CSS, `data-k`), când intrarea
 * n-are miniatură (proiectele și articolele au). Felul necunoscut primește săgeata de la „page”.
 */
const ICONS: Record<SearchKind, string> = {
  tool: 'M13 2 4.5 13.5H11L10 22l9.5-12H13z',
  service: 'm12 3 9 5-9 5-9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5',
  plan: 'M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8zM7.5 7.5h.01',
  niche: 'M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-5h6v5',
  case: 'M3 7h18v13H3zM8 7V4h8v3',
  post: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',
  page: 'M7 17 17 7M8 7h9v9',
};
const kindOf = (kind: SearchKind | undefined): [kind: SearchKind, icon: string] =>
  kind && kind in ICONS ? [kind, ICONS[kind]] : ['page', ICONS.page];

const icon = (d: string) => {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG, 'path');
  path.setAttribute('d', d);
  svg.appendChild(path);
  return svg;
};

/** Fereastra căutării: bara cu câmpul, lista de rezultate, mesajul „nimic găsit”, tastele. */
function build() {
  const dialog = make('dialog', 'qs') as HTMLDialogElement;
  dialog.id = 'site-search';
  dialog.setAttribute('aria-label', t.open);

  const bar = make('div', 'qs-bar');
  const icon = document.createElementNS(SVG, 'svg');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('class', 'qs-ico');
  icon.setAttribute('aria-hidden', 'true');
  const circle = document.createElementNS(SVG, 'circle');
  circle.setAttribute('cx', '11');
  circle.setAttribute('cy', '11');
  circle.setAttribute('r', '6.5');
  const handle = document.createElementNS(SVG, 'path');
  handle.setAttribute('d', 'm16 16 4.5 4.5');
  icon.appendChild(circle);
  icon.appendChild(handle);

  const input = make('input') as HTMLInputElement;
  input.type = 'search';
  input.placeholder = t.placeholder;
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.enterKeyHint = 'go';
  for (const [k, v] of Object.entries({
    role: 'combobox',
    'aria-expanded': 'true',
    'aria-controls': 'search-list',
    'aria-autocomplete': 'list',
    'aria-label': t.open,
  }))
    input.setAttribute(k, v);

  const close = make('button', 'qs-esc') as HTMLButtonElement;
  close.type = 'button';
  close.setAttribute('aria-label', t.close);
  close.appendChild(make('span', 'qs-kd', 'Esc'));
  close.appendChild(make('span', 'qs-km', '✕'));
  close.addEventListener('click', () => dialog.close());

  bar.appendChild(icon);
  bar.appendChild(input);
  bar.appendChild(close);

  const list = make('div', 'qs-list');
  list.id = 'search-list';
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-label', t.results);
  // „cursorul” de sticlă care alunecă sub rândul ales (unul singur, mutat din JS)
  const hl = make('span', 'qs-hl');
  hl.setAttribute('aria-hidden', 'true');

  const empty = make('p', 'qs-empty');
  empty.hidden = true;
  const emptyText = make('span');
  const emptyLink = make('a', '', t.emptyLink) as HTMLAnchorElement;
  empty.appendChild(emptyText);
  empty.appendChild(document.createTextNode(' '));
  empty.appendChild(emptyLink);
  empty.appendChild(document.createTextNode('.'));

  const live = make('p', 'sr-only');
  live.setAttribute('aria-live', 'polite');

  const foot = make('p', 'qs-foot');
  foot.setAttribute('aria-hidden', 'true');
  for (const [keys, label] of [
    [['↑', '↓'], t.keys.move],
    [['Enter'], t.keys.open],
    [['Esc'], t.keys.close],
  ] as const) {
    const item = make('span');
    keys.forEach((k) => item.appendChild(make('kbd', '', k)));
    item.appendChild(document.createTextNode(` ${label}`));
    foot.appendChild(item);
  }

  for (const part of [bar, list, empty, live, foot]) dialog.appendChild(part);
  // click pe fundalul întunecat: închide
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  document.body.appendChild(dialog);
  return { dialog, input, list, hl, empty, emptyText, emptyLink, live };
}

/** Fără diacritice, cu litere mici; aceeași lungime ca textul inițial (o literă → o literă). */
const fold = (s: string) =>
  [...s].map((ch) => ch.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()[0] ?? ch).join('');

type Prepared = SearchEntry & { ft: string; fd: string; fk: string };

const MAX = 14;

let indexPromise: Promise<{ index: SearchIndex; items: Prepared[] }> | undefined;
export const loadIndex = () =>
  (indexPromise ??= fetch(indexUrl(locale))
    .then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json() as Promise<SearchIndex>;
    })
    .then((index) => ({
      index,
      items: index.items.map((i) => ({
        ...i,
        ft: fold(i.t),
        fd: fold(i.d),
        fk: fold(`${i.k ?? ''} ${i.m ?? ''}`),
      })),
    }))
    .catch((e) => {
      indexPromise = undefined;
      throw e;
    }));

/**
 * Formele unui cuvânt: întreg, apoi fără ultimele 1–2 litere la cuvintele lungi, ca singularul să
 * găsească pluralul („pensiune” → „pensiuni”, „restaurant” → „restaurante”).
 */
const stems = (w: string) =>
  [w, w.length >= 5 && w.slice(0, -1), w.length >= 7 && w.slice(0, -2)].filter((x): x is string =>
    Boolean(x),
  );

/** Scorul unei intrări pentru cuvintele căutate; -1 = nu se potrivește. */
const score = (item: Prepared, words: string[]) => {
  let total = 0;
  for (const word of words) {
    let best = 0;
    stems(word).forEach((w, i) => {
      const at = (s: string) => s.startsWith(w) || s.includes(` ${w}`) || s.includes(`-${w}`);
      // mijlocul unui cuvânt contează doar în titlu și doar pentru cuvântul întreg (nu „denti” în
      // „confidențialitate”); în descriere, doar începutul („rate” ≠ „integrate”)
      const s = item.ft.startsWith(w)
        ? 30
        : at(item.ft)
          ? 20
          : i === 0 && item.ft.includes(w)
            ? 12
            : at(item.fd) || at(item.fk)
              ? 6
              : 0;
      best = Math.max(best, s - i * 2);
    });
    if (best <= 0) return -1;
    total += best;
  }
  // la egalitate: unelte și servicii înaintea articolelor
  return total - item.g * 0.1;
};

export async function createSearch() {
  await loadCss();
  const { dialog, input, list, hl, empty, emptyText, emptyLink, live } = build();
  const fill = (s: string, v: Record<string, string | number>) =>
    s.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k] ?? ''));

  let options: HTMLAnchorElement[] = [];
  let active = -1;
  let data: Awaited<ReturnType<typeof loadIndex>> | undefined;
  let liveTimer = 0;
  // adresele afișate deja: doar rândurile noi intră animat, cele care rămân nu clipesc la fiecare literă
  let shown = new Set<string>();

  /** Mută „cursorul” de sticlă peste rândul ales (poziția vine din layout, deci merge și la resize). */
  const moveHl = (el: HTMLElement) => {
    hl.style.setProperty('--x', `${el.offsetLeft}px`);
    hl.style.setProperty('--y', `${el.offsetTop}px`);
    hl.style.setProperty('--w', `${el.offsetWidth}px`);
    hl.style.setProperty('--h', `${el.offsetHeight}px`);
    hl.classList.add('on');
  };

  const setActive = (i: number, scroll = true) => {
    if (!options.length) return;
    active = (i + options.length) % options.length;
    options.forEach((o, n) => o.setAttribute('aria-selected', String(n === active)));
    const el = options[active];
    input.setAttribute('aria-activedescendant', el.id);
    moveHl(el);
    if (scroll) el.scrollIntoView({ block: 'nearest' });
  };

  /** Titlul cu bucățile găsite în <mark>, construit din noduri text (fără HTML din index). */
  const highlight = (el: HTMLElement, text: string, words: string[]) => {
    const folded = fold(text);
    const hits: [number, number][] = [];
    for (const w of words) {
      const i = folded.indexOf(w);
      if (i >= 0) hits.push([i, i + w.length]);
    }
    hits.sort((a, b) => a[0] - b[0]);
    let pos = 0;
    for (const [s, e] of hits) {
      if (s < pos) continue;
      el.appendChild(document.createTextNode(text.slice(pos, s)));
      const mark = document.createElement('mark');
      mark.textContent = text.slice(s, e);
      el.appendChild(mark);
      pos = e;
    }
    el.appendChild(document.createTextNode(text.slice(pos)));
  };

  const render = () => {
    if (!data) return;
    const q = input.value.trim();
    const words = fold(q).split(/\s+/).filter(Boolean);
    let found: Prepared[];
    if (!words.length) {
      found = data.index.suggestions
        .map((u) => data!.items.find((i) => i.u === u))
        .filter((i): i is Prepared => Boolean(i));
    } else {
      found = data.items
        .map((item) => ({ item, s: score(item, words) }))
        .filter((x) => x.s >= 0)
        .sort((a, b) => b.s - a.s)
        .slice(0, MAX)
        .map((x) => x.item);
    }

    // grupele, în ordinea celui mai bun rezultat din fiecare
    const order: number[] = [];
    for (const f of found) if (!order.includes(f.g)) order.push(f.g);

    list.textContent = '';
    list.appendChild(hl);
    hl.classList.remove('on');
    options = [];
    let n = 0;
    for (const g of words.length ? order : [-1]) {
      const box = document.createElement('div');
      box.setAttribute('role', 'group');
      const label = g < 0 ? t.suggest : data.index.groups[g];
      box.setAttribute('aria-label', label);
      const head = make('p', 'qs-g', label);
      head.setAttribute('aria-hidden', 'true');
      box.appendChild(head);
      for (const item of found.filter((f) => g < 0 || f.g === g)) {
        const [kind, d] = kindOf(data.index.kinds[item.g]);
        const a = make('a', 'qs-item') as HTMLAnchorElement;
        a.href = item.u;
        a.id = `sr-${n}`;
        a.dataset.k = kind;
        a.setAttribute('role', 'option');
        a.setAttribute('aria-selected', 'false');
        a.tabIndex = -1;
        // culoarea clientului (proiecte), pusă prin CSSOM: CSP-ul nu permite atributul style
        if (item.c) a.style.setProperty('--qs-c', item.c);
        if (!shown.has(item.u)) {
          a.classList.add('qs-new');
          a.style.setProperty('--i', String(n));
        }
        n++;

        const tile = make('span', 'qs-tile');
        if (item.i) {
          const img = make('img') as HTMLImageElement;
          img.src = item.i;
          img.alt = '';
          img.width = img.height = 44;
          img.decoding = 'async';
          tile.appendChild(img);
        } else tile.appendChild(icon(d));

        const title = make('span', 'qs-t');
        highlight(title, item.t, words);
        const end = make('span', 'qs-end');
        if (item.m) end.appendChild(make('span', 'qs-m', item.m));
        end.appendChild(make('span', 'qs-go', '↵'));
        // appendChild, nu append(): tipurile Cloudflare (wrangler types) îl redefinesc cu 1–2 argumente
        for (const part of [tile, title, make('span', 'qs-d', item.d), end]) a.appendChild(part);

        a.addEventListener('pointermove', (e) => {
          if (options[active] !== a) setActive(options.indexOf(a), false);
          // lumina din „cursor” urmărește mouse-ul în rând
          const r = a.getBoundingClientRect();
          hl.style.setProperty('--mx', `${e.clientX - r.left}px`);
          hl.style.setProperty('--my', `${e.clientY - r.top}px`);
        });
        box.appendChild(a);
        options.push(a);
      }
      list.appendChild(box);
    }
    shown = new Set(found.map((f) => f.u));

    const none = Boolean(words.length) && !found.length;
    empty.hidden = !none;
    if (none) {
      emptyText.textContent = fill(t.empty, { q });
      emptyLink.href = waLink(fill(t.emptyMessage, { q }));
    }
    active = -1;
    input.removeAttribute('aria-activedescendant');
    if (options.length) setActive(0, false);
    list.scrollTop = 0;

    clearTimeout(liveTimer);
    liveTimer = window.setTimeout(() => {
      live.textContent = words.length
        ? found.length === 1
          ? t.one
          : fill(t.count, { n: found.length })
        : '';
    }, 400);
  };

  new ResizeObserver(() => options[active] && moveHl(options[active])).observe(list);
  input.addEventListener('input', render);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActive(active + (e.key === 'ArrowDown' ? 1 : -1));
    } else if (e.key === 'Enter' && options[active]) {
      e.preventDefault();
      options[active].click();
    }
  });
  // un link spre secțiunea paginii curente nu reîncarcă pagina: închide căutarea
  list.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) dialog.close();
  });

  return {
    dialog,
    async open() {
      if (!dialog.open) dialog.showModal();
      input.focus();
      input.select();
      // la fiecare deschidere rândurile intră din nou în cascadă
      shown = new Set();
      if (data) return render();
      list.textContent = t.loading;
      try {
        data = await loadIndex();
        render();
      } catch {
        // fără index (offline): rămâne linkul de WhatsApp
        list.textContent = '';
        empty.hidden = false;
        emptyText.textContent = fill(t.empty, { q: input.value.trim() });
        emptyLink.href = waLink(fill(t.emptyMessage, { q: input.value.trim() }));
      }
    },
  };
}
