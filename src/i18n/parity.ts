/**
 * Paritatea traducerilor, verificată la build: textul englez sau german al unei pagini are aceeași
 * structură ca originalul român (aceleași blocuri, liste de aceeași lungime, aceleași id-uri și
 * clienți) și aceleași cifre în fiecare text („1.100 €” = „€1,100”, „0,5 s” = „0.5 s”). Linkurile
 * interne din traducere trebuie să ducă la pagini din aceeași limbă (în afară de ghidurile din
 * „Vezi și”, date prin adresa românească a articolului). Orice abatere oprește build-ul,
 * deci un preț schimbat doar în română nu rămâne vechi în engleză.
 */
import type { Locale } from './config';

/** Câmpurile care rămân identice în toate limbile (id-uri, tipuri, liste de id-uri). */
const SAME = new Set([
  'type',
  'id',
  'visual',
  'icon',
  'kind',
  'clients',
  'apps',
  'services',
  'niches',
  'internal',
]);
// Valorile da/nu (`split`, `coded`) nu stau aici: orice valoare care nu e text se compară oricum,
// iar `pay.split` e un text tradus.

/** Cifrele unui text, în ordine, cu separatorii de mii și zecimale aduși la aceeași formă. */
const numbers = (text: string) =>
  (text.match(/\d+(?:[.,]\d+)*/g) ?? [])
    .map((n) => (/^\d{1,3}([.,]\d{3})+$/.test(n) ? n.replace(/[.,]/g, '') : n.replace(',', '.')))
    .map((n) => String(Number(n)))
    .sort()
    .join(' ');

const isLink = (v: unknown) =>
  !!v && typeof v === 'object' && 'href' in v && 'label' in v && Object.keys(v).length === 2;

const present = (o: object, k: string) => (o as Record<string, unknown>)[k] !== undefined;

/**
 * @param ro originalul român
 * @param tr traducerea
 * @param where numele paginii, pentru mesajul de eroare
 * @param ignore căile sărite (ex. `blocks[2].items[0].text`): cifre care pot diferi intenționat sau
 *   linkuri care apar doar când pagina-țintă e tradusă
 */
export function assertParity(
  ro: unknown,
  tr: unknown,
  locale: Locale,
  where: string,
  ignore: string[] = [],
  path = '',
): void {
  const fail = (msg: string) => {
    throw new Error(`Traducerea ${locale} a paginii „${where}”, ${path || 'rădăcina'}: ${msg}`);
  };
  if (typeof ro === 'function') return;
  if (Array.isArray(ro)) {
    if (!Array.isArray(tr) || tr.length !== ro.length)
      fail(`${ro.length} elemente în română, ${Array.isArray(tr) ? tr.length : 0} în traducere`);
    ro.forEach((x, i) =>
      assertParity(x, (tr as unknown[])[i], locale, where, ignore, `${path}[${i}]`),
    );
    return;
  }
  if (ro && typeof ro === 'object') {
    if (!tr || typeof tr !== 'object') return fail('lipsește din traducere');
    const keys = new Set([...Object.keys(ro), ...Object.keys(tr)]);
    for (const k of keys) {
      // numele românesc al pachetelor traduse (Plan.key) există doar în traducere
      if (k === 'key') continue;
      const at = path ? `${path}.${k}` : k;
      if (ignore.includes(at)) continue;
      const a = (ro as Record<string, unknown>)[k];
      const b = (tr as Record<string, unknown>)[k];
      // un link (`{ label, href }`) poate lipsi din traducere cât timp pagina-țintă nu e tradusă
      // (`linkIn` din servicii/shared.ts îl dă atunci `undefined`)
      if (!present(tr, k) && isLink(a)) continue;
      if (present(ro, k) !== present(tr, k))
        fail(`câmpul „${k}” există doar în ${present(ro, k) ? 'română' : 'traducere'}`);
      if (a === undefined) continue;
      // `service.type` (JSON-LD) e un text tradus, nu tipul unui bloc
      if (SAME.has(k) && typeof a !== 'object' && at !== 'service.type') {
        if (a !== b) fail(`„${k}” trebuie să fie la fel ca în română (${String(a)})`);
        continue;
      }
      // `form.services` (formularul de contact) are numele serviciilor, traduse, nu id-uri
      if (SAME.has(k) && Array.isArray(a) && !at.endsWith('form.services')) {
        if (JSON.stringify(a) !== JSON.stringify(b))
          fail(`„${k}” trebuie să fie la fel ca în română (${JSON.stringify(a)})`);
        continue;
      }
      if (k === 'href' && typeof b === 'string') {
        // ghidurile din „Vezi și” păstrează adresa românească a articolului (RelatedBlock o
        // traduce sau ascunde ghidul cât timp articolul nu e tradus)
        if (path.includes('guides[')) {
          if (a !== b) fail(`ghidul trebuie să aibă adresa din română (${String(a)})`);
          continue;
        }
        // linkurile interne din traducere duc la pagini din aceeași limbă
        if (b.startsWith('/') && !b.startsWith(`/${locale}/`))
          fail(`linkul „${b}” din traducere duce la o pagină din altă limbă`);
        continue;
      }
      assertParity(a, b, locale, where, ignore, at);
    }
    return;
  }
  if (typeof ro === 'string') {
    if (typeof tr !== 'string') return fail('text lipsă în traducere');
    if (!ignore.includes(path) && numbers(ro) !== numbers(tr))
      fail(`alte cifre decât în română:\n  ro: „${ro}”\n  ${locale}: „${tr}”`);
    return;
  }
  if (ro !== tr) fail(`valoarea trebuie să fie la fel ca în română (${String(ro)})`);
}
