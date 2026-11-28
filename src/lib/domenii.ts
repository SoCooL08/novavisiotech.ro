/**
 * Verificarea de domeniu (/verificare-domeniu-ro/): din ce scrie omul (numele firmei sau un domeniu)
 * ies domeniile de verificat. Aceeași funcție în browser (lista apare imediat) și în Worker
 * (/api/domeniu/ verifică doar domenii produse de ea, deci nu poate fi folosit la altceva).
 */
export const TLDS = ['ro', 'com', 'eu'] as const;
export type Tld = (typeof TLDS)[number];

export type DomainStatus = 'liber' | 'ocupat' | 'necunoscut';
export type DomainResult = { domain: string; status: DomainStatus; since?: string };

/** O etichetă de domeniu validă: litere, cifre și cratime, fără cratimă la capete, 2–63 de caractere. */
const LABEL = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])$/;

/** „Cafeneaua din Piața Mică & Co” → „cafeneaua-din-piata-mica-si-co” (fără diacritice). */
export function slugLabel(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' si ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 63)
    .replace(/-+$/, '');
}

/**
 * Domeniile de verificat, în ordinea în care le arătăm. Un domeniu scris complet („firma.ro”) e
 * primul, apoi aceeași etichetă pe celelalte extensii; un nume de firmă dă varianta lipită
 * (firma.ro), cea cu cratime (dacă diferă) și varianta lipită pe .com și .eu.
 */
export function candidates(input: string): string[] {
  const text = input
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/[/?#].*$/, '');
  const exact = text.match(/^([a-z0-9-]+)\.(ro|com|eu)$/);
  const out: string[] = [];
  const add = (label: string, tld: Tld) => {
    if (LABEL.test(label) && !out.includes(`${label}.${tld}`)) out.push(`${label}.${tld}`);
  };
  if (exact) {
    add(exact[1], exact[2] as Tld);
    for (const tld of TLDS) add(exact[1], tld);
    return out;
  }
  const hyphen = slugLabel(text);
  const joined = hyphen.replace(/-/g, '');
  add(joined, 'ro');
  add(hyphen, 'ro');
  add(joined, 'com');
  add(joined, 'eu');
  return out;
}
