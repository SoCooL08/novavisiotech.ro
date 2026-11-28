/**
 * GET /api/domeniu/?nume=Cafeneaua din Piața Mică: verificarea de domeniu de pe
 * /verificare-domeniu-ro/. Domeniile vin din `candidates()` (src/lib/domenii.ts), deci ruta nu
 * verifică altceva decât variantele numelui scris de om (maximum 4).
 *
 * - .ro: whois.rotld.ro (TCP, portul 43): „No entries found” = liber, „Registered On:” = ocupat;
 * - .eu: whois.eu (TCP, portul 43): „Status: AVAILABLE” = liber;
 * - .com: RDAP Verisign: 404 = liber, 200 = ocupat (data din evenimentul „registration”).
 *
 * Fiecare domeniu stă 10 minute în cache-ul Cloudflare, iar cererile sunt limitate per IP (limita
 * Cloudflare pe minut + 20 în 10 minute), ca să nu ajungem pe lista neagră a registrelor. Nu
 * salvăm ce se caută.
 */
import type { APIRoute } from 'astro';
import { connect } from 'cloudflare:sockets';
import { candidates, type DomainResult } from '../../lib/domenii';
import { limited, memoryWindow } from '../../lib/limite';

export const prerender = false;

const CACHE_SECONDS = 600;
const TIMEOUT_MS = 8000;
const overWindow = memoryWindow(10 * 60 * 1000, 20);

const edgeCache = (): Cache | undefined =>
  (globalThis as { caches?: { default?: Cache } }).caches?.default;

const withTimeout = <T>(p: Promise<T>): Promise<T> =>
  Promise.race([
    p,
    new Promise<T>((_, rej) => setTimeout(() => rej(new Error('timeout')), TIMEOUT_MS)),
  ]);

/** Răspunsul complet al unui server whois (portul 43) pentru `query`. */
async function whois(hostname: string, query: string): Promise<string> {
  const socket = connect({ hostname, port: 43 });
  const writer = socket.writable.getWriter();
  await writer.write(new TextEncoder().encode(`${query}\r\n`));
  writer.releaseLock();
  let text = '';
  const reader = socket.readable.pipeThrough(new TextDecoderStream()).getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    text += value;
    if (text.length > 20_000) break;
  }
  await socket.close().catch(() => undefined);
  return text;
}

async function lookup(domain: string): Promise<DomainResult> {
  const tld = domain.slice(domain.lastIndexOf('.') + 1);
  if (tld === 'ro') {
    const text = await whois('whois.rotld.ro', domain);
    if (/No entries found/i.test(text)) return { domain, status: 'liber' };
    const since = text.match(/Registered On:\s*(\d{4}-\d{2}-\d{2})/)?.[1];
    return /Domain Name:/i.test(text) ? { domain, status: 'ocupat', since } : unknown(domain);
  }
  if (tld === 'eu') {
    const text = await whois('whois.eu', domain);
    if (/Status:\s*AVAILABLE/i.test(text)) return { domain, status: 'liber' };
    return /Domain:/i.test(text) ? { domain, status: 'ocupat' } : unknown(domain);
  }
  const res = await fetch(`https://rdap.verisign.com/com/v1/domain/${domain}`, {
    headers: { Accept: 'application/rdap+json' },
  });
  if (res.status === 404) return { domain, status: 'liber' };
  if (!res.ok) return unknown(domain);
  const data = (await res.json()) as { events?: { eventAction?: string; eventDate?: string }[] };
  const since = data.events?.find((e) => e.eventAction === 'registration')?.eventDate?.slice(0, 10);
  return { domain, status: 'ocupat', since };
}

const unknown = (domain: string): DomainResult => ({ domain, status: 'necunoscut' });

/** Rezultatul unui domeniu: din cache (10 minute) sau întrebat acum. */
async function check(domain: string): Promise<DomainResult> {
  const cache = edgeCache();
  const key = new Request(`https://novavisiotech.ro/api/domeniu/cache/${domain}`);
  const hit = await cache?.match(key).catch(() => undefined);
  if (hit) return (await hit.json()) as DomainResult;
  let result: DomainResult;
  try {
    result = await withTimeout(lookup(domain));
  } catch (e) {
    console.error('domeniu:', domain, e);
    return unknown(domain);
  }
  if (result.status !== 'necunoscut') {
    const out = Response.json(result, {
      headers: { 'Cache-Control': `public, max-age=${CACHE_SECONDS}` },
    });
    await cache?.put(key, out).catch(() => undefined);
  }
  return result;
}

export const GET: APIRoute = async ({ request, clientAddress, url }) => {
  const name = (url.searchParams.get('nume') ?? '').slice(0, 120);
  const domains = candidates(name);
  if (!domains.length)
    return Response.json(
      { error: 'invalid' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } },
    );
  const ip = request.headers.get('cf-connecting-ip') ?? clientAddress ?? '';
  if (await limited('DOMAIN_LIMIT', ip, overWindow))
    return Response.json(
      { error: 'limit' },
      { status: 429, headers: { 'Cache-Control': 'no-store' } },
    );
  const results = await Promise.all(domains.map(check));
  return Response.json({ results }, { headers: { 'Cache-Control': 'no-store' } });
};
