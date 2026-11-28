/**
 * POST /api/contact/ (cu slash: trailingSlash „always”): formularul de contact. Rulează în Worker-ul Cloudflare (singura rută dinamică).
 *
 * 1. validează câmpurile (aceleași reguli ca în browser) și capcana pentru roboți;
 * 2. limitează cererile per IP: limita Cloudflare pe minut + 5 în 10 minute (src/lib/limite.ts);
 * 3. verifică tokenul Turnstile la Cloudflare: succes, același domeniu, acțiunea „contact”. În
 *    producție, fără cheia secretă formularul nu primește nimic (răspunde „config”, adică WhatsApp):
 *    altfel ar intra spam fără nicio verificare. Cererile de pe alte site-uri le oprește Astro
 *    (`security.checkOrigin`, implicit pornit);
 * 4. trimite cererea în CRM (webhook JSON cu Bearer token) și/sau pe email (Resend).
 *
 * Fără nicio destinație configurată răspunde „config”, iar pagina îl trimite pe om pe WhatsApp.
 * Răspunde JSON când e chemat din pagină (fetch) și cu redirect când formularul e trimis fără JS.
 */
import type { APIRoute } from 'astro';
import {
  CONTACT_FROM,
  CONTACT_TO,
  CRM_WEBHOOK_TOKEN,
  CRM_WEBHOOK_URL,
  RESEND_API_KEY,
} from 'astro:env/server';
import { LOCALES, ROUTES, type Locale } from '../../i18n/config';
import type { ContactError } from '../../i18n/types';
import { limited, memoryWindow } from '../../lib/limite';
import { verifyTurnstile } from '../../lib/turnstile';
import { record } from '../../lib/raport';

export const prerender = false;

const PAGE = ROUTES.contact.ro;

/**
 * Pagina de contact de pe care a venit cererea (română, engleză sau germană), după `referer`:
 * redirectul fără JS duce înapoi acolo, iar CRM-ul primește limba omului.
 */
function origin(request: Request): { page: string; back: string; locale: Locale } {
  const page = new URL(request.headers.get('referer') ?? PAGE, 'https://novavisiotech.ro').pathname;
  const contactPages = ROUTES.contact as Partial<Record<Locale, string>>;
  const locale = LOCALES.find((l) => contactPages[l] === page) ?? 'ro';
  return { page, back: contactPages[locale] ?? PAGE, locale };
}
const LIMITS = { name: 100, email: 160, phone: 40, service: 80, message: 3000 };
/** 5 mesaje în 10 minute per IP, peste limita Cloudflare de 3 pe minut. */
const overWindow = memoryWindow(10 * 60 * 1000, 5);
/** Acțiunea widget-ului Turnstile (ContactBlock.astro); un token rezolvat în alt formular nu trece. */
const ACTION = 'contact';
/** Cheile secrete de test ale Cloudflare (.dev.vars): răspund fără domeniu și fără acțiune. */

type Lead = { name: string; email: string; phone: string; service: string; message: string };

/**
 * Fără caractere de control și fără cele care întorc direcția textului (U+202A–202E, U+2066–2069):
 * numele ajunge în subiectul emailului, unde un rând nou sau un text inversat ar păcăli cititorul.
 * Mesajul își păstrează rândurile.
 */
