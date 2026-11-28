/**
 * POST /api/abonare/: abonarea la articole (formularul de pe blog, src/components/blog/Subscribe.astro).
 * JSON { email, consent, token, locale } → Turnstile (acțiunea „abonare”) și limita per IP, apoi un
 * email prin Resend cu linkul de confirmare (src/lib/abonare.ts). Emailul intră în contactele Resend
 * abia după confirmare (/api/abonare-confirmare/). Răspunde { ok: true } sau { ok: false, error }.
 */
import type { APIRoute } from 'astro';
import { CONTACT_FROM, RESEND_API_KEY } from 'astro:env/server';
import { abonare } from '../../i18n/abonare';
import { LOCALES, type Locale } from '../../i18n/config';
import { signLink } from '../../lib/abonare';
import { limited, memoryWindow } from '../../lib/limite';
import { verifyTurnstile } from '../../lib/turnstile';

export const prerender = false;

const overWindow = memoryWindow(10 * 60 * 1000, 5);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const reply = (body: Record<string, unknown>, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!RESEND_API_KEY) return reply({ ok: false, error: 'config' }, 503);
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
  const locale: Locale = (LOCALES as readonly unknown[]).includes(data.locale)
    ? (data.locale as Locale)
    : 'ro';
  if (!EMAIL.test(email) || data.consent !== true)
    return reply({ ok: false, error: 'invalid' }, 422);

  const ip = request.headers.get('cf-connecting-ip') ?? clientAddress ?? '';
  if (await limited('CONTACT_LIMIT', ip, overWindow))
    return reply({ ok: false, error: 'rate' }, 429);
  const url = new URL(request.url);
  const check = await verifyTurnstile(String(data.token ?? ''), ip, url.hostname, 'abonare');
  if (check === 'missing') return reply({ ok: false, error: 'config' }, 503);
  if (check === 'fail') return reply({ ok: false, error: 'captcha' }, 403);

  const link = new URL('/api/abonare-confirmare/', url.origin);
  for (const [k, v] of Object.entries(await signLink(RESEND_API_KEY, email, locale)))
    link.searchParams.set(k, v);
  const t = abonare(locale).mail;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: CONTACT_FROM ?? 'Nova Visio Tech <site@novavisiotech.ro>',
      to: [email],
      subject: t.subject,
      text: t.body.replace('{link}', link.href),
    }),
  }).catch(() => undefined);
  if (!res?.ok) {
    console.error('abonare: Resend', res?.status);
    return reply({ ok: false, error: 'server' }, 502);
  }
  return reply({ ok: true });
};
