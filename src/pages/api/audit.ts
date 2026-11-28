/**
 * GET /api/audit/?url=firma.ro: auditul SEO instant de pe /audit-seo-gratuit/. Worker-ul descarcă
 * prima pagină a site-ului (doar HTML-ul, maximum 3 MB, 10 secunde) și o citește cu HTMLRewriter,
 * plus /robots.txt și sitemap-ul. Verificările și scorul: src/lib/audit-seo.ts.
 *
 * Siguranță: adresa trece prin aceeași regulă ca testul de viteză (`normalizeUrl`: fără IP-uri,
 * localhost sau porturi ciudate), iar `global_fetch_strictly_public` (wrangler.jsonc) oprește orice
 * cerere spre o adresă privată. Rezultatul stă 10 minute în cache; limita per IP: AUDIT_LIMIT pe
 * minut + 20 în 10 minute. Nu salvăm adresele.
 */
import type { APIRoute } from 'astro';
import { CHECKS, scoreOf, type AuditError, type Check } from '../../lib/audit-seo';
import { limited, memoryWindow } from '../../lib/limite';
import { normalizeUrl } from '../../lib/pagespeed';

export const prerender = false;

const CACHE_SECONDS = 600;
const MAX_BYTES = 3_000_000;
const UA =
  'Mozilla/5.0 (compatible; NovaVisioTechAudit/1.0; +https://novavisiotech.ro/audit-seo-gratuit/)';
const overWindow = memoryWindow(10 * 60 * 1000, 20);

const fail = (error: AuditError, status: number) =>
  Response.json({ error }, { status, headers: { 'Cache-Control': 'no-store' } });

const edgeCache = (): Cache | undefined =>
  (globalThis as { caches?: { default?: Cache } }).caches?.default;

const get = (url: string, ms: number) =>
  fetch(url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(ms),
    headers: { 'User-Agent': UA, Accept: 'text/html,application/xhtml+xml,*/*;q=0.8' },
  });

/** Ce citim din HTML. */
type Page = {
  lang: string;
  title: string;
  description: string | null;
  robots: string;
  viewport: string;
  canonical: string;
  ogTitle: boolean;
  ogImage: boolean;
  h1: number;
  images: number;
  noAlt: number;
  tel: number;
  ldJson: string[];
};

async function readPage(html: string): Promise<Page> {
  const p: Page = {
    lang: '',
    title: '',
    description: null,
    robots: '',
    viewport: '',
    canonical: '',
    ogTitle: false,
    ogImage: false,
    h1: 0,
    images: 0,
    noAlt: 0,
    tel: 0,
    ldJson: [],
  };
  let ld = -1;
  // titlul paginii = primul <title> din document care nu e într-un SVG (ca document.title):
  // paginile vechi îl pun și în <body>. 0 = încă nu, 1 = îl citim, 2 = gata
  let svgDepth = 0;
  let titleState = 0;
  const rewriter = new HTMLRewriter()
    .on('html', { element: (e) => void (p.lang = e.getAttribute('lang') ?? '') })
    .on('svg', {
      element(e) {
        svgDepth++;
        e.onEndTag(() => void svgDepth--);
      },
    })
    .on('title', {
      element(e) {
        if (svgDepth || titleState) return;
        titleState = 1;
        e.onEndTag(() => void (titleState = 2));
      },
      text: (t) => void (titleState === 1 && (p.title += t.text)),
    })
    .on('meta', {
      element(e) {
        const name = (e.getAttribute('name') ?? e.getAttribute('property') ?? '').toLowerCase();
        const content = e.getAttribute('content') ?? '';
        if (name === 'description') p.description = content;
        else if (name === 'robots' || name === 'googlebot') p.robots += ` ${content}`;
        else if (name === 'viewport') p.viewport = content;
        else if (name === 'og:title') p.ogTitle = !!content;
        else if (name === 'og:image') p.ogImage = !!content;
      },
    })
    .on('link[rel="canonical"]', {
      element: (e) => void (p.canonical = e.getAttribute('href') ?? ''),
    })
    .on('h1', { element: () => void p.h1++ })
    .on('img', {
      element(e) {
        p.images++;
        if (e.getAttribute('alt') === null) p.noAlt++;
      },
    })
    .on('a[href^="tel:"]', { element: () => void p.tel++ })
    .on('script[type="application/ld+json"]', {
      element: () => void (ld = p.ldJson.push('') - 1),
      text: (t) => void (ld >= 0 && (p.ldJson[ld] += t.text)),
    });
  await rewriter.transform(new Response(html)).arrayBuffer();
  return p;
}

/** Tipurile schema.org din JSON-LD (inclusiv din @graph). */
function schemaTypes(blocks: string[]): string[] {
  const types = new Set<string>();
  const walk = (x: unknown) => {
    if (Array.isArray(x)) return x.forEach(walk);
    if (!x || typeof x !== 'object') return;
    const o = x as Record<string, unknown>;
    const t = o['@type'];
    for (const v of Array.isArray(t) ? t : [t]) if (typeof v === 'string') types.add(v);
    if (o['@graph']) walk(o['@graph']);
  };
  for (const b of blocks) {
    try {
      walk(JSON.parse(b));
    } catch {
      // un bloc stricat nu oprește auditul
    }
  }
  return [...types];
}