const clean = (s: string, lines = false) =>
  s
    .replace(/\r\n?/g, '\n')
    .replace(
      lines
        ? /[\u0000-\u0009\u000B-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g
        : /[\u0000-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g,
      ' ',
    )
    .trim();

function validate(data: FormData) {
  const val = (k: keyof Lead) => clean(String(data.get(k) ?? ''), k === 'message');
  const lead: Lead = {
    name: val('name'),
    email: val('email'),
    phone: val('phone'),
    service: val('service'),
    message: val('message'),
  };
  const fields: Partial<Record<keyof Lead | 'consent', ContactError>> = {};
  if (lead.name.length < 2) fields.name = 'required';
  if (!lead.email) fields.email = 'required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) fields.email = 'email';
  if (lead.message.length < 5) fields.message = 'required';
  for (const [k, max] of Object.entries(LIMITS) as [keyof Lead, number][]) {
    if (lead[k].length > max) fields[k] = 'tooLong';
  }
  if (!data.get('consent')) fields.consent = 'consent';
  return { lead, fields };
}

async function toCrm(lead: Lead, page: string, locale: Locale) {
  if (!CRM_WEBHOOK_URL) return undefined;
  const res = await fetch(CRM_WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(CRM_WEBHOOK_TOKEN && { Authorization: `Bearer ${CRM_WEBHOOK_TOKEN}` }),
    },
    body: JSON.stringify({
      source: 'novavisiotech.ro',
      form: 'contact',
      ...lead,
      page,
      locale,
      createdAt: new Date().toISOString(),
    }),
  });
  if (!res.ok) throw new Error(`CRM ${res.status}`);
  return true;
}

async function toEmail(lead: Lead, page: string) {
  if (!RESEND_API_KEY || !CONTACT_TO) return undefined;
  const text = [
    `Nume: ${lead.name}`,
    `Email: ${lead.email}`,
    `Telefon: ${lead.phone || '—'}`,
    `Serviciu: ${lead.service || '—'}`,
    `Pagina: ${page}`,
    '',
    lead.message,
  ].join('\n');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: CONTACT_FROM ?? 'Site Nova Visio Tech <site@novavisiotech.ro>',
      to: CONTACT_TO.split(',').map((s) => s.trim()),
      reply_to: lead.email,
      subject: `Cerere nouă de pe site: ${lead.service || 'contact'} · ${lead.name}`,
      text,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
  return true;
}

export const POST: APIRoute = async ({ request, clientAddress, redirect }) => {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const { page, back, locale } = origin(request);
  const reply = (status: number, error?: ContactError, fields?: Record<string, ContactError>) =>
    wantsJson
      ? Response.json(error ? { ok: false, error, fields } : { ok: true }, { status })
      : redirect(error ? `${back}?eroare=${error}#formular` : `${back}?trimis=1#formular`, 303);

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return reply(400, 'server');
  }

  // capcana: un om nu vede câmpul „website”; un robot îl completează și primește un „ok” fals
  if (String(data.get('website') ?? '')) return reply(200);

  const { lead, fields } = validate(data);
  if (Object.keys(fields).length) return reply(422, 'required', fields);

  const ip = request.headers.get('cf-connecting-ip') ?? clientAddress ?? '';
  if (await limited('CONTACT_LIMIT', ip, overWindow)) return reply(429, 'rate');

  const token = String(data.get('cf-turnstile-response') ?? '');
  const check = await verifyTurnstile(token, ip, new URL(request.url).hostname, ACTION);
  if (check === 'missing') {
    // configurare greșită în producție: omul ajunge pe WhatsApp, iar eroarea apare în loguri
    console.error('contact: lipsește TURNSTILE_SECRET_KEY, formularul nu primește cereri');
    return reply(503, 'config');
  }
  if (check === 'fail') return reply(403, 'captcha');

  const results = await Promise.allSettled([toCrm(lead, page, locale), toEmail(lead, page)]);
  const delivered = results.some((r) => r.status === 'fulfilled' && r.value === true);
  results.forEach((r) => r.status === 'rejected' && console.error('contact:', r.reason));

  if (delivered) {
    // numărătoarea conversațiilor (setul nvt_clickuri, ca /api/click/): pagina și serviciul ales, nimic din mesaj
    const country = String((request as { cf?: { country?: string } }).cf?.country ?? '').slice(
      0,
      2,
    );
    record('CLICKURI', {
      indexes: ['formular'],
      blobs: ['formular', page, 'formular', lead.service, '', country],
      doubles: [1],
    });
    return reply(200);
  }
  const configured = results.some((r) => r.status === 'rejected');
  return reply(configured ? 502 : 503, configured ? 'server' : 'config');
};

// Orice altă metodă decât POST: formularul e pe pagina de contact.
export const ALL: APIRoute = ({ redirect }) => redirect(PAGE, 303);
