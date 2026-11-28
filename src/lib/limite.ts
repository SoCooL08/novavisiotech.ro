/**
 * Limita de cereri per IP pentru rutele din Worker (/api/contact/, /api/viteza/, /api/domeniu/), pe
 * două niveluri:
 *
 * 1. limita Cloudflare (Workers Rate Limiting, binding-urile `ratelimits` din wrangler.jsonc):
 *    comună tuturor instanțelor din același centru de date, pe 60 de secunde. Oprește rafalele;
 * 2. o fereastră lungă în memoria instanței (ex. 5 mesaje în 10 minute): frână pentru cineva care
 *    trimite rar, dar mult. Harta se curăță singură, ca să nu crească cu fiecare IP nou.
 *
 * Dacă binding-ul lipsește sau dă eroare, nu blochează pe nimeni (rămâne fereastra din memorie):
 * un formular care nu merge costă mai mult decât un spam scăpat.
 */
import { env } from 'cloudflare:workers';

export type LimitName =
  'CONTACT_LIMIT' | 'SPEED_LIMIT' | 'DOMAIN_LIMIT' | 'AUDIT_LIMIT' | 'ASSIST_LIMIT';

/** Fereastra lungă din memorie: întoarce o funcție care spune dacă cheia a trecut de `max`. */
export function memoryWindow(windowMs: number, max: number) {
  const hits = new Map<string, number[]>();
  return (key: string) => {
    const now = Date.now();
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 2000)
      for (const [k, times] of hits) if (now - (times.at(-1) ?? 0) > windowMs) hits.delete(k);
    return recent.length > max;
  };
}

/** Limita Cloudflare pentru cheia dată (de obicei IP-ul). */
export async function cloudflareLimited(name: LimitName, key: string) {
  const limiter = env[name] as RateLimit | undefined;
  if (!limiter) return false;
  try {
    return !(await limiter.limit({ key })).success;
  } catch (e) {
    console.error(`limite: ${name}`, e);
    return false;
  }
}

/** Ambele niveluri; IP-ul gol (cerere fără antetul Cloudflare) nu e limitat. */
export async function limited(name: LimitName, ip: string, overWindow: (key: string) => boolean) {
  if (!ip) return false;
  return (await cloudflareLimited(name, ip)) || overWindow(ip);
}
