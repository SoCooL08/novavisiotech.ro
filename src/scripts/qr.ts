/**
 * Codul QR pentru recenzii Google (/cod-qr-recenzii-google/), în întregime în browser: linkul nu
 * pleacă nicăieri. uqr dă matricea codului; desenul îl facem noi (SVG pe pagină și pe card, PNG pe
 * canvas pentru descărcare), fără innerHTML.
 *
 * Linkurile acceptate: cel din „Cere recenzii” (g.page/r/…/review), formularul direct
 * (search.google.com/local/writereview?placeid=…), un Place ID (ChIJ…) sau, cu un avertisment,
 * un link de Maps (deschide profilul, nu direct formularul).
 */
import { encode } from 'uqr';
import type { QrClient } from '../i18n/qr';

const root = document.querySelector<HTMLElement>('[data-qr]');
const tEl = document.querySelector<HTMLTemplateElement>('template[data-qr-t]');
if (root && tEl) init(root, JSON.parse(tEl.innerHTML) as QrClient);

type Link = { url: string; warn?: boolean };

/** Linkul de recenzie din ce a lipit omul, sau `null` dacă nu e de la Google. */
function reviewLink(raw: string): Link | null {
  const text = raw.trim();
  if (/^ChIJ[\w-]{10,}$/.test(text))
    return { url: `https://search.google.com/local/writereview?placeid=${text}` };
  let u: URL;
  try {
    u = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^www\./, '');
  if (host === 'g.page' && u.pathname.startsWith('/r/')) return { url: u.href };
  if (host === 'search.google.com' && u.pathname.startsWith('/local/writereview'))
    return { url: u.href };
  if (/^(maps\.app\.goo\.gl|goo\.gl|maps\.google\.[a-z.]+|google\.[a-z.]+)$/.test(host))
    return { url: u.href, warn: true };
  return null;
}

const SVG = 'http://www.w3.org/2000/svg';

/** Calea SVG a modulelor negre (un dreptunghi 1 × 1 pe modul), cu marginea liberă inclusă. */
function qrPath(data: boolean[][]) {
  let d = '';
  data.forEach((row, y) => row.forEach((on, x) => on && (d += `M${x} ${y}h1v1h-1z`)));
  return d;
}

/** Desenează codul într-un <svg> existent (pagina și cardul). */
function drawSvg(svg: SVGSVGElement, data: boolean[][], dark: string, light: string) {
  const n = data.length;
  svg.setAttribute('viewBox', `0 0 ${n} ${n}`);
  svg.replaceChildren();
  const bg = document.createElementNS(SVG, 'rect');
  bg.setAttribute('width', String(n));
  bg.setAttribute('height', String(n));
  bg.setAttribute('fill', light);
  const path = document.createElementNS(SVG, 'path');
  path.setAttribute('d', qrPath(data));
  path.setAttribute('fill', dark);
  path.setAttribute('shape-rendering', 'crispEdges');
  // appendChild, nu append(): tipurile Cloudflare (wrangler types) redefinesc append()
  svg.appendChild(bg);
  svg.appendChild(path);
}

function download(blob: Blob, name: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function init(root: HTMLElement, t: QrClient) {
  const form = root.querySelector<HTMLFormElement>('[data-qr-form]')!;
  const input = form.querySelector<HTMLInputElement>('[name="link"]')!;
  const nameInput = form.querySelector<HTMLInputElement>('[name="firma"]')!;
  const msg = root.querySelector<HTMLElement>('[data-qr-msg]')!;
  const result = document.querySelector<HTMLElement>('[data-qr-result]')!;
  const card = result.querySelector<HTMLElement>('[data-qr-card]')!;
  // HTMLSelectElement se ceartă cu Element-ul din tipurile Cloudflare (remove()), de aici „unknown”
  const langSel = result.querySelector('[name="limba"]') as unknown as HTMLSelectElement;
  const themeSel = result.querySelector('[name="culori"]') as unknown as HTMLSelectElement;
  const testLink = result.querySelector<HTMLAnchorElement>('[data-qr-test]')!;

  let data: boolean[][] = [];
  let link = '';
  langSel.value = t.locale;

  const paintCard = () => {
    const words = t.cards[langSel.value as keyof typeof t.cards] ?? t.cards.ro;
    card.dataset.theme = themeSel.value;
    card.querySelector('[data-c-title]')!.textContent = words.title;
    card.querySelector('[data-c-text]')!.textContent = words.text;
    card.querySelector('[data-c-thanks]')!.textContent = words.thanks;
    card.querySelector('[data-c-name]')!.textContent = nameInput.value.trim();
    // negru pe alb și pe cardul închis: codurile inversate nu le citesc toate telefoanele
    drawSvg(card.querySelector('svg')!, data, '#0a0f1a', '#fff');
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const found = input.value.trim() ? reviewLink(input.value) : null;
    msg.dataset.kind = found ? (found.warn ? 'warn' : 'ok') : 'err';
    msg.textContent = !input.value.trim()
      ? t.empty
      : !found
        ? t.notGoogle
        : found.warn
          ? t.maps
          : t.ok;
    input.setAttribute('aria-invalid', String(!found));
    if (!found) return input.focus();
    link = found.url;
    data = encode(link, { ecc: 'Q', border: 4 }).data;
    testLink.href = link;
    paintCard();
    result.hidden = false;
    result.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  });

  for (const el of [langSel, themeSel])
    el.addEventListener('change', () => data.length && paintCard());
  nameInput.addEventListener('input', () => data.length && paintCard());

  result.querySelector('[data-qr-png]')!.addEventListener('click', () => {
    const scale = 24;
    const n = data.length;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = n * scale;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#000';
    data.forEach((row, y) =>
      row.forEach((on, x) => on && ctx.fillRect(x * scale, y * scale, scale, scale)),
    );
    canvas.toBlob((b) => b && download(b, `${t.file}.png`), 'image/png');
  });

  result.querySelector('[data-qr-svg]')!.addEventListener('click', () => {
    const n = data.length;
    const svg = `<svg xmlns="${SVG}" viewBox="0 0 ${n} ${n}" width="1024" height="1024"><rect width="${n}" height="${n}" fill="#fff"/><path d="${qrPath(data)}" fill="#000" shape-rendering="crispEdges"/></svg>`;
    download(new Blob([svg], { type: 'image/svg+xml' }), `${t.file}.svg`);
  });

  // 4 copii ale cardului pe o foaie A4 (stilurile de print sunt în QrReviewPage.astro)
  result.querySelector('[data-qr-print]')!.addEventListener('click', () => {
    const sheet = document.createElement('div');
    sheet.className = 'qr-sheet';
    for (let i = 0; i < 4; i++) sheet.appendChild(card.cloneNode(true));
    document.body.appendChild(sheet);
    document.documentElement.classList.add('qr-printing');
    const done = () => {
      sheet.remove();
      document.documentElement.classList.remove('qr-printing');
    };
    addEventListener('afterprint', done, { once: true });
    print();
  });
}
