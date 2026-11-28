/**
 * /api/programare/: programarea unui apel de 20 de minute (/programare-apel/).
 *
 * - GET: orele ocupate de acum încolo (doar orele, fără date despre oameni);
 * - POST (JSON): { slot, name, contact, note, consent, token, locale } → verifică ora (src/lib/
 *   programare.ts), câmpurile, Turnstile (acțiunea „programare”) și limita per IP, apoi o pune în
 *   calendar (Durable Object, src/lib/calendar.ts; o oră nu poate fi luată de două ori). Trimite prin
 *   Resend un email la noi (CONTACT_TO) și, dacă omul a lăsat un email, confirmarea la el, ambele
 *   cu invitația de calendar (.ics).
 *
 * Răspunde { ok: true } sau { ok: false, error } (BookingError din i18n/programare.ts).
 */
import type { APIRoute } from 'astro';
import { CONTACT_FROM, CONTACT_TO, RESEND_API_KEY } from 'astro:env/server';
import { env } from 'cloudflare:workers';
import { SITE } from '../../config/site';
import { LOCALES, type Locale } from '../../i18n/config';
import { programare, type BookingError } from '../../i18n/programare';
import { limited, memoryWindow } from '../../lib/limite';
import { ics, isBookable, TZ } from '../../lib/programare';
import { verifyTurnstile } from '../../lib/turnstile';

export const prerender = false;

const overWindow = memoryWindow(10 * 60 * 1000, 5);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s().-]{9,20}$/;

const calendar = () => env.CALENDAR.getByName('nvt');
const fail = (error: BookingError, status: number) =>
  Response.json({ ok: false, error }, { status, headers: { 'Cache-Control': 'no-store' } });

export const GET: APIRoute = async () =>
  Response.json({ busy: await calendar().busy() }, { headers: { 'Cache-Control': 'no-store' } });

async function sendEmail(
  to: string[],
  subject: string,
  text: string,
  invite: string,
  replyTo?: string,
) {
  if (!RESEND_API_KEY) return false;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: CONTACT_FROM ?? 'Nova Visio Tech <site@novavisiotech.ro>',
      to,
      reply_to: replyTo,
      subject,
      text,
      // base64 din UTF-8 (btoa singur cade pe diacritice, ex. un nume ca „Ștefan”)
      attachments: [
        {
          filename: 'apel-nova-visio-tech.ics',
          content: btoa(String.fromCharCode(...new TextEncoder().encode(invite))),
        },
      ],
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
    return fail('invalid', 400);
  }
  const str = (k: string, max: number) =>
    String(data[k] ?? '')
      .trim()
      .slice(0, max);
  const locale = (LOCALES as readonly string[]).includes(str('locale', 2))
    ? (str('locale', 2) as Locale)
    : 'ro';
  const slot = str('slot', 30);
  const name = str('name', 100);
  const contact = str('contact', 160);
  const note = str('note', 600);
  const isEmail = EMAIL.test(contact);
  if (!isBookable(slot)) return fail('slot', 422);
  if (name.length < 2 || !(isEmail || PHONE.test(contact)) || data.consent !== true)
    return fail('invalid', 422);

  const ip = request.headers.get('cf-connecting-ip') ?? clientAddress ?? '';
  if (await limited('CONTACT_LIMIT', ip, overWindow)) return fail('rate', 429);
  const check = await verifyTurnstile(
    str('token', 2048),
    ip,
    new URL(request.url).hostname,
    'programare',
  );
  if (check === 'missing') {
    console.error('programare: lipsește TURNSTILE_SECRET_KEY');
    return fail('config', 503);
  }
  if (check === 'fail') return fail('captcha', 403);

  const booked = await calendar().book({ slot, name, contact, note, locale });
  if (!booked.ok) return fail('taken', 409);

  // emailurile: dacă pică, programarea rămâne (o vedem în calendar și omul a văzut confirmarea)
  const t = programare(locale).email;
  const when = new Intl.DateTimeFormat(locale, {
    timeZone: TZ,
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(new Date(slot));
  const whenRo = new Intl.DateTimeFormat('ro', {
    timeZone: TZ,
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(new Date(slot));
  const uid = `${slot.replace(/\D/g, '')}-${crypto.randomUUID().slice(0, 8)}`;
  const invite = (title: string, description: string) =>
    ics({ start: slot, title, description, uid });
  const jobs: Promise<unknown>[] = [];
  if (CONTACT_TO) {
    jobs.push(
      sendEmail(
        CONTACT_TO.split(',').map((s) => s.trim()),
        `Programare apel: ${whenRo} · ${name}`,
        [
          `Nume: ${name}`,
          `Contact: ${contact}`,
          `Limba: ${locale}`,
          `Ora: ${whenRo}`,
          '',
          note || '—',
        ].join('\n'),
        invite(`Apel cu ${name}`, `${contact}\n${note}`),
        isEmail ? contact : undefined,
      ),
    );
  }
  if (isEmail) {
    jobs.push(
      sendEmail(
        [contact],
        t.subject.replace('{when}', when),
        t.body
          .replace('{name}', name)
          .replace('{when}', when)
          .replace('{phone}', SITE.phoneDisplay),
        invite(t.event, t.eventText.replace('{phone}', SITE.phoneDisplay)),
      ),
    );
  }
  (await Promise.allSettled(jobs)).forEach(
    (r) => r.status === 'rejected' && console.error('programare: email', r.reason),
  );
  return Response.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
};