/** robots.txt: blochează tot site-ul pentru toți roboții? Ce sitemap-uri declară? */
async function readRobots(origin: string) {
  try {
    const res = await get(`${origin}/robots.txt`, 5000);
    if (!res.ok) return { found: false, blocksAll: false, sitemaps: [] as string[] };
    const text = (await res.text()).slice(0, 100_000);
    const sitemaps = [...text.matchAll(/^\s*sitemap:\s*(\S+)/gim)].map((m) => m[1]);
    let star = false;
    let blocksAll = false;
    for (const line of text.split(/\r?\n/)) {
      const [k, ...rest] = line.split(':');
      const key = k.trim().toLowerCase();
      const value = rest.join(':').trim();
      if (key === 'user-agent') star = value === '*';
      else if (star && key === 'disallow' && value === '/') blocksAll = true;
    }
    return { found: true, blocksAll, sitemaps };
  } catch {
    return { found: false, blocksAll: false, sitemaps: [] as string[] };
  }
}

async function hasSitemap(origin: string, declared: string[]) {
  if (declared.length) return true;
  for (const path of ['/sitemap.xml', '/sitemap_index.xml', '/sitemap-index.xml']) {
    try {
      const res = await get(`${origin}${path}`, 5000);
      if (res.ok && /<(urlset|sitemapindex)\b/.test((await res.text()).slice(0, 2000))) return true;
    } catch {
      // încercăm următoarea adresă
    }
  }
  return false;
}

export const GET: APIRoute = async ({ request, clientAddress, url }) => {
  const target = normalizeUrl(url.searchParams.get('url') ?? '');
  if (!target) return fail('invalid', 400);

  const cache = edgeCache();
  const key = new Request(
    `https://novavisiotech.ro/api/audit/cache?u=${encodeURIComponent(target)}`,
  );
  const hit = await cache?.match(key).catch(() => undefined);
  if (hit) return hit;

  const ip = request.headers.get('cf-connecting-ip') ?? clientAddress ?? '';
  if (await limited('AUDIT_LIMIT', ip, overWindow)) return fail('limit', 429);

  let res: Response;
  try {
    res = await get(target, 10_000);
  } catch {
    return fail('unreachable', 422);
  }
  if (!res.ok) return fail('unreachable', 422);
  if (!/html/i.test(res.headers.get('content-type') ?? '')) return fail('notHtml', 422);
  if (Number(res.headers.get('content-length') ?? 0) > MAX_BYTES) return fail('failed', 422);
  const html = (await res.text()).slice(0, MAX_BYTES);
  const final = new URL(res.url || target);

  let page: Page;
  try {
    page = await readPage(html);
  } catch (e) {
    console.error('audit:', e);
    return fail('failed', 502);
  }
  const robots = await readRobots(final.origin);
  const sitemap = await hasSitemap(final.origin, robots.sitemaps);
  const xRobots = res.headers.get('x-robots-tag') ?? '';
  const noindex = /noindex/i.test(page.robots + xRobots);
  const title = page.title.trim().replace(/\s+/g, ' ');
  const desc = page.description?.trim() ?? '';
  const types = schemaTypes(page.ldJson);

  const checks: Check[] = [
    { id: 'indexable', status: noindex ? 'fail' : 'ok' },
    { id: 'https', status: final.protocol === 'https:' ? 'ok' : 'fail' },
    {
      id: 'title',
      status: !title ? 'fail' : title.length < 15 || title.length > 65 ? 'warn' : 'ok',
      value: title.slice(0, 120),
    },
    {
      id: 'description',
      status: !desc ? 'fail' : desc.length < 70 || desc.length > 165 ? 'warn' : 'ok',
      value: desc.slice(0, 200),
    },
    {
      id: 'h1',
      status: page.h1 === 1 ? 'ok' : page.h1 === 0 ? 'fail' : 'warn',
      value: String(page.h1),
    },
    { id: 'viewport', status: /width\s*=\s*device-width/i.test(page.viewport) ? 'ok' : 'fail' },
    {
      id: 'robots',
      status: robots.blocksAll ? 'fail' : robots.found ? 'ok' : 'warn',
    },
    { id: 'sitemap', status: sitemap ? 'ok' : 'warn' },
    { id: 'canonical', status: page.canonical ? 'ok' : 'warn' },
    { id: 'lang', status: page.lang ? 'ok' : 'warn', value: page.lang },
    {
      id: 'alt',
      status:
        page.noAlt === 0 ? 'ok' : page.noAlt <= Math.max(1, page.images / 10) ? 'warn' : 'fail',
      value: `${page.noAlt}/${page.images}`,
    },
    {
      id: 'og',
      status: page.ogTitle && page.ogImage ? 'ok' : page.ogTitle || page.ogImage ? 'warn' : 'fail',
    },
    { id: 'schema', status: types.length ? 'ok' : 'warn', value: types.slice(0, 6).join(', ') },
    { id: 'tel', status: page.tel ? 'ok' : 'warn' },
  ];
  checks.sort(
    (a, b) => CHECKS.findIndex((c) => c.id === a.id) - CHECKS.findIndex((c) => c.id === b.id),
  );

  const out = Response.json(
    { url: final.href, score: scoreOf(checks), checks },
    { headers: { 'Cache-Control': `public, max-age=${CACHE_SECONDS}` } },
  );
  await cache?.put(key, out.clone()).catch(() => undefined);
  return out;
};
