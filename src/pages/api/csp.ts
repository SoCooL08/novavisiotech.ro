/**
 * POST /api/csp/: rapoartele browserelor despre ce a blocat (sau ar fi blocat) politica de securitate.
 * Le cer antetele din public/_headers: `report-to csp` (Reporting API, Chrome: JSON
 * `application/reports+json`, o listă) și `report-uri /api/csp/` (Firefox, Safari:
 * `application/csp-report`, un obiect „csp-report”).
 *
 * Ce prinde: un script străin pus de o funcție Cloudflare sau de altcineva (politica „doar
 * raportare”), un `innerHTML` care ar încălca Trusted Types, o încercare de a pune site-ul
 * într-un iframe. Un punct pe raport în Analytics Engine (src/lib/raport.ts); din adrese rămâne
 * doar calea, fără parametri.
 */
import type { APIRoute } from 'astro';
import { memoryWindow } from '../../lib/limite';
import { pathOf, record, text } from '../../lib/raport';

export const prerender = false;

const overWindow = memoryWindow(60 * 1000, 60);

type Report = {
  directive: string;
  blocked: string;
  page: string;
  disposition: string;
  source: string;
  sample: string;
};

/** Ambele formate → aceleași câmpuri. */
function normalize(body: unknown): Report[] {
  const list = Array.isArray(body) ? body : [body];
  return list.flatMap((entry): Report[] => {
    const e = entry as Record<string, Record<string, unknown> | undefined>;
    // Reporting API: { type: 'csp-violation', body: { documentURL, blockedURL, effectiveDirective, … } }
    const b = e?.body;
    if (b && (e as { type?: string }).type === 'csp-violation')
      return [
        {
          directive: text(b.effectiveDirective, 40),
          blocked: pathOf(b.blockedURL),
          page: pathOf(b.documentURL),
          disposition: text(b.disposition, 12),
          source: pathOf(b.sourceFile),
          sample: text(b.sample, 80),
        },
      ];
    // report-uri: { 'csp-report': { 'document-uri', 'blocked-uri', 'effective-directive', … } }
    const r = e?.['csp-report'];
    if (r)
      return [
        {
          directive: text(r['effective-directive'] ?? r['violated-directive'], 40),
          blocked: pathOf(r['blocked-uri']),
          page: pathOf(r['document-uri']),
          disposition: text(r.disposition, 12),
          source: pathOf(r['source-file']),
          sample: text(r['script-sample'], 80),
        },
      ];
    return [];
  });
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const ip = request.headers.get('cf-connecting-ip') ?? clientAddress ?? '';
  if (ip && overWindow(ip)) return new Response(null, { status: 429 });
  const raw = await request.text();
  if (raw.length > 20_000) return new Response(null, { status: 413 });
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 400 });
  }
  for (const r of normalize(body).slice(0, 20)) {
    if (!r.directive) continue;
    record('CSP_RAPOARTE', {
      indexes: [r.directive],
      blobs: [r.directive, r.blocked, r.page, r.disposition, r.source, r.sample],
      doubles: [1],
    });
  }
  return new Response(null, { status: 204 });
};

export const ALL: APIRoute = () => new Response(null, { status: 405 });
