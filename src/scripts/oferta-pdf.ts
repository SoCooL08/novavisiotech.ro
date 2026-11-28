/**
 * Oferta PDF a calculatorului de preț: construiește o foaie A4 (.of-sheet, pusă direct în <body>)
 * din bonul calculat și deschide dialogul de print, din care omul alege „Salvează ca PDF”. Fără
 * librărie de PDF: browserul face PDF-ul, cu textul selectabil. Stilurile de print stau în
 * PriceCalculator.astro (html.of-printing). Se încarcă doar la click.
 */
import { encode } from 'uqr';
import type { OfertaTexts } from '../i18n/oferta';

export type OfferLine = { name: string; sub: string; price: string };
export type Offer = {
  t: OfertaTexts;
  locale: string;
  company: { name: string; legal: string; phone: string; email: string; web: string };
  lines: OfferLine[];
  total: { label: string; value: string; after: string };
  monthly: string;
  url: string;
};

const SVG = 'http://www.w3.org/2000/svg';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text = '') {
  const e = document.createElement(tag);
  e.className = cls;
  if (text) e.textContent = text;
  return e;
}

/** Codul QR al configurației, ca <svg> (negru pe alb, margine de 4 module). */
function qrSvg(text: string) {
  const { data } = encode(text, { ecc: 'M', border: 4 });
  const n = data.length;
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', `0 0 ${n} ${n}`);
  svg.setAttribute('class', 'of-qr');
  let d = '';
  data.forEach((row, y) => row.forEach((on, x) => on && (d += `M${x} ${y}h1v1h-1z`)));
  const path = document.createElementNS(SVG, 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', '#0a0f1a');
  path.setAttribute('shape-rendering', 'crispEdges');
  svg.appendChild(path);
  return svg;
}

export function printOffer(o: Offer) {
  const now = new Date();
  const pad = (x: number) => String(x).padStart(2, '0');
  const number = `NVT-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;
  const date = new Intl.DateTimeFormat(o.locale, { dateStyle: 'long' }).format(now);

  const sheet = el('div', 'of-sheet');
  const head = el('header', 'of-head');
  const brand = el('div', 'of-brand');
  brand.appendChild(el('p', 'of-company', o.company.name));
  brand.appendChild(el('p', 'of-legal', o.company.legal));
  head.appendChild(brand);
  const meta = el('dl', 'of-meta');
  for (const [k, v] of [
    [o.t.number, number],
    [o.t.date, date],
  ]) {
    const row = el('div', '');
    row.appendChild(el('dt', '', k));
    row.appendChild(el('dd', '', v));
    meta.appendChild(row);
  }
  head.appendChild(meta);
  sheet.appendChild(head);

  sheet.appendChild(el('h1', 'of-title', o.t.title));
  sheet.appendChild(el('p', 'of-for', o.t.for));
  const list = el('ul', 'of-lines');
  for (const l of o.lines) {
    const li = el('li', 'of-line');
    const name = el('span', 'of-name', l.name);
    if (l.sub) name.appendChild(el('small', 'of-sub', l.sub));
    li.appendChild(name);
    li.appendChild(el('span', 'of-price', l.price));
    list.appendChild(li);
  }
  sheet.appendChild(list);

  const total = el('div', 'of-total');
  total.appendChild(el('span', '', o.total.label));
  total.appendChild(el('strong', '', o.total.value));
  sheet.appendChild(total);
  if (o.total.after) sheet.appendChild(el('p', 'of-after', o.total.after));
  if (o.monthly) sheet.appendChild(el('p', 'of-after', o.monthly));

  const foot = el('footer', 'of-foot');
  const notes = el('div', 'of-notes');
  notes.appendChild(el('p', 'of-validity', o.t.validity));
  notes.appendChild(el('p', '', o.t.note));
  const contact = el('p', 'of-contact');
  contact.appendChild(el('strong', '', `${o.t.contact}: `));
  contact.appendChild(
    document.createTextNode(`${o.company.phone} · ${o.company.email} · ${o.company.web}`),
  );
  notes.appendChild(contact);
  foot.appendChild(notes);
  const qr = el('figure', 'of-qrbox');
  qr.appendChild(qrSvg(o.url));
  qr.appendChild(el('figcaption', '', o.t.qr));
  foot.appendChild(qr);
  sheet.appendChild(foot);

  document.body.appendChild(sheet);
  document.documentElement.classList.add('of-printing');
  const title = document.title;
  document.title = `${o.t.title} ${number}`; // numele propus pentru fișierul PDF
  const done = () => {
    sheet.remove();
    document.documentElement.classList.remove('of-printing');
    document.title = title;
  };
  addEventListener('afterprint', done, { once: true });
  print();
}
