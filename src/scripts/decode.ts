/**
 * Etichetele mici (`.eyebrow`, stil „[02] · CE FACEM”) se „decodează” când intră în ecran: literele
 * trec prin caractere aleatorii și se așază de la stânga la dreapta, ca pe un terminal (27 nov 2026,
 * Serban: „caută design de pe alte site-uri care rup”; efectul-semnătură al portofoliilor de developeri).
 *
 * - Fontul e mono, deci lățimea nu se schimbă (CLS 0).
 * - Textul real rămâne pentru cititoarele de ecran (`sr-only`); doar copia vizibilă (aria-hidden) se animă.
 * - Etichetele deja vizibile la încărcare nu se animă (s-ar „strica” singure după o secundă).
 * - Se încarcă din site.ts după idle, doar fără „reduce motion”.
 */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/';
const DURATION = 650;
// caracterele care rămân pe loc: spațiile și separatorii dau ritmul etichetei
const KEEP = /[\s·\-[\]().,:/|]/;

function split(el: HTMLElement) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) {
    const n = walker.currentNode as Text;
    if (n.data.trim()) nodes.push(n);
  }
  return nodes.map((n) => {
    const real = document.createElement('span');
    real.className = 'sr-only';
    real.textContent = n.data;
    const shown = document.createElement('span');
    shown.setAttribute('aria-hidden', 'true');
    shown.textContent = n.data;
    n.replaceWith(real, shown);
    return { shown, text: n.data };
  });
}

function play(parts: { shown: HTMLElement; text: string }[]) {
  const start = performance.now();
  const frame = (now: number) => {
    const p = Math.min(1, (now - start) / DURATION);
    for (const { shown, text } of parts) {
      let out = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        // fiecare literă se așază la momentul ei; până atunci, un caracter aleatoriu
        const at = 0.15 + (i / text.length) * 0.8;
        out += p >= at || KEEP.test(ch) ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      shown.textContent = out;
    }
    if (p < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

const labels = [...document.querySelectorAll<HTMLElement>('main .eyebrow')].filter(
  (el) => !el.closest('[aria-hidden="true"]') && el.textContent?.trim(),
);

if (labels.length) {
  let first = true;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        // la prima citire, ce e deja în ecran rămâne cum e
        if (!first) play(split(e.target as HTMLElement));
      }
      first = false;
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  labels.forEach((el) => io.observe(el));
}

export {};
