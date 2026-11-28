/**
 * Încărcarea novavisiotech.ro în testul Google PageSpeed Insights, pentru cursa de pe
 * /test-viteza-site/ (SpeedReport.astro): aceleași condiții ca testul vizitatorului (telefon de
 * gamă medie pe 4G lent, respectiv calculator). Cadrele (filmstrip) stau în public/viteza-noi/,
 * LCP-ul e din același test.
 *
 * Refăcut pe 29 oct 2026 din /api/viteza/?url=novavisiotech.ro&strategy=mobile|desktop
 * (Lighthouse 13.5.0, performanță 100 pe ambele). Când se schimbă mult prima pagină, rulează din
 * nou testul și înlocuiește imaginile, `lcp` și momentele cadrelor.
 */
import type { Strategy } from '../lib/pagespeed';

const frames = (name: string, ms: number[]) =>
  ms.map((at, i) => ({ ms: at, src: `/viteza-noi/${name}-${i + 1}.jpg` }));

export const VITEZA_NOI: {
  testedAt: string;
  runs: Record<Strategy, { lcp: number; frames: { ms: number; src: string }[] }>;
} = {
  testedAt: '2026-10-29',
  runs: {
    mobile: {
      lcp: 1501,
      frames: frames('telefon', [393, 786, 1179, 1573, 1966, 2359, 2752, 3145]),
    },
    desktop: {
      lcp: 453,
      frames: frames('desktop', [375, 750, 1125, 1500, 1875, 2250, 2625, 3000]),
    },
  },
};
