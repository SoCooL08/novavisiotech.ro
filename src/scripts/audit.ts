/**
 * Auditul SEO instant (/audit-seo-gratuit/): cere /api/audit/ și desenează raportul (scorul în
 * cerc, apoi cele 14 verificări, cele de reparat întâi). Textele vin din i18n/audit.ts (JSON).
 */
import type { AuditClient } from '../i18n/audit';
import type { AuditError, AuditResult, Check } from '../lib/audit-seo';

const root = document.querySelector<HTMLElement>('[data-au]');
const tEl = document.querySelector<HTMLTemplateElement>('template[data-au-t]');
if (root && tEl) init(root, JSON.parse(tEl.innerHTML) as AuditClient);

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text = '') {
  const e = document.createElement(tag);
  e.className = cls;
  if (text) e.textContent = text;
  return e;
}

function init(root: HTMLElement, t: AuditClient) {
  const form = root.querySelector<HTMLFormElement>('[data-au-form]')!;
  const input = form.querySelector<HTMLInputElement>('[name="url"]')!;
  const msg = root.querySelector<HTMLElement>('[data-au-msg]')!;
  const go = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const result = document.querySelector<HTMLElement>('[data-au-result]')!;
  const list = result.querySelector<HTMLElement>('[data-au-list]')!;
  const scoreEl = result.querySelector<HTMLElement>('[data-au-score]')!;
  const ring = result.querySelector<HTMLElement>('[data-au-ring]')!;
  const urlEl = result.querySelector<HTMLElement>('[data-au-url]')!;
  const counts = result.querySelector<HTMLElement>('[data-au-counts]')!;

  const item = (c: Check) => {
    const text = t.checks[c.id];
    const li = el('li', 'au-item');
    li.dataset.status = c.status;
    const head = el('div', 'au-head');
    head.appendChild(el('span', 'au-name', text.name));
    head.appendChild(el('span', 'au-badge', t.statuses[c.status]));
    li.appendChild(head);
    li.appendChild(el('p', 'au-text', c.status === 'ok' ? text.ok : text.fail));
    const label = t.values[c.id];
    if (label && c.value) li.appendChild(el('p', 'au-value', `${label} ${c.value}`));
    return li;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const url = input.value.trim();
    msg.textContent = '';
    if (!url) {
      msg.textContent = t.errors.invalid;
      return input.focus();
    }
    go.disabled = true;
    msg.textContent = t.checking;
    let data: AuditResult & { error?: AuditError };
    try {
      const res = await fetch(`/api/audit/?url=${encodeURIComponent(url)}`, {
        headers: { Accept: 'application/json' },
      });
      data = await res.json();
    } catch {
      data = { error: 'failed' } as AuditResult & { error: AuditError };
    }
    go.disabled = false;
    if (data.error || !data.checks) {
      msg.textContent = t.errors[data.error ?? 'failed'];
      return;
    }
    msg.textContent = '';
    const order = { fail: 0, warn: 1, ok: 2 };
    const checks = [...data.checks].sort((a, b) => order[a.status] - order[b.status]);
    list.replaceChildren();
    for (const c of checks) list.appendChild(item(c));
    scoreEl.textContent = String(data.score);
    ring.style.setProperty('--au-p', String(data.score));
    ring.dataset.level = data.score >= 85 ? 'ok' : data.score >= 60 ? 'warn' : 'fail';
    urlEl.textContent = data.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    const ok = data.checks.filter((c) => c.status === 'ok').length;
    counts.textContent = `${t.okCount.replace('{n}', String(ok))} · ${t.fixCount.replace('{n}', String(data.checks.length - ok))}`;
    result.hidden = false;
    result.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  });
}
