/**
 * Portalul clienților (src/components/page/PortalPage.astro). La deschidere:
 * 1. cu ?t=… (linkul din email): POST la /api/portal/ ca să primească sesiunea, apoi scoate
 *    tokenul din adresă;
 * 2. GET /api/portal/: cu sesiune, desenează proiectele (etapa, ce urmează, tranșele, fișierele);
 *    fără sesiune, arată formularul de intrare (email + Turnstile, acțiunea „portal”).
 */
// doar tipuri din src/data/portal.ts: datele clienților nu au voie să ajungă în JavaScript-ul public
import type { Project, Step } from '../data/portal';
import type { PortalClientTexts } from '../i18n/portal';

type Data = {
  name: string;
  company: string;
  projects: (Project & { statusHref?: string })[];
};
type Turnstile = { render: (el: HTMLElement, opts: Record<string, unknown>) => string };

const TAGS = { ro: 'ro-RO', en: 'en-GB', de: 'de-DE' } as const;

const root = document.querySelector<HTMLElement>('[data-po]');
if (root) void init(root);

async function init(root: HTMLElement) {
  const t = JSON.parse(
    root.querySelector<HTMLTemplateElement>('template[data-po-t]')!.innerHTML,
  ) as PortalClientTexts;
  const lang = (root.dataset.lang ?? 'ro') as keyof typeof TAGS;
  const tag = TAGS[lang] ?? 'ro-RO';
  const $ = (name: string) => root.querySelector<HTMLElement>(`[data-po-${name}]`)!;
  // ordinea etapelor = ordinea textelor lor (aceeași ca STEPS din src/data/portal.ts)
  const STEPS = Object.keys(t.steps) as Step[];
  const msg = $('msg');
  const form = $('login') as unknown as HTMLFormElement;
  const fill = (s: string, vars: Record<string, string | number>) =>
    s.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
  const date = (day: string) =>
    new Intl.DateTimeFormat(tag, { dateStyle: 'medium', timeZone: 'UTC' }).format(
      Date.parse(`${day}T12:00:00Z`),
    );
  const today = new Date().toISOString().slice(0, 10);
  const el = <K extends keyof HTMLElementTagNameMap>(name: K, cls?: string, text?: string) => {
    const e = document.createElement(name);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };

  const api = (body?: Record<string, unknown>) =>
    fetch('/api/portal/', {
      method: body ? 'POST' : 'GET',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: body ? JSON.stringify({ ...body, locale: lang }) : undefined,
      credentials: 'same-origin',
    });

  // 1. linkul din email → sesiune
  const url = new URL(location.href);
  const token = url.searchParams.get('t');
  let note = '';
  if (token) {
    msg.textContent = t.entering;
    url.searchParams.delete('t');
    history.replaceState(null, '', url);
    const res = await api({ action: 'login', t: token }).catch(() => undefined);
    if (!res?.ok) note = t.expired;
  }

  // 2. proiectele sau formularul
  const res = await api().catch(() => undefined);
  if (res?.ok) {
    render((await res.json()) as Data);
    msg.textContent = '';
    $('body').hidden = false;
  } else {
    const error = res && res.status === 503 ? t.errors.config : note;
    msg.textContent = error;
    showLogin();
  }

  $('logout').addEventListener('click', async () => {
    await api({ action: 'logout' }).catch(() => undefined);
    location.reload();
  });

  function render(d: Data) {
    $('hello').textContent = fill(t.hello, { name: d.name });
    $('company').textContent = d.company;
    const list = $('projects');
    list.replaceChildren(...d.projects.map(project));
  }

  function project(p: Data['projects'][number]) {
    const card = el('article', 'po-card');
    card.appendChild(el('h3', '', p.name));
    if (p.url) {
      const a = el('a', 'po-link', new URL(p.url).hostname);
      a.href = p.url;
      a.target = '_blank';
      a.rel = 'noopener';
      card.appendChild(a);
    }

    // etapele: făcute ✓, cea curentă ●, restul gri
    const now = STEPS.indexOf(p.step);
    const steps = el('ol', 'po-steps');
    STEPS.forEach((s, i) => {
      const li = el('li', '', t.steps[s]);
      li.dataset.state = i < now ? 'done' : i === now ? 'now' : 'todo';
      if (i === now) li.setAttribute('aria-current', 'step');
      steps.appendChild(li);
    });
    card.appendChild(steps);
    card.appendChild(
      el(
        'p',
        'po-steplabel',
        fill(t.stepLabel, { n: now + 1, total: STEPS.length, step: t.steps[p.step] }),
      ),
    );
    if (p.next) card.appendChild(el('p', 'po-next', `${t.next}: ${p.next}`));
    if (p.launch) card.appendChild(el('p', 'po-next', fill(t.launch, { date: date(p.launch) })));

    // tranșele
    if (p.payments.length) {
      const money = (n: number) =>
        new Intl.NumberFormat(tag, {
          style: 'currency',
          currency: p.currency,
          currencyDisplay: 'narrowSymbol',
          maximumFractionDigits: 0,
        }).format(n);
      card.appendChild(el('h4', '', t.payments));
      const table = el('table', 'po-table');
      const head = el('tr');
      for (const c of [t.cols.label, t.cols.amount, t.cols.due, t.cols.state])
        head.appendChild(el('th', '', c));
      table.appendChild(el('thead')).appendChild(head);
      const body = el('tbody');
      for (const pay of p.payments) {
        const tr = el('tr');
        tr.appendChild(el('td', '', pay.label));
        tr.appendChild(el('td', '', money(pay.amount)));
        tr.appendChild(el('td', '', date(pay.due)));
        const state = pay.paid ? 'paid' : pay.due < today ? 'late' : 'open';
        const badge = el(
          'span',
          'po-badge',
          state === 'paid' ? fill(t.paid, { date: date(pay.paid!) }) : t[state],
        );
        badge.dataset.state = state;
        tr.appendChild(el('td')).appendChild(badge);
        body.appendChild(tr);
      }
      table.appendChild(body);
      card.appendChild(table);
      const total = p.payments.reduce((n, x) => n + x.amount, 0);
      const paid = p.payments.reduce((n, x) => n + (x.paid ? x.amount : 0), 0);
      const totals = el('p', 'po-totals');
      totals.appendChild(
        el('span', '', fill(t.paidTotal, { paid: money(paid), total: money(total) })),
      );
      if (total > paid)
        totals.appendChild(el('span', '', fill(t.left, { left: money(total - paid) })));
      card.appendChild(totals);
    }

    // fișierele
    card.appendChild(el('h4', '', t.files));
    const files = el('ul', 'po-files');
    for (const f of p.files) {
      const a = el('a', 'po-link', f.label);
      a.href = f.href;
      a.target = '_blank';
      a.rel = 'noopener';
      files.appendChild(el('li')).appendChild(a);
    }
    if (!p.files.length) files.appendChild(el('li', '', t.noFiles));
    card.appendChild(files);

    const actions = el('p', 'po-actions');
    const ask = el('a', 'po-btn', t.ask);
    ask.href = `${root.dataset.wa}?text=${encodeURIComponent(fill(t.askText, { project: p.name }))}`;
    ask.target = '_blank';
    ask.rel = 'noopener';
    actions.appendChild(ask);
    if (p.statusHref) {
      const s = el('a', 'po-btn po-ghost', t.statusLink);
      s.href = p.statusHref;
      actions.appendChild(s);
    }
    card.appendChild(actions);
    return card;
  }

  function showLogin() {
    form.hidden = false;
    let captcha = '';
    // Turnstile: scriptul Cloudflare se încarcă la primul contact cu formularul (ca în ContactBlock)
    form.addEventListener(
      'focusin',
      () => {
        const sitekey = form.dataset.sitekey;
        if (!sitekey) return;
        const s = document.createElement('script');
        s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        s.async = true;
        s.onload = () => {
          const ts = (window as unknown as { turnstile?: Turnstile }).turnstile;
          const box = form.querySelector<HTMLElement>('[data-turnstile]');
          if (!ts || !box) return;
          ts.render(box, {
            sitekey,
            action: 'portal',
            theme: 'dark',
            language: lang,
            appearance: 'interaction-only',
            callback: (x: string) => (captcha = x),
            'expired-callback': () => (captcha = ''),
          });
        };
        document.head.appendChild(s);
      },
      { once: true },
    );

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
      button.disabled = true;
      msg.textContent = t.sending;
      let out: { ok?: boolean; error?: keyof PortalClientTexts['errors'] } = {};
      try {
        const res = await api({
          action: 'link',
          email: new FormData(form).get('email'),
          token: captcha,
        });
        out = (await res.json()) as typeof out;
      } catch {
        out = { error: 'server' };
      }
      button.disabled = false;
      msg.textContent = out.ok ? t.sent : t.errors[out.error ?? 'server'];
    });
  }
}
