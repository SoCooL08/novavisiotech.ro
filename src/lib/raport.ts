/**
 * Unde ajung măsurătorile trimise de browsere (/api/vitale/, /api/csp/, /api/click/): în Workers
 * Analytics Engine, prin binding-urile `analytics_engine_datasets` din wrangler.jsonc. Fără binding
 * (dev, o configurație veche) le scrie în log, ca să se vadă în `astro dev` și în Workers Logs.
 *
 * Citirea datelor: dash.cloudflare.com → Workers & Pages → Analytics Engine (SQL API), ex.
 * `SELECT blob1 AS metrica, quantileWeighted(0.75)(double1, _sample_interval) AS p75
 *  FROM nvt_vitale WHERE timestamp > NOW() - INTERVAL '7' DAY GROUP BY metrica`.
 * Conversațiile pe pagini: `SELECT blob1 AS tip, blob2 AS pagina, SUM(_sample_interval) AS n
 *  FROM nvt_clickuri WHERE timestamp > NOW() - INTERVAL '30' DAY GROUP BY tip, pagina ORDER BY n DESC`
 * (raportul gata făcut: `node scripts/clickuri.mjs`).
 */
import { env } from 'cloudflare:workers';

export type Dataset = 'VITALE' | 'CSP_RAPOARTE' | 'CLICKURI';
type Point = { indexes: string[]; blobs: string[]; doubles: number[] };

export function record(dataset: Dataset, point: Point) {
  const target = env[dataset] as AnalyticsEngineDataset | undefined;
  // în dev, binding-ul simulat nu arată nimic: punctul apare și în log
  if (import.meta.env.DEV && target) console.log(JSON.stringify({ dataset, ...point }));
  try {
    if (target) return target.writeDataPoint(point);
  } catch (e) {
    console.error(`raport: ${dataset}`, e);
  }
  console.log(JSON.stringify({ dataset, ...point }));
}

/** Doar calea unei adrese (fără parametri și fără fragment), ca în rapoarte să nu ajungă date din URL. */
export const pathOf = (url: unknown) => {
  if (typeof url !== 'string' || !url) return '';
  // cuvintele-cheie din rapoarte rămân cum sunt: „inline”, „eval”, „trusted-types-sink”
  if (!/[/:]/.test(url)) return url.slice(0, 40);
  try {
    const u = new URL(url, 'https://novavisiotech.ro');
    return u.origin === 'https://novavisiotech.ro' ? u.pathname : `${u.origin}${u.pathname}`;
  } catch {
    return url.slice(0, 40); // „inline”, „eval”, „trusted-types-sink”
  }
};

/** Textul unui câmp, tăiat la `max` caractere (Analytics Engine: blob-urile au ~5 KB în total). */
export const text = (value: unknown, max = 120) =>
  typeof value === 'string' ? value.slice(0, max) : '';
