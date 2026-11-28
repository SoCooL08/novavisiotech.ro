/**
 * Vitezele reale ale vizitatorilor: LCP, INP, CLS, FCP și TTFB, măsurate de biblioteca web-vitals
 * (Google) în browserul omului și trimise la /api/vitale/ când pleacă de pe pagină (sendBeacon).
 *
 * Se încarcă după idle (site.ts), deci nu concurează cu LCP-ul; web-vitals citește și intrările
 * de dinainte (`buffered`). Ce pleacă: pagina, metrica, valoarea, aprecierea Google, tipul
 * navigării (`prerender` = pagină instant), telefon/calculator și conexiunea. Fără cookie și fără
 * identificator (pagina legală o spune).
 */
import { onCLS, onFCP, onINP, onLCP, onTTFB, type Metric } from 'web-vitals';

const queue: { n: string; v: number; r: string; t: string }[] = [];
const device = matchMedia('(pointer: coarse)').matches ? 'm' : 'd';
const connection =
  (navigator as Navigator & { connection?: { effectiveType?: string } }).connection
    ?.effectiveType ?? '';

const add = (m: Metric) =>
  queue.push({
    n: m.name,
    // CLS e fără unitate (0,05): ×1000, ca toate valorile să fie numere întregi
    v: Math.round(m.name === 'CLS' ? m.value * 1000 : m.value),
    r: m.rating,
    t: m.navigationType,
  });

const flush = () => {
  if (!queue.length) return;
  const body = JSON.stringify({ page: location.pathname, d: device, c: connection, items: queue });
  queue.length = 0;
  navigator.sendBeacon?.('/api/vitale/', new Blob([body], { type: 'application/json' }));
};

for (const on of [onCLS, onFCP, onINP, onLCP, onTTFB]) on(add);
// după ascultătorii web-vitals (înregistrați mai sus), deci cu valorile finale
addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && flush());
addEventListener('pagehide', flush);
