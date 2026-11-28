/**
 * Intrarea în portalul clienților fără parolă: /api/portal/ trimite pe email un link semnat
 * (valabil 30 de minute), pe care pagina îl schimbă pe un cookie de sesiune (30 de zile, HttpOnly,
 * trimis doar către /api/portal/). Amândouă sunt `email.expirare.semnătură`, cu HMAC-SHA256 și
 * cheia Resend ca material secret, deci nu se pot fabrica și nu ies din căsuța clientului.
 */
const enc = new TextEncoder();

export const LINK_MS = 30 * 60_000;
export const SESSION_S = 30 * 86_400;
export const COOKIE = 'nvt_portal';
export const COOKIE_PATH = '/api/portal/';

type Kind = 'link' | 'sesiune';

const b64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

const fromB64url = (s: string) =>
  new TextDecoder().decode(
    Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)),
  );

async function hmac(secret: string, data: string) {
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(`portal:${secret}`),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  return b64url(new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(data))));
}

/** Un token pentru email, valabil `ttlMs`. */
export async function sign(
  secret: string,
  kind: Kind,
  email: string,
  ttlMs: number,
  now = Date.now(),
) {
  const exp = String(now + ttlMs);
  return `${b64url(enc.encode(email))}.${exp}.${await hmac(secret, `${kind}|${email}|${exp}`)}`;
}

/** Emailul din token, dacă tokenul e semnat de noi și n-a expirat. */
export async function verify(secret: string, kind: Kind, token: string, now = Date.now()) {
  const [e, exp, sig] = token.split('.');
  if (!e || !exp || !sig || !(Number(exp) > now)) return null;
  let email: string;
  try {
    email = fromB64url(e);
  } catch {
    return null;
  }
  const expected = await hmac(secret, `${kind}|${email}|${exp}`);
  // comparare în timp constant
  if (expected.length !== sig.length) return null;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ sig.charCodeAt(i);
  return diff === 0 ? email : null;
}
