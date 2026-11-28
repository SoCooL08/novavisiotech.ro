/**
 * Textele benzii „construit în public” (Apps.astro la build + src/scripts/home/apps.ts în pagină):
 * pluralul lui „commit” și completarea {c}/{n}/{t}/{d}. Fără dependențe, ca să intre ieftin în
 * pachetul primei pagini.
 */
export interface PulseTexts {
  /** fără date live (cifrele de la build) */
  label: string;
  live: string;
  commits: { one: string; few: string; many: string };
  span: string;
  week: string;
  app: string;
  today: string;
  site: string;
}

/** Româna: 1 commit, 2–19 commit-uri, 20+ „de commit-uri” (101–119 fără „de”). */
export function commits(t: PulseTexts, n: number): string {
  const { one, few, many } = t.commits;
  const rest = n % 100;
  const form = n === 1 ? one : n >= 20 && (rest === 0 || rest >= 20) ? many : few;
  return form.replace('{n}', String(n));
}

export const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w)\}/g, (m, k: string) => (k in values ? String(values[k]) : m));

/** „acum 25 de minute” / „25 minutes ago” / „vor 25 Minuten”, din Intl, fără texte proprii. */
export function relative(iso: string, locale: string, now = Date.now()): string {
  const s = Math.round((Date.parse(iso) - now) / 1000);
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  const abs = Math.abs(s);
  if (abs < 60) return rtf.format(0, 'minute');
  if (abs < 3600) return rtf.format(Math.round(s / 60), 'minute');
  if (abs < 86_400) return rtf.format(Math.round(s / 3600), 'hour');
  return rtf.format(Math.round(s / 86_400), 'day');
}
