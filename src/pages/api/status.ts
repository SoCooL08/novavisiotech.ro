/**
 * GET /api/status/?s=<cod>[&luna=AAAA-LL]: datele paginii de status a unui client cu mentenanță
 * (src/scripts/status.ts), din Durable Object-ul monitorizării (src/lib/monitor.ts). Fără `luna`:
 * ultimele 30 de zile. Un cod necunoscut primește 404.
 */
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { siteById } from '../../data/monitorizare';
import { dayKey, MONTH, periodDays, summarize, type StatusResponse } from '../../lib/status';

export const prerender = false;

const reply = (body: Record<string, unknown>, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export const GET: APIRoute = async ({ url }) => {
  const site = siteById(url.searchParams.get('s') ?? '');
  if (!site) return reply({ error: 'not-found' }, 404);
  const now = Date.now();
  const thisMonth = dayKey(now).slice(0, 7);
  const asked = url.searchParams.get('luna');
  const month = asked && MONTH.test(asked) && asked <= thisMonth ? asked : null;
  const days = periodDays(month, now);

  const r = await env.MONITOR.getByName('nvt').report(site.id, days[0], days.at(-1)!);
  const byDay = new Map(r.days.map((d) => [d.day, d]));
  // lunile cu date, de la cea mai nouă (cel mult 12)
  const months: string[] = [];
  if (r.firstDay)
    for (let m = thisMonth; m >= r.firstDay.slice(0, 7) && months.length < 12;) {
      months.push(m);
      const [y, mo] = m.split('-').map(Number);
      m = mo === 1 ? `${y - 1}-12` : `${y}-${String(mo - 1).padStart(2, '0')}`;
    }

  return reply({
    site: { name: site.name, url: site.url, backup: site.backup },
    month,
    days: days.map((day) => ({
      day,
      total: byDay.get(day)?.total ?? 0,
      up: byDay.get(day)?.up ?? 0,
    })),
    summary: summarize(r.days, r.incidents),
    incidents: r.incidents,
    state: r.state,
    cert: r.cert,
    months,
    now,
  } satisfies StatusResponse);
};
