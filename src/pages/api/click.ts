/**
 * POST /api/click/: o conversație pornită de pe site (src/scripts/clickuri.ts trimite la click pe
 * WhatsApp, telefon sau email). Un punct în Analytics Engine (setul `nvt_clickuri`, src/lib/raport.ts):
 * tipul, pagina, zona paginii (secțiunea, meniul, bara de jos), începutul mesajului WhatsApp
 * precompletat de noi (spune pachetul sau serviciul), telefon sau calculator și țara (de la
 * Cloudflare). Formularul trimis apare în același set, scris de /api/contact/. Fără cookie, fără IP,
 * fără identificator.
 */
import type { APIRoute } from 'astro';
import { memoryWindow } from '../../lib/limite';
import { record, text } from '../../lib/raport';

export const prerender = false;

const KINDS = new Set(['whatsapp', 'telefon', 'email']);
/** Un om dă câteva click-uri pe minut, nu zeci. */
const overWindow = memoryWindow(60 * 1000, 20);

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const ip = request.headers.get('cf-connecting-ip') ?? clientAddress ?? '';
  if (ip && overWindow(ip)) return new Response(null, { status: 429 });
  const raw = await request.text();
  if (raw.length > 1000) return new Response(null, { status: 413 });
  let data: { page?: unknown; k?: unknown; z?: unknown; m?: unknown; d?: unknown };
  try {
    data = JSON.parse(raw);
  } catch {
    return new Response(null, { status: 400 });
  }
  const page = text(data.page, 200);
  const kind = text(data.k, 10);
  if (!page.startsWith('/') || !KINDS.has(kind)) return new Response(null, { status: 400 });
  const country = text((request as { cf?: { country?: string } }).cf?.country, 2);

  record('CLICKURI', {
    indexes: [kind],
    blobs: [kind, page, text(data.z, 40), text(data.m, 80), text(data.d, 1), country],
    doubles: [1],
  });
  return new Response(null, { status: 204 });
};

export const ALL: APIRoute = () => new Response(null, { status: 405 });
