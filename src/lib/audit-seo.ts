/**
 * Auditul SEO instant (/audit-seo-gratuit/): verificările, ordinea și scorul, aceleași în Worker
 * (/api/audit/ le face) și în browser (textele lor vin din i18n/audit.ts, pe id).
 *
 * Scorul: fiecare verificare are o greutate; „ok” primește tot, „warn” jumătate, „fail” nimic.
 */
export type CheckStatus = 'ok' | 'warn' | 'fail';
export type CheckId =
  | 'indexable'
  | 'https'
  | 'title'
  | 'description'
  | 'h1'
  | 'viewport'
  | 'robots'
  | 'sitemap'
  | 'canonical'
  | 'lang'
  | 'alt'
  | 'og'
  | 'schema'
  | 'tel';

export type Check = { id: CheckId; status: CheckStatus; value?: string };
export type AuditResult = { url: string; score: number; checks: Check[] };
export type AuditError = 'invalid' | 'unreachable' | 'notHtml' | 'limit' | 'failed';

/** Ordinea din raport (cele mai grave întâi) și greutatea în scor. */
export const CHECKS: { id: CheckId; weight: number }[] = [
  { id: 'indexable', weight: 3 },
  { id: 'https', weight: 2 },
  { id: 'title', weight: 2 },
  { id: 'description', weight: 2 },
  { id: 'h1', weight: 2 },
  { id: 'viewport', weight: 2 },
  { id: 'robots', weight: 2 },
  { id: 'sitemap', weight: 1 },
  { id: 'canonical', weight: 1 },
  { id: 'lang', weight: 1 },
  { id: 'alt', weight: 1 },
  { id: 'og', weight: 1 },
  { id: 'schema', weight: 1 },
  { id: 'tel', weight: 1 },
];

export function scoreOf(checks: Check[]): number {
  let total = 0;
  let got = 0;
  for (const { id, weight } of CHECKS) {
    const c = checks.find((x) => x.id === id);
    if (!c) continue;
    total += weight;
    got += c.status === 'ok' ? weight : c.status === 'warn' ? weight / 2 : 0;
  }
  return total ? Math.round((got / total) * 100) : 0;
}
