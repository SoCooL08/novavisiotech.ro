/**
 * POST /api/lista/: lista de așteptare a unei aplicații proprii (src/components/page/Waitlist.astro).
 * JSON { email, app, consent, token, locale } → limita per IP și Turnstile (acțiunea „lista”), apoi
 * înscrierea pleacă în CRM (webhook, `form: 'lista'`) și/sau pe email la noi (Resend), ca la
 * /api/contact/. Omul nu primește nimic acum: îi scriem o singură dată, la lansare. Răspunde
 * { ok: true } sau { ok: false, error }.
 */
import type { APIRoute } from 'astro';
import {
  CONTACT_FROM,
  CONTACT_TO,
  CRM_WEBHOOK_TOKEN,
  CRM_WEBHOOK_URL,
  RESEND_API_KEY,
} from 'astro:env/server';
import { APPS } from '../../data/aplicatii';
import { LOCALES, type Locale } from '../../i18n/config';
import { limited, memoryWindow } from '../../lib/limite';
import { record } from '../../lib/raport';
import { verifyTurnstile } from '../../lib/turnstile';

export const prerender = false;

const overWindow = memoryWindow(10 * 60 * 1000, 5);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const reply = (body: Record<string, unknown>, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

async function toCrm(email: string, app: string, page: string, locale: Locale) {
  if (!CRM_WEBHOOK_URL) return undefined;
  const res = await fetch(CRM_WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(CRM_WEBHOOK_TOKEN && { Authorization: `Bearer ${CRM_WEBHOOK_TOKEN}` }),
    },
    body: JSON.stringify({
      source: 'novavisiotech.ro',
      form: 'lista',
      email,
      app,
      page,
      locale,
      createdAt: new Date().toISOString(),
    }),
  });
  if (!res.ok) throw new Error(`CRM ${res.status}`);
  return true;
}

async function toEmail(email: string, appName: string, page: string, locale: Locale) {
  if (!RESEND_API_KEY || !CONTACT_TO) return undefined;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: CONTACT_FROM ?? 'Site Nova Visio Tech <site@novavisiotech.ro>',
      to: CONTACT_TO.split(',').map((s) => s.trim()),
      reply_to: email,
      subject: `Listă de lansare ${appName}: ${email}`,
      text: [
        `Aplicația: ${appName}`,
        `Email: ${email}`,
        `Limba: ${locale}`,
        `Pagina: ${page}`,
        '',
        'I-am promis un singur email, în ziua lansării.',
      ].join('\n'),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
  return true;
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  let data: Record<string, unknown>;
  try {
    data = (await request.json()) as Record<string, unknown>;
  } catch {
    return reply({ ok: false, error: 'invalid' }, 400);
  }
  const email = String(data.email ?? '')
    .trim()
    .toLowerCase()
    .slice(0, 160);
  const app = APPS.find((a) => a.id === data.app);
  const locale: Locale = (LOCALES as readonly unknown[]).includes(data.locale)
    ? (data.locale as Locale)
    : 'ro';
  if (!app || !EMAIL.test(email) || data.consent !== true)
    return reply({ ok: false, error: 'invalid' }, 422);

  const ip = request.headers.get('cf-connecting-ip') ?? clientAddress ?? '';
  if (await limited('CONTACT_LIMIT', ip, overWindow))
    return reply({ ok: false, error: 'rate' }, 429);
  const url = new URL(request.url);
  const check = await verifyTurnstile(String(data.token ?? ''), ip, url.hostname, 'lista');
  if (check === 'missing') return reply({ ok: false, error: 'config' }, 503);
  if (check === 'fail') return reply({ ok: false, error: 'captcha' }, 403);

  const page = new URL(request.headers.get('referer') ?? '/', url.origin).pathname;
  const results = await Promise.allSettled([
    toCrm(email, app.id, page, locale),
    toEmail(email, app.name, page, locale),
  ]);
  results.forEach((r) => r.status === 'rejected' && console.error('lista:', r.reason));
  if (!results.some((r) => r.status === 'fulfilled' && r.value === true)) {
    const configured = results.some((r) => r.status === 'rejected');
    return reply({ ok: false, error: configured ? 'server' : 'config' }, configured ? 502 : 503);
  }

  // numărătoarea conversațiilor (setul nvt_clickuri): pagina și aplicația, fără email
  const country = String((request as { cf?: { country?: string } }).cf?.country ?? '').slice(0, 2);
  record('CLICKURI', {
    indexes: ['lista'],
    blobs: ['lista', page, 'lista', app.id, '', country],
    doubles: [1],
  });
  return reply({ ok: true });
};

export const ALL: APIRoute = () => new Response(null, { status: 405 });
