/**
 * /api/portal/: portalul clienților (src/scripts/portal.ts), fără parolă.
 *
 * - POST { action: 'link', email, token, locale }: Turnstile + limita per IP, apoi, dacă emailul e
 *   al unui client (src/data/portal.ts), un email cu linkul de intrare (30 de minute). Răspunsul e
 *   același și pentru adresele necunoscute, ca să nu se poată afla cine e client.
 * - POST { action: 'login', t }: schimbă linkul pe cookie-ul de sesiune (30 de zile, HttpOnly).
 * - POST { action: 'logout' }: șterge cookie-ul.
 * - GET: proiectele clientului din sesiune (401 fără sesiune).
 */
import type { APIRoute } from 'astro';
import { CONTACT_FROM, RESEND_API_KEY } from 'astro:env/server';
import { clientByEmail } from '../../data/portal';
import { LOCALES, pageHref, type Locale } from '../../i18n/config';
import { portal } from '../../i18n/portal';
import { limited, memoryWindow } from '../../lib/limite';
import { COOKIE, COOKIE_PATH, LINK_MS, SESSION_S, sign, verify } from '../../lib/portal';
import { verifyTurnstile } from '../../lib/turnstile';

export const prerender = false;

const overWindow = memoryWindow(10 * 60 * 1000, 5);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const reply = (body: Record<string, unknown>, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export const GET: APIRoute = async ({ cookies }) => {
  if (!RESEND_API_KEY) return reply({ error: 'config' }, 503);
  const email = await verify(RESEND_API_KEY, 'sesiune', cookies.get(COOKIE)?.value ?? '');
  const client = email ? clientByEmail(email) : undefined;
  if (!client) return reply({ error: 'auth' }, 401);
  return reply({
    name: client.name,
    company: client.company,
    projects: client.projects.map((p) => ({
      ...p,
      statusHref: p.statusId
        ? `${pageHref('status', client.lang)}?s=${encodeURIComponent(p.statusId)}`
        : undefined,
    })),
  });
};

export const POST: APIRoute = async ({ request, cookies, clientAddress, url }) => {
  if (!RESEND_API_KEY) return reply({ ok: false, error: 'config' }, 503);
  let data: Record<string, unknown>;
  try {
    data = (await request.json()) as Record<string, unknown>;
  } catch {
    return reply({ ok: false, error: 'invalid' }, 400);
  }

  if (data.action === 'logout') {
    cookies.delete(COOKIE, { path: COOKIE_PATH });
    return reply({ ok: true });
  }

  if (data.action === 'login') {
    const email = await verify(RESEND_API_KEY, 'link', String(data.t ?? ''));
    if (!email || !clientByEmail(email)) return reply({ ok: false, error: 'expired' }, 401);
    cookies.set(COOKIE, await sign(RESEND_API_KEY, 'sesiune', email, SESSION_S * 1000), {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: COOKIE_PATH,
      maxAge: SESSION_S,
    });
    return reply({ ok: true });
  }

  if (data.action !== 'link') return reply({ ok: false, error: 'invalid' }, 400);
  const email = String(data.email ?? '')
    .trim()
    .toLowerCase()
    .slice(0, 160);
  const locale: Locale = (LOCALES as readonly unknown[]).includes(data.locale)
    ? (data.locale as Locale)
    : 'ro';
  if (!EMAIL.test(email)) return reply({ ok: false, error: 'invalid' }, 422);

  const ip = request.headers.get('cf-connecting-ip') ?? clientAddress ?? '';
  if (await limited('CONTACT_LIMIT', ip, overWindow))
    return reply({ ok: false, error: 'rate' }, 429);
  const check = await verifyTurnstile(String(data.token ?? ''), ip, url.hostname, 'portal');
  if (check === 'missing') return reply({ ok: false, error: 'config' }, 503);
  if (check === 'fail') return reply({ ok: false, error: 'captcha' }, 403);

  // adresă necunoscută: același răspuns, fără email
  if (!clientByEmail(email)) return reply({ ok: true });
  const link = new URL(pageHref('portal', locale), url.origin);
  link.searchParams.set('t', await sign(RESEND_API_KEY, 'link', email, LINK_MS));
  const t = portal(locale).mail;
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
    console.error('portal: Resend', res?.status);
    return reply({ ok: false, error: 'server' }, 502);
  }
  return reply({ ok: true });
};
