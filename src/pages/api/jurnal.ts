/**
 * GET /api/jurnal/: „construit în public”, live: ora ultimului commit și câte commit-uri azi pe
 * site, Mai e loc? și Azi Pot (src/lib/jurnal.ts), pentru secțiunea „Laboratorul” de pe prima pagină.
 *
 * - Cheia: `GITHUB_TOKEN` (secret în Cloudflare, `pnpm wrangler secret put GITHUB_TOKEN`), un token
 *   fine-grained doar pentru citire pe cele 3 repo-uri (Contents: read). Fără ea: 503 `config`,
 *   iar pagina rămâne cu cifrele din activitate.json, puse la build.
 * - Cache 5 minute la margine (Cache API), ca GitHub să fie întrebat cel mult o dată la 5 minute,
 *   oricâți vizitatori ar fi. Ora relativă („acum 25 min”) o calculează pagina, deci nu se învechește.
 * - Pentru aplicații ies doar ore și numere, fără mesaje (repo-uri private).
 */
import type { APIRoute } from 'astro';
import { GITHUB_TOKEN } from 'astro:env/server';
import { bucharestDayStart, query, summarize } from '../../lib/jurnal';

export const prerender = false;

const TTL = 300;

const reply = (body: Record<string, unknown>, status: number, maxAge = 0) =>
  Response.json(body, {
    status,
    headers: {
      'Cache-Control': maxAge ? `public, max-age=60, s-maxage=${maxAge}` : 'no-store',
    },
  });

export const GET: APIRoute = async ({ url }) => {
  if (!GITHUB_TOKEN) return reply({ error: 'config' }, 503);

  const cache = (caches as unknown as { default: Cache }).default;
  const key = new Request(new URL('/api/jurnal/', url).href);
  const hit = await cache.match(key);
  if (hit) return hit;

  const now = new Date();
  const since = bucharestDayStart(now);
  let res: Response;
  try {
    res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
        'Content-Type': 'application/json',
        'User-Agent': 'novavisiotech-site',
      },
      body: JSON.stringify({ query: query(), variables: { since } }),
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    return reply({ error: 'upstream' }, 502);
  }
  if (!res.ok) return reply({ error: 'upstream', status: res.status }, 502);
  const json = (await res.json()) as { data?: Record<string, never> | null; errors?: unknown[] };
  if (!json.data) return reply({ error: 'upstream' }, 502);

  const out = reply({ ...summarize(json.data, since, now) }, 200, TTL);
  await cache.put(key, out.clone());
  return out;
};
