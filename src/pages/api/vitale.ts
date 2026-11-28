/**
 * POST /api/vitale/: vitezele reale ale vizitatorilor (src/scripts/vitale.ts trimite la plecarea de
 * pe pagină). Un punct pe metrică în Analytics Engine (src/lib/raport.ts): metrica, pagina,
 * aprecierea Google (good / needs-improvement / poor), tipul navigării (inclusiv `prerender`, adică
 * pagină instant), telefon sau calculator, conexiunea, țara (de la Cloudflare) și valoarea
 * (ms; CLS × 1000). Fără cookie, fără IP, fără identificator.
 */
import type { APIRoute } from 'astro';
import { memoryWindow } from '../../lib/limite';
import { record, text } from '../../lib/raport';

export const prerender = false;

const METRICS = new Set(['LCP', 'INP', 'CLS', 'FCP', 'TTFB']);
/** Un vizitator trimite 1–3 rapoarte pe pagină; 60 pe minut per IP e mult peste nevoie. */
const overWindow = memoryWindow(60 * 1000, 60);

type Item = { n?: unknown; v?: unknown; r?: unknown; t?: unknown };

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const ip = request.headers.get('cf-connecting-ip') ?? clientAddress ?? '';
  if (ip && overWindow(ip)) return new Response(null, { status: 429 });
  const raw = await request.text();
  if (raw.length > 4000) return new Response(null, { status: 413 });
  let data: { page?: unknown; d?: unknown; c?: unknown; items?: unknown };
  try {
    data = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 400 });
  }
  const page = text(data.page, 200);
  if (!page.startsWith('/') || !Array.isArray(data.items))
    return new Response(null, { status: 400 });
  const country = text((request as { cf?: { country?: string } }).cf?.country, 2);

  for (const item of (data.items as Item[]).slice(0, 10)) {
    const name = text(item.n, 8);
    const value = Number(item.v);
    if (!METRICS.has(name) || !Number.isFinite(value) || value < 0 || value > 600_000) continue;
    record('VITALE', {
      indexes: [name],
      blobs: [
        name,
        page,
        text(item.r, 20),
        text(item.t, 24),
        text(data.d, 1),
        text(data.c, 8),
        country,
      ],
      doubles: [value],
    });
  }
  return new Response(null, { status: 204 });
};

export const ALL: APIRoute = () => new Response(null, { status: 405 });
