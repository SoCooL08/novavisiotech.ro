/**
 * Abonarea la articole, cu dublă confirmare: /api/abonare/ trimite un email cu un link semnat, iar
 * /api/abonare-confirmare/ verifică semnătura și abia atunci adaugă emailul în contactele Resend.
 * Linkul e valabil 7 zile; semnătura (HMAC-SHA256) folosește cheia Resend ca material secret, deci
 * nimeni nu poate abona pe altcineva fără acces la căsuța lui.
 */
const VALID_MS = 7 * 86_400_000;
const enc = new TextEncoder();

const b64url = (buf: ArrayBuffer) =>
  btoa(String.fromCharCode(...new Uint8Array(buf)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

async function hmac(secret: string, data: string) {
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(`abonare:${secret}`),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
}

/** Parametrii linkului de confirmare (email, limbă, momentul, semnătura). */
export async function signLink(secret: string, email: string, locale: string, now = Date.now()) {
  const ts = String(now);
  return { e: email, l: locale, ts, s: await hmac(secret, `${email}|${locale}|${ts}`) };
}

/** Linkul e semnat de noi și nu a expirat? */
export async function verifyLink(
  secret: string,
  p: { e: string; l: string; ts: string; s: string },
  now = Date.now(),
) {
  const age = now - Number(p.ts);
  if (!p.e || !p.s || !Number.isFinite(age) || age < 0 || age > VALID_MS) return false;
  const expected = await hmac(secret, `${p.e}|${p.l}|${p.ts}`);
  // comparare în timp constant
  if (expected.length !== p.s.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ p.s.charCodeAt(i);
  return diff === 0;
}
