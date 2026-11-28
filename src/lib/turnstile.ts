/**
 * Verificarea Turnstile, comună formularelor (/api/contact/, /api/programare/): tokenul e valid, a
 * fost rezolvat pe același domeniu (nu pe un site care ne-a copiat cheia publică) și în widget-ul
 * formularului respectiv (`action`). Fără cheie secretă: în dev trece, în producție nu (`missing`).
 */
import { TURNSTILE_SECRET_KEY } from 'astro:env/server';

/** Cheile de test Cloudflare (1x00…AA etc.) nu întorc hostname/action reale. */
const TEST_SECRET = /^[1-3]x0+AA$/;

export type TurnstileResult = 'ok' | 'fail' | 'missing';

export async function verifyTurnstile(
  token: string,
  ip: string,
  host: string,
  action: string,
): Promise<TurnstileResult> {
  if (!TURNSTILE_SECRET_KEY) return import.meta.env.DEV ? 'ok' : 'missing';
  if (!token) return 'fail';
  const body = new FormData();
  body.set('secret', TURNSTILE_SECRET_KEY);
  body.set('response', token);
  if (ip) body.set('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
    });
    const out = (await res.json()) as { success?: boolean; hostname?: string; action?: string };
    if (out.success !== true) return 'fail';
    if (TEST_SECRET.test(TURNSTILE_SECRET_KEY)) return 'ok';
    return out.hostname === host && out.action === action ? 'ok' : 'fail';
  } catch {
    return 'fail';
  }
}
