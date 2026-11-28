/**
 * Calculele paginii de status (/api/status/) și ale raportului lunar (src/lib/monitor.ts): zilele
 * unei perioade în ora României, disponibilitatea și timpul mediu de răspuns din totalurile pe zile.
 */
import { SITE } from '../config/site';
import type { BackupPlan, MonitoredSite } from '../data/monitorizare';
import { pageHref } from '../i18n/config';

export const TZ = 'Europe/Bucharest';
/** O verificare la 5 minute: fiecare verificare nereușită = 5 minute nefuncțional. */
export const CHECK_MIN = 5;
export const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

const dayFmt = new Intl.DateTimeFormat('en-CA', {
  timeZone: TZ,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

/** Ziua (AAAA-LL-ZZ) în ora României a unui moment. */
export const dayKey = (ms: number) => dayFmt.format(ms);

/** Ziua cu `n` zile după `day` (calculată la prânz UTC, deci fără surprize la ora de vară). */
export const shiftDay = (day: string, n: number) =>
  new Date(Date.parse(`${day}T12:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);

/** Zilele perioadei: o lună (AAAA-LL) sau, fără lună, ultimele 30 de zile până azi. */
export function periodDays(month: string | null, now = Date.now()): string[] {
  if (month) {
    const [y, m] = month.split('-').map(Number);
    const count = new Date(Date.UTC(y, m, 0)).getUTCDate();
    return Array.from({ length: count }, (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`);
  }
  const today = dayKey(now);
  return Array.from({ length: 30 }, (_, i) => shiftDay(today, i - 29));
}

export type DayRow = { day: string; total: number; up: number; ms: number };
export type Incident = { start: number; end: number | null; code: number };
export type CertInfo = { notAfter: string | null; issuer: string | null; checked: number };
export type SiteState = {
  at: number;
  ok: number;
  code: number;
  ms: number;
  fails: number;
  since: number;
};

export type Summary = {
  /** Procentul de verificări reușite (null fără date). */
  uptime: number | null;
  /** Timpul mediu de răspuns al verificărilor reușite, în ms. */
  avgMs: number | null;
  downMin: number;
  incidents: number;
};

export function summarize(days: DayRow[], incidents: Incident[]): Summary {
  const total = days.reduce((n, d) => n + d.total, 0);
  const up = days.reduce((n, d) => n + d.up, 0);
  const ms = days.reduce((n, d) => n + d.ms, 0);
  return {
    uptime: total ? (up / total) * 100 : null,
    avgMs: up ? Math.round(ms / up) : null,
    downMin: (total - up) * CHECK_MIN,
    incidents: incidents.length,
  };
}

/** „19 zile”, dar „20 de zile”: în română, de la 20 în sus (și la sute) numărul cere „de”. */
export const deZile = (locale: string, n: number) =>
  locale === 'ro' && n > 0 && (n % 100 === 0 || n % 100 >= 20) ? 'de ' : '';

/** Zilele rămase până la expirarea certificatului (negativ = expirat). */
export const certDays = (notAfter: string, now = Date.now()) =>
  Math.floor((Date.parse(notAfter) - now) / 86_400_000);

/** Linkul paginii de status a unui site, în limba clientului (cu luna, pentru un raport lunar). */
export function statusLink(site: MonitoredSite, month?: string) {
  const url = new URL(pageHref('status', site.lang), SITE.url);
  url.searchParams.set('s', site.id);
  if (month) url.searchParams.set('luna', month);
  return url.href;
}

/** Răspunsul /api/status/ (citit de src/scripts/status.ts). */
export type StatusResponse = {
  site: { name: string; url: string; backup: BackupPlan };
  /** Luna raportului (AAAA-LL) sau null pentru ultimele 30 de zile. */
  month: string | null;
  days: { day: string; total: number; up: number }[];
  summary: Summary;
  incidents: Incident[];
  state: SiteState | null;
  cert: CertInfo | null;
  /** Lunile cu date, de la cea mai nouă. */
  months: string[];
  now: number;
};
