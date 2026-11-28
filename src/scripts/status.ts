/**
 * Pagina de status (src/components/page/StatusPage.astro): citește codul din link (?s=…) și luna
 * (?luna=AAAA-LL), aduce datele de la /api/status/ și completează blocurile: starea de acum,
 * indicatorii, bara zi cu zi (cu explicație la hover), întreruperile și lista rapoartelor lunare.
 * „Descarcă raportul” = tipărirea paginii (CSS-ul de print lasă doar raportul).
 */
import type { StatusClient } from '../i18n/status';
import type { StatusResponse } from '../lib/status';

const TAGS = { ro: 'ro-RO', en: 'en-GB', de: 'de-DE' } as const;
const TZ = 'Europe/Bucharest';

const root = document.querySelector<HTMLElement>('[data-st]');
if (root) init(root);

function init(root: HTMLElement) {
  const t = JSON.parse(
    root.querySelector<HTMLTemplateElement>('template[data-st-t]')!.innerHTML,
  ) as StatusClient;
  const tag = TAGS[(root.dataset.lang ?? 'ro') as keyof typeof TAGS] ?? 'ro-RO';
  // „19 zile”, dar „20 de zile”: în română, de la 20 în sus (și la sute) numărul cere „de”
  const de = (n: number) =>
    tag === 'ro-RO' && n > 0 && (n % 100 === 0 || n % 100 >= 20) ? 'de ' : '';
  const $ = <T extends HTMLElement = HTMLElement>(name: string) =>
    root.querySelector<T>(`[data-st-${name}]`)!;
  const msg = $('msg');
  const body = $('body');
  const params = new URLSearchParams(location.search);
  const code = params.get('s');

  if (!code) {
    msg.textContent = '';
    $('nocode').hidden = false;
    return;
  }

  // schimbarea limbii păstrează codul (linkurile spre /status/, /en/status/, /de/status/)
  const paths = JSON.parse(root.dataset.paths ?? '[]') as string[];
  for (const a of document.querySelectorAll<HTMLAnchorElement>('a[href]')) {
    const u = new URL(a.href, location.href);
    if (u.origin === location.origin && paths.includes(u.pathname)) {
      u.search = location.search;
      a.href = u.href;
    }
  }

  const fill = (s: string, vars: Record<string, string | number>) =>
    s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
  const num = (n: number, digits = 0) =>
    new Intl.NumberFormat(tag, { maximumFractionDigits: digits }).format(n);
  const date = (ms: number, opts: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(tag, { timeZone: TZ, ...opts }).format(ms);
  const dayLabel = (day: string) =>
    date(Date.parse(`${day}T12:00:00Z`), { day: 'numeric', month: 'short' });
  const monthLabel = (m: string) =>
    date(Date.parse(`${m}-15T12:00:00Z`), { month: 'long', year: 'numeric' });
  // 99,996% nu se rotunjește la 100%: 100% înseamnă că n-a picat nicio verificare
  const pct = (p: number) => `${num(p === 100 ? 100 : Math.floor(p * 100) / 100, 2)}%`;
  const duration = (min: number) =>
    min < 60
      ? fill(t.duration, { n: Math.max(1, min) })
      : fill(t.durationLong, { h: Math.floor(min / 60), m: min % 60 });
  const ago = (ms: number, now: number) => {
    const rtf = new Intl.RelativeTimeFormat(tag, { numeric: 'auto' });
    const min = Math.round((now - ms) / 60_000);
    return min < 60 ? rtf.format(-min, 'minute') : rtf.format(-Math.round(min / 60), 'hour');
  };

  const render = (d: StatusResponse) => {
    $('name').textContent = d.site.name;
    const link = $<HTMLAnchorElement>('url');
    link.href = d.site.url;
    link.textContent = new URL(d.site.url).hostname;

    // starea de acum: căzut abia după două verificări nereușite la rând (ca la întreruperi)
    const now = $('now');
    const s = d.state;
    const state = !s ? 'pending' : s.fails >= 2 ? 'down' : 'up';
    now.dataset.state = state;
    $('now-icon').textContent = state === 'up' ? '✓' : state === 'down' ? '✕' : '…';
    $('now-title').textContent = t[state];
    $('now-sub').textContent = !s
      ? ''
      : state === 'down'
        ? fill(t.downSince, { time: date(s.since, { dateStyle: 'medium', timeStyle: 'short' }) })
        : fill(t.lastCheck, { time: ago(s.at, d.now) });

    $('period').textContent = d.month ? fill(t.month, { month: monthLabel(d.month) }) : t.last30;

    const sum = d.summary;
    $('uptime').textContent = sum.uptime === null ? t.noData : pct(sum.uptime);
    $('uptime-sub').textContent =
      sum.uptime === null ? '' : fill(t.uptimeSub, { down: num(sum.downMin) });
    $('response').textContent = sum.avgMs === null ? t.noData : `${num(sum.avgMs)} ms`;

    const cert = d.cert?.notAfter ? d.cert : null;
    const left = cert ? Math.floor((Date.parse(cert.notAfter!) - d.now) / 86_400_000) : 0;
    $('ssl').textContent = !cert
      ? t.sslUnknown
      : left < 0
        ? t.sslExpired
        : fill(t.sslDays, { n: left, de: de(left) });
    $('ssl-sub').textContent = cert
      ? fill(t.sslSub, {
          issuer: cert.issuer ?? '',
          date: date(Date.parse(cert.notAfter!), { dateStyle: 'medium' }),
        })
      : '';

    const b = d.site.backup;
    $('backup').textContent = t.backupEvery[b.every];
    $('backup-sub').textContent = [
      b.keepDays ? fill(t.backupKeep, { n: b.keepDays, de: de(b.keepDays) }) : t.backupAll,
      fill(t.backupChecked, {
        date: date(Date.parse(`${b.checked}T12:00:00Z`), { dateStyle: 'medium' }),
      }),
    ].join(' · ');

    // o bară pe zi; textul fiecărei zile e și în listă (pentru cititoarele de ecran)
    const strip = $('days');
    strip.replaceChildren();
    for (const day of d.days) {
      const li = document.createElement('li');
      const p = day.total ? (day.up / day.total) * 100 : null;
      li.dataset.level = p === null ? 'none' : p === 100 ? 'good' : p >= 99 ? 'warn' : 'bad';
      const down = (day.total - day.up) * 5;
      const text =
        p === null
          ? `${dayLabel(day.day)}: ${t.noData}`
          : fill(down ? t.dayTipDown : t.dayTip, {
              date: dayLabel(day.day),
              pct: pct(p),
              down: num(down),
            });
      li.dataset.tip = text;
      const sr = document.createElement('span');
      sr.className = 'sr-only';
      sr.textContent = text;
      li.appendChild(sr);
      strip.appendChild(li);
    }

    const list = $('incidents');
    list.replaceChildren();
    for (const i of d.incidents) {
      const li = document.createElement('li');
      const start = date(i.start, { dateStyle: 'medium', timeStyle: 'short' });
      const len = i.end === null ? t.ongoing : duration(Math.round((i.end - i.start) / 60_000));
      const why = i.code ? fill(t.code, { code: i.code }) : t.timeout;
      li.textContent = `${start} · ${len} · ${why}`;
      list.appendChild(li);
    }
    if (!d.incidents.length) {
      const li = document.createElement('li');
      li.className = 'st-empty';
      li.textContent = t.noIncidents;
      list.appendChild(li);
    }

    const select = $('months') as unknown as HTMLSelectElement;
    select.replaceChildren();
    for (const [value, label] of [['', t.last30], ...d.months.map((m) => [m, monthLabel(m)])]) {
      const o = document.createElement('option');
      o.value = value;
      o.textContent = label;
      o.selected = value === (d.month ?? '');
      select.appendChild(o);
    }

    msg.textContent = '';
    body.hidden = false;
  };

  const load = async (month: string | null) => {
    const q = new URLSearchParams({ s: code });
    if (month) q.set('luna', month);
    try {
      const res = await fetch(`/api/status/?${q}`, { headers: { Accept: 'application/json' } });
      if (res.status === 404) {
        msg.textContent = t.notFound;
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      render((await res.json()) as StatusResponse);
    } catch {
      msg.textContent = t.error;
    }
  };

  ($('months') as unknown as HTMLSelectElement).addEventListener('change', (e) => {
    const month = (e.target as HTMLSelectElement).value || null;
    const u = new URL(location.href);
    if (month) u.searchParams.set('luna', month);
    else u.searchParams.delete('luna');
    history.replaceState(null, '', u);
    void load(month);
  });
  $('pdf').addEventListener('click', () => print());

  // explicația zilei la hover / atingere, deasupra barei
  const tip = $('tip');
  const strip = $('days');
  strip.addEventListener('pointerover', (e) => {
    const li = (e.target as HTMLElement).closest<HTMLElement>('li[data-tip]');
    if (!li) return;
    tip.textContent = li.dataset.tip ?? '';
    tip.hidden = false;
    const wrap = strip.getBoundingClientRect();
    const box = li.getBoundingClientRect();
    const half = tip.offsetWidth / 2;
    const x = box.left - wrap.left + box.width / 2;
    tip.style.left = `${Math.min(Math.max(x, half), wrap.width - half)}px`;
  });
  strip.addEventListener('pointerleave', () => (tip.hidden = true));

  void load(params.get('luna'));
}
