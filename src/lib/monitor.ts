/**
 * Monitorizarea site-urilor cu mentenanță (src/data/monitorizare.ts): un singur Durable Object cu
 * SQLite, pornit de cron (src/worker.ts, wrangler.jsonc → triggers).
 *
 * - La 5 minute (`tick`): cere prima pagină a fiecărui site și notează rezultatul în totalurile zilei
 *   (verificări, reușite, timp de răspuns). Două verificări nereușite la rând deschid o întrerupere
 *   și trimit un email (CONTACT_TO); prima verificare reușită o închide, tot cu email.
 * - O dată pe zi, per site: data de expirare a certificatului SSL, din jurnalele publice de
 *   certificate (certspotter.com, fără cont). Sub 10 zile rămase: email.
 * - Pe 1 ale lunii (`monthly`): raportul lunii trecute, pe email, către noi și (dacă are
 *   `reportTo`) către client, în limba lui; apoi șterge datele mai vechi de 400 de zile.
 *
 * Nu se salvează nimic despre vizitatori: doar starea site-urilor.
 */
import { DurableObject } from 'cloudflare:workers';
import { SITES, type MonitoredSite } from '../data/monitorizare';
import { status } from '../i18n/status';
import {
  certDays,
  dayKey,
  deZile,
  periodDays,
  shiftDay,
  statusLink,
  summarize,
  type CertInfo,
  type DayRow,
  type Incident,
  type SiteState,
} from './status';

/** Cron-ul raportului lunar (același ca în wrangler.jsonc); celălalt e verificarea la 5 minute. */
export const MONTHLY_CRON = '0 7 1 * *';

const TIMEOUT_MS = 10_000;
const CERT_EVERY_MS = 20 * 3_600_000;
const CERT_WARN_DAYS = 10;
const KEEP_DAYS = 400;
const UA = 'NovaVisioTech-Monitor/1.0 (+https://novavisiotech.ro/status/)';

type Secrets = { RESEND_API_KEY?: string; CONTACT_TO?: string; CONTACT_FROM?: string };
type Issuance = {
  dns_names?: string[];
  issuer?: { friendly_name?: string };
  not_before: string;
  not_after: string;
  revoked?: boolean;
};

export type Report = {
  days: DayRow[];
  incidents: Incident[];
  state: SiteState | null;
  cert: CertInfo | null;
  firstDay: string | null;
};

