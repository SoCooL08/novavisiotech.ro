/**
 * GET /api/abonare-confirmare/?e=…&l=…&ts=…&s=…: linkul din emailul de confirmare. Dacă semnătura e
 * a noastră și linkul are sub 7 zile (src/lib/abonare.ts), emailul intră în contactele Resend
 * (POST /contacts), din care pleacă newsletterul (Resend → Broadcasts, cu dezabonare în fiecare
 * email). Apoi omul ajunge înapoi pe blog, cu mesajul de confirmare (?abonat=1 sau ?abonat=eroare).
 */
import type { APIRoute } from 'astro';
import { RESEND_API_KEY } from 'astro:env/server';
import { asLocale, pageHref } from '../../i18n/config';
import { verifyLink } from '../../lib/abonare';

export const prerender = false;

export const GET: APIRoute = async ({ url, redirect }) => {
  const p = {
    e: url.searchParams.get('e') ?? '',
    l: url.searchParams.get('l') ?? '',
    ts: url.searchParams.get('ts') ?? '',
    s: url.searchParams.get('s') ?? '',
  };
  const back = (state: string) =>
    redirect(`${pageHref('blog', asLocale(p.l))}?abonat=${state}#abonare`, 303);
  if (!RESEND_API_KEY || !(await verifyLink(RESEND_API_KEY, p))) return back('eroare');
  const res = await fetch('https://api.resend.com/contacts', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: p.e, unsubscribed: false }),
  }).catch(() => undefined);
  // 409/422 = contactul există deja: tot abonat e
  if (!res || (!res.ok && res.status !== 409 && res.status !== 422)) {
    console.error('abonare-confirmare: Resend', res?.status);
    return back('eroare');
  }
  return back('1');
};
