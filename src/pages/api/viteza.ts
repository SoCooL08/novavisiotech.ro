/**
 * GET /api/viteza/?url=firma.ro&strategy=mobile&lang=ro: testul de viteză de pe /test-viteza-site/.
 * Rulează în Worker-ul Cloudflare și cere testul de la Google PageSpeed Insights (Lighthouse pe
 * serverele Google), deci noi nu deschidem site-ul testat.
 *
 * 1. verifică adresa (aceeași regulă ca în browser, `normalizeUrl`);
 * 2. un rezultat cerut în ultimele 30 de minute vine din cache-ul Cloudflare (instant, fără cota Google);
 * 3. limitează testele noi per IP: limita Cloudflare pe minut + 8 în 10 minute (src/lib/limite.ts),
 *    ca nimeni să nu consume singur cota Google a cheii;
 * 4. cheia PageSpeed (`PAGESPEED_API_KEY`, secret) rămâne pe server. Fără ea Google dă des 429,
 *    iar pagina îl trimite pe om pe pagespeed.web.dev cu adresa completată.
 *
 * Răspunde `SpeedResult` (src/lib/pagespeed.ts) sau `{ error: SpeedError }`.
 */
import type { APIRoute } from 'astro';
import { PAGESPEED_API_KEY } from 'astro:env/server';
import {
  normalizeUrl,
  PSI_FIELDS,
  reducePsi,
  type PsiResponse,
  type SpeedError,
  type Strategy,
} from '../../lib/pagespeed';
import { limited, memoryWindow } from '../../lib/limite';

export const prerender = false;

const PSI = 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed';
const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo'];
const LANGS = ['ro', 'en', 'de'];
/** Google termină de obicei în 15–40 s; peste un minut renunțăm. */
const TIMEOUT_MS = 60_000;
const CACHE_SECONDS = 30 * 60;
/** 8 teste noi în 10 minute per IP, peste limita Cloudflare de 4 pe minut. */
const overWindow = memoryWindow(10 * 60 * 1000, 8);

const fail = (error: SpeedError, status: number) =>
  Response.json({ error }, { status, headers: { 'Cache-Control': 'no-store' } });

/** Cache-ul Cloudflare (lipsește pe workers.dev și uneori local, atunci testul rulează mereu). */
const edgeCache = (): Cache | undefined =>
  (globalThis as { caches?: { default?: Cache } }).caches?.default;

async function runPsi(target: string, strategy: Strategy, lang: string, fields: boolean) {
  const q = new URLSearchParams({ url: target, strategy, locale: lang });
  for (const c of CATEGORIES) q.append('category', c);
  if (fields) q.set('fields', PSI_FIELDS);
  if (PAGESPEED_API_KEY) q.set('key', PAGESPEED_API_KEY);
  return fetch(`${PSI}?${q}`, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { Accept: 'application/json' },
  });
}

/** Eroarea Google → codul pe care îl explică pagina. */
function errorOf(status: number, message: string): SpeedError {
  if (status === 429 || status === 403) return 'quota';
  // „Lighthouse returned error: FAILED_DOCUMENT_REQUEST / DNS_FAILURE / NO_FCP …”
  if (
    /Lighthouse returned error|FAILED_DOCUMENT|ERRORED_DOCUMENT|DNS_FAILURE|NO_FCP/i.test(message)
  )
    return 'unreachable';
  return 'failed';
}

export const GET: APIRoute = async ({ request, clientAddress }) => {
  const params = new URL(request.url).searchParams;
  const target = normalizeUrl(params.get('url') ?? '');
  if (!target) return fail('invalid', 400);
  const strategy: Strategy = params.get('strategy') === 'desktop' ? 'desktop' : 'mobile';
  const lang = LANGS.includes(params.get('lang') ?? '') ? params.get('lang')! : 'ro';

  const cache = edgeCache();
  const key = new Request(
    `https://novavisiotech.ro/api/viteza/cache/?${new URLSearchParams({ u: target, s: strategy, l: lang })}`,
  );
  const cached = await cache?.match(key);
  if (cached) return cached;

  const ip = request.headers.get('cf-connecting-ip') ?? clientAddress ?? '';
  if (await limited('SPEED_LIMIT', ip, overWindow)) return fail('limit', 429);

  let res: Response;
  try {
    res = await runPsi(target, strategy, lang, true);
    // dacă Google refuză selecția de câmpuri, cerem raportul întreg (mai mare, dar merge)
    if (res.status === 400) {
      const text = await res.text();
      if (/field/i.test(text) && !/Lighthouse returned error/i.test(text)) {
        res = await runPsi(target, strategy, lang, false);
      } else {
        return fail(errorOf(400, text), 422);
      }
    }
  } catch (e) {
    const timeout = e instanceof Error && (e.name === 'TimeoutError' || e.name === 'AbortError');
    console.error('viteza:', e);
    return fail(timeout ? 'timeout' : 'failed', timeout ? 504 : 502);
  }

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    console.error('viteza: PageSpeed', res.status, text.slice(0, 300));
    const error = errorOf(res.status, text);
    return fail(error, error === 'quota' ? 503 : error === 'unreachable' ? 422 : 502);
  }

  let body: string;
  try {
    body = JSON.stringify(reducePsi((await res.json()) as PsiResponse, strategy));
  } catch (e) {
    const unreachable = e instanceof Error && e.message === 'unreachable';
    if (!unreachable) console.error('viteza:', e);
    return fail(unreachable ? 'unreachable' : 'failed', unreachable ? 422 : 502);
  }

  const out = new Response(body, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': `public, max-age=${CACHE_SECONDS}`,
    },
  });
  await cache?.put(key, out.clone()).catch(() => undefined);
  return out;
};

// Orice altă metodă: testul se pornește de pe pagină.
export const ALL: APIRoute = ({ redirect }) => redirect('/test-viteza-site/', 303);