const fmtTime = (ms: number) =>
  new Intl.DateTimeFormat('ro-RO', {
    timeZone: 'Europe/Bucharest',
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(ms);

export class Monitor extends DurableObject<Env> {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    const sql = ctx.storage.sql;
    sql.exec(`CREATE TABLE IF NOT EXISTS days (
      site TEXT NOT NULL, day TEXT NOT NULL, total INTEGER NOT NULL, up INTEGER NOT NULL,
      ms INTEGER NOT NULL, PRIMARY KEY (site, day)
    )`);
    sql.exec(`CREATE TABLE IF NOT EXISTS state (
      site TEXT PRIMARY KEY, at INTEGER NOT NULL, ok INTEGER NOT NULL, code INTEGER NOT NULL,
      ms INTEGER NOT NULL, fails INTEGER NOT NULL, since INTEGER NOT NULL
    )`);
    sql.exec(`CREATE TABLE IF NOT EXISTS incidents (
      site TEXT NOT NULL, start_at INTEGER NOT NULL, end_at INTEGER, code INTEGER NOT NULL,
      PRIMARY KEY (site, start_at)
    )`);
    sql.exec(`CREATE TABLE IF NOT EXISTS certs (
      site TEXT PRIMARY KEY, not_after TEXT, issuer TEXT, checked INTEGER NOT NULL
    )`);
  }

  /** Verificarea de la 5 minute: toate site-urile deodată, apoi certificatele care trebuie văzute. */
  async tick() {
    await Promise.all(SITES.map((s) => this.check(s)));
    const sql = this.ctx.storage.sql;
    for (const s of SITES) {
      const row = sql
        .exec<{ checked: number }>('SELECT checked FROM certs WHERE site = ?', s.id)
        .toArray()[0];
      if (!row || row.checked < Date.now() - CERT_EVERY_MS) await this.checkCert(s);
    }
  }

  private async check(site: MonitoredSite) {
    const at = Date.now();
    let code = 0;
    try {
      const res = await fetch(site.url, {
        headers: { 'User-Agent': UA },
        redirect: 'follow',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      code = res.status;
      await res.body?.cancel();
    } catch {
      // fără răspuns în 10 secunde (sau DNS / conexiune căzută): cod 0
    }
    const ok = code > 0 && code < 400;
    const ms = Date.now() - at;
    const sql = this.ctx.storage.sql;

    sql.exec(
      `INSERT INTO days (site, day, total, up, ms) VALUES (?, ?, 1, ?, ?)
       ON CONFLICT (site, day) DO UPDATE SET total = total + 1, up = up + excluded.up, ms = ms + excluded.ms`,
      site.id,
      dayKey(at),
      ok ? 1 : 0,
      ok ? ms : 0,
    );

    const prev = sql.exec<SiteState>('SELECT * FROM state WHERE site = ?', site.id).toArray()[0];
    const fails = ok ? 0 : (prev?.fails ?? 0) + 1;
    const since = prev && !!prev.ok === ok ? prev.since : at;
    sql.exec(
      `INSERT INTO state (site, at, ok, code, ms, fails, since) VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT (site) DO UPDATE SET at = excluded.at, ok = excluded.ok, code = excluded.code,
       ms = excluded.ms, fails = excluded.fails, since = excluded.since`,
      site.id,
      at,
      ok ? 1 : 0,
      code,
      ms,
      fails,
      since,
    );

    if (fails === 2) {
      sql.exec(
        'INSERT OR IGNORE INTO incidents (site, start_at, end_at, code) VALUES (?, ?, NULL, ?)',
        site.id,
        since,
        code,
      );
      await this.alert(
        `🔴 ${site.name} nu răspunde`,
        `${site.url} nu răspunde din ${fmtTime(since)} (${code ? `cod ${code}` : 'fără răspuns în 10 secunde'}).\n\nPagina de status: ${statusLink(site)}`,
      );
    } else if (ok && prev && prev.fails >= 2) {
      sql.exec('UPDATE incidents SET end_at = ? WHERE site = ? AND end_at IS NULL', at, site.id);
      const min = Math.max(1, Math.round((at - prev.since) / 60_000));
      await this.alert(
        `🟢 ${site.name} merge din nou`,
        `${site.url} răspunde din nou (cod ${code}), după aproximativ ${min} min.\n\nPagina de status: ${statusLink(site)}`,
      );
    }
  }

  private async checkCert(site: MonitoredSite) {
    const host = new URL(site.url).hostname;
    const parent = host.split('.').slice(1).join('.');
    const sql = this.ctx.storage.sql;
    const api = new URL('https://api.certspotter.com/v1/issuances');
    api.searchParams.set('domain', host);
    api.searchParams.append('expand', 'dns_names');
    api.searchParams.append('expand', 'issuer');
    const res = await fetch(api, { signal: AbortSignal.timeout(TIMEOUT_MS) }).catch(
      () => undefined,
    );
    if (!res?.ok) {
      // serviciul n-a răspuns: mai încercăm peste o oră, cu datele vechi păstrate
      await res?.body?.cancel();
      sql.exec(
        `INSERT INTO certs (site, not_after, issuer, checked) VALUES (?, NULL, NULL, ?)
         ON CONFLICT (site) DO UPDATE SET checked = excluded.checked`,
        site.id,
        Date.now() - CERT_EVERY_MS + 3_600_000,
      );
      return;
    }
    const now = Date.now();
    const best = ((await res.json()) as Issuance[])
      .filter(
        (c) =>
          !c.revoked &&
          Date.parse(c.not_before) <= now &&
          (c.dns_names?.includes(host) || c.dns_names?.includes(`*.${parent}`)),
      )
      .sort((a, b) => Date.parse(b.not_after) - Date.parse(a.not_after))[0];
    sql.exec(
      `INSERT INTO certs (site, not_after, issuer, checked) VALUES (?, ?, ?, ?)
       ON CONFLICT (site) DO UPDATE SET not_after = excluded.not_after, issuer = excluded.issuer,
       checked = excluded.checked`,
      site.id,
      best?.not_after ?? null,
      best?.issuer?.friendly_name ?? null,
      now,
    );
    if (best && certDays(best.not_after, now) <= CERT_WARN_DAYS)
      await this.alert(
        `🟠 Certificatul SSL al ${site.name} expiră curând`,
        `Certificatul pentru ${host} expiră pe ${fmtTime(Date.parse(best.not_after))} (${certDays(best.not_after, now)} zile).`,
      );
  }

  /** Datele unei perioade (zile AAAA-LL-ZZ, inclusiv) pentru pagina de status. */
  report(site: string, from: string, to: string): Report {
    const sql = this.ctx.storage.sql;
    const days = sql
      .exec<DayRow>(
        'SELECT day, total, up, ms FROM days WHERE site = ? AND day BETWEEN ? AND ? ORDER BY day',
        site,
        from,
        to,
      )
      .toArray();
    // întreruperile care se suprapun cu perioada (cu o zi de rezervă la capete, apoi exact)
    const incidents = sql
      .exec<{ start_at: number; end_at: number | null; code: number }>(
        'SELECT start_at, end_at, code FROM incidents WHERE site = ? AND start_at < ? AND (end_at IS NULL OR end_at > ?) ORDER BY start_at DESC',
        site,
        Date.parse(`${shiftDay(to, 1)}T00:00:00Z`),
        Date.parse(`${shiftDay(from, -1)}T00:00:00Z`),
      )
      .toArray()
      .map((i) => ({ start: i.start_at, end: i.end_at, code: i.code }))
      .filter((i) => dayKey(i.start) <= to && (i.end === null || dayKey(i.end) >= from));
    const state = sql.exec<SiteState>('SELECT * FROM state WHERE site = ?', site).toArray()[0];
    const cert = sql
      .exec<{ not_after: string | null; issuer: string | null; checked: number }>(
        'SELECT not_after, issuer, checked FROM certs WHERE site = ?',
        site,
      )
      .toArray()[0];
    const first = sql
      .exec<{ day: string | null }>('SELECT MIN(day) AS day FROM days WHERE site = ?', site)
      .toArray()[0];
    return {
      days,
      incidents,
      state: state ?? null,
      cert: cert ? { notAfter: cert.not_after, issuer: cert.issuer, checked: cert.checked } : null,
      firstDay: first?.day ?? null,
    };
  }

  /** Rapoartele lunii trecute (cron-ul de pe 1 ale lunii), apoi curățenia. */
  async monthly(at = Date.now()) {
    // cron-ul pornește pe 1 ale lunii, deci ziua de ieri e în luna raportului
    const month = dayKey(at - 86_400_000).slice(0, 7);
    const days = periodDays(month);
    const lines: string[] = [];
    for (const site of SITES) {
      const r = this.report(site.id, days[0], days.at(-1)!);
      const sum = summarize(r.days, r.incidents);
      const t = status(site.lang);
      const num = new Intl.NumberFormat(site.lang, { maximumFractionDigits: 2 });
      const monthName = new Intl.DateTimeFormat(site.lang, {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(Date.parse(`${month}-15T12:00:00Z`));
      const uptime = sum.uptime === null ? t.client.noData : `${num.format(sum.uptime)}%`;
      const response = sum.avgMs === null ? t.client.noData : `${num.format(sum.avgMs)} ms`;
      const ssl = r.cert?.notAfter
        ? t.client.sslDays
            .replace('{n}', String(certDays(r.cert.notAfter, at)))
            .replace('{de}', deZile(site.lang, certDays(r.cert.notAfter, at)))
        : t.client.sslUnknown;
      const link = statusLink(site, month);
      lines.push(
        `${site.name}: ${uptime} disponibil, ${sum.incidents} întreruperi, ${response}\n${link}`,
      );
      if (site.reportTo?.length) {
        const fill = (s: string) =>
          s
            .replace('{site}', site.name)
            .replace('{month}', monthName)
            .replace('{uptime}', uptime)
            .replace('{response}', response)
            .replace('{incidents}', String(sum.incidents))
            .replace('{ssl}', ssl)
            .replace('{link}', link);
        await this.mail(site.reportTo, fill(t.mail.subject), fill(t.mail.body));
      }
    }
    if (lines.length) await this.alert(`Rapoartele lunare: ${month}`, `${lines.join('\n\n')}\n`);

    const old = shiftDay(dayKey(at), -KEEP_DAYS);
    const sql = this.ctx.storage.sql;
    sql.exec('DELETE FROM days WHERE day < ?', old);
    sql.exec(
      'DELETE FROM incidents WHERE end_at IS NOT NULL AND end_at < ?',
      at - KEEP_DAYS * 86_400_000,
    );
  }

  /** Email către noi (CONTACT_TO). */
  private alert(subject: string, text: string) {
    const to = ((this.env as unknown as Secrets).CONTACT_TO ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    return this.mail(to, subject, text);
  }

  private async mail(to: string[], subject: string, text: string) {
    const { RESEND_API_KEY, CONTACT_FROM } = this.env as unknown as Secrets;
    if (!RESEND_API_KEY || !to.length) return;
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM ?? 'Nova Visio Tech <site@novavisiotech.ro>',
        to,
        subject,
        text,
      }),
    }).catch(() => undefined);
    if (!res?.ok) console.error('monitor: Resend', res?.status);
  }
}
