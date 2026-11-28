/**
 * Câmpul de puncte: o rețea fină de puncte, aproape invizibilă, care se aprinde în mentă și se dă
 * puțin la o parte în jurul cursorului (27 nov 2026, după site-urile de produs premiate: Vercel,
 * Linear). Apare în hero-ul paginilor interioare (`.page-hero`) și oriunde e `[data-dots]` (hero-ul
 * primei pagini, finalul „Hai să vorbim”). Doar cu mouse și fără „reduce motion” (condițiile în
 * site.ts); pe telefon secțiunile rămân cum erau.
 *
 * Costul: un canvas pe secțiune, desenat doar cât cursorul se mișcă în ea (și o jumătate de secundă
 * după, cât se stinge); în rest, un singur desen static. Canvas absolut în spatele conținutului
 * (secțiunile au `isolate`), deci nimic nu se mișcă în layout (CLS 0).
 */
const GAP = 26;
const RADIUS = 220;
const css = getComputedStyle(document.documentElement);
const mint = css.getPropertyValue('--color-mint').trim() || '#5ee6b0';
const base = css.getPropertyValue('--color-text-2').trim() || '#8a94a6';

function field(host: HTMLElement) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  // stilurile prin CSSOM: CSP-ul blochează doar atributele style="" din HTML
  Object.assign(canvas.style, {
    position: 'absolute',
    inset: '0',
    width: '100%',
    height: '100%',
    zIndex: '-1',
    pointerEvents: 'none',
    opacity: '0',
    transition: 'opacity 0.8s ease',
    // hero-urile se sting spre secțiunea următoare; restul, spre margini
    maskImage: host.matches('.page-hero, [data-dots="hero"]')
      ? 'linear-gradient(to bottom, #000 55%, transparent)'
      : 'radial-gradient(ellipse at center, #000 35%, transparent 75%)',
  });
  host.insertAdjacentElement('afterbegin', canvas);
  const ctx = canvas.getContext('2d')!;

  let w = 0;
  let h = 0;
  let mx = -9999;
  let my = -9999;
  // cât de aprins e câmpul (0 = static); crește când cursorul intră, scade când iese
  let glow = 0;
  let target = 0;
  let raf = 0;

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const ox = (w % GAP) / 2;
    for (let y = GAP / 2; y < h; y += GAP) {
      for (let x = ox; x < w; x += GAP) {
        const dx = x - mx;
        const dy = y - my;
        const d = Math.hypot(dx, dy);
        const t = glow > 0 && d < RADIUS ? (1 - d / RADIUS) ** 2 * glow : 0;
        // punctele aprinse se dau puțin la o parte din drumul cursorului
        const push = d > 0 ? (t * 7) / d : 0;
        ctx.globalAlpha = 0.08 + t * 0.9;
        ctx.fillStyle = t > 0.04 ? mint : base;
        ctx.beginPath();
        ctx.arc(x + dx * push, y + dy * push, 1 + t * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  };

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = host.clientWidth;
    h = host.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  };

  const loop = () => {
    glow += (target - glow) * 0.12;
    draw();
    // un cadru nou doar cât lumina crește sau scade; cu cursorul oprit nu se mai desenează nimic
    if (Math.abs(target - glow) > 0.01) raf = requestAnimationFrame(loop);
    else {
      glow = target;
      draw();
      raf = 0;
    }
  };
  const start = () => {
    if (!raf) raf = requestAnimationFrame(loop);
  };

  host.addEventListener('pointermove', (e) => {
    const r = host.getBoundingClientRect();
    mx = e.clientX - r.left;
    my = e.clientY - r.top;
    target = 1;
    start();
  });
  host.addEventListener('pointerleave', () => {
    target = 0;
    start();
  });

  new ResizeObserver(resize).observe(host);
  requestAnimationFrame(() => (canvas.style.opacity = '1'));
}

document.querySelectorAll<HTMLElement>('.page-hero, [data-dots]').forEach(field);

export {};
