/**
 * Programarea apelului (/programare-apel/): zilele și orele libere le calculează browserul (aceeași
 * funcție ca serverul, src/lib/programare.ts), orele ocupate vin de la /api/programare/ (GET).
 * Trimiterea: POST JSON cu tokenul Turnstile (acțiunea „programare”, încărcat la primul contact cu
 * formularul, ca pe pagina de contact).
 */
import type { BookingError, ProgramareClient } from '../i18n/programare';
import { ics, slotDays, TZ } from '../lib/programare';

const root = document.querySelector<HTMLElement>('[data-pg]');
const tEl = document.querySelector<HTMLTemplateElement>('template[data-pg-t]');
if (root && tEl) init(root, JSON.parse(tEl.innerHTML) as ProgramareClient);

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text = '') {
  const e = document.createElement(tag);
  e.className = cls;
  if (text) e.textContent = text;
  return e;
}

function init(root: HTMLElement, t: ProgramareClient) {
  const daysEl = root.querySelector<HTMLElement>('[data-pg-days]')!;
  const timesEl = root.querySelector<HTMLElement>('[data-pg-times]')!;
  const chosen = root.querySelector<HTMLElement>('[data-pg-chosen]')!;
  const form = root.querySelector<HTMLFormElement>('[data-pg-form]')!;
  const msg = root.querySelector<HTMLElement>('[data-pg-msg]')!;
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const done = root.querySelector<HTMLElement>('[data-pg-done]')!;
  const days = slotDays();
  let busy = new Set<string>();
  let slot = '';
  let token = '';

  const fmt = (iso: string, o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(t.locale, { timeZone: TZ, ...o }).format(new Date(iso));
  const when = (iso: string) =>
    fmt(iso, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      hour: '2-digit',
      minute: '2-digit',
    });

  const showTimes = (day: (typeof days)[number]) => {
    timesEl.replaceChildren();
    for (const s of day.slots) {
      const b = el('button', 'pg-time', fmt(s, { hour: '2-digit', minute: '2-digit' }));
      b.type = 'button';
      b.dataset.slot = s;
      b.disabled = busy.has(s);
      if (b.disabled) b.title = t.busy;
      b.setAttribute('aria-pressed', String(s === slot));
      b.addEventListener('click', () => {
        slot = s;
        for (const x of timesEl.querySelectorAll('button'))
          x.setAttribute('aria-pressed', String(x === b));
        chosen.textContent = when(s);
        msg.textContent = '';
      });
      timesEl.appendChild(b);
    }
  };

  const showDays = () => {
    daysEl.replaceChildren();
    if (!days.length) {
      daysEl.appendChild(el('p', 'pg-none', t.none));
      return;
    }
    days.forEach((d, i) => {
      const b = el('button', 'pg-day');
      b.type = 'button';
      b.appendChild(el('span', 'pg-wd', fmt(d.slots[0], { weekday: 'short' })));
      b.appendChild(el('span', 'pg-dm', fmt(d.slots[0], { day: 'numeric', month: 'short' })));
      b.setAttribute('aria-pressed', String(i === 0));
      b.addEventListener('click', () => {
        for (const x of daysEl.querySelectorAll('button'))
          x.setAttribute('aria-pressed', String(x === b));
        showTimes(d);
      });
      daysEl.appendChild(b);
    });
    showTimes(days[0]);
  };

  timesEl.textContent = t.loading;
  fetch('/api/programare/', { headers: { Accept: 'application/json' } })
    .then((r) => r.json() as Promise<{ busy?: string[] }>)
    .then((d) => (busy = new Set(d.busy ?? [])))
    .catch(() => undefined)
    .finally(showDays);

  // Turnstile: scriptul Cloudflare se încarcă la primul contact cu formularul (ca în ContactBlock)
  type Turnstile = { render: (el: HTMLElement, opts: Record<string, unknown>) => string };
  let started = false;
  form.addEventListener(
    'focusin',
    () => {
      const sitekey = form.dataset.sitekey;
      if (started || !sitekey) return;
      started = true;
      const s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      s.async = true;
      s.onload = () => {
        const ts = (window as unknown as { turnstile?: Turnstile }).turnstile;
        const box = form.querySelector<HTMLElement>('[data-turnstile]');
        if (!ts || !box) return;
        ts.render(box, {
          sitekey,
          action: 'programare',
          theme: 'dark',
          language: t.locale,
          appearance: 'interaction-only',
          callback: (x: string) => (token = x),
          'expired-callback': () => (token = ''),
        });
      };
      document.head.appendChild(s);
    },
    { once: true },
  );

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!slot) {
      msg.textContent = t.pick;
      return;
    }
    const f = new FormData(form);
    submit.disabled = true;
    msg.textContent = t.sending;
    let out: { ok?: boolean; error?: BookingError } = {};
    try {
      const res = await fetch('/api/programare/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          slot,
          name: f.get('name'),
          contact: f.get('contact'),
          note: f.get('note'),
          consent: f.get('consent') === 'on',
          token,
          locale: t.locale,
        }),
      });
      out = await res.json();
    } catch {
      out = { error: 'server' };
    }
    submit.disabled = false;
    if (!out.ok) {
      msg.textContent = t.errors[out.error ?? 'server'];
      if (out.error === 'taken' || out.error === 'slot') {
        busy.add(slot);
        timesEl
          .querySelector<HTMLButtonElement>(`[data-slot="${slot}"]`)
          ?.setAttribute('disabled', '');
        slot = '';
        chosen.textContent = '';
      }
      return;
    }
    const at = slot;
    done.querySelector('[data-pg-done-text]')!.textContent = t.done.text.replace(
      '{when}',
      when(at),
    );
    done.querySelector('[data-pg-ics]')!.addEventListener('click', () => {
      const file = ics({
        start: at,
        title: 'Nova Visio Tech',
        description: when(at),
        uid: at.replace(/\D/g, ''),
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([file], { type: 'text/calendar' }));
      a.download = 'apel-nova-visio-tech.ics';
      a.click();
    });
    form.hidden = true;
    done.hidden = false;
    done.scrollIntoView({ block: 'center' });
  });
}
