/**
 * Verificarea de domeniu (/verificare-domeniu-ro/): lista de domenii apare imediat (aceeași funcție
 * ca în Worker, src/lib/domenii.ts), apoi /api/domeniu/ completează starea fiecăruia. La un domeniu
 * liber: butonul de WhatsApp cu domeniul în mesaj (numărat de /api/click/ ca orice WhatsApp).
 */
import type { DomeniuClient } from '../i18n/domeniu';
import { candidates, type DomainResult } from '../lib/domenii';

const root = document.querySelector<HTMLElement>('[data-dom]');
const tEl = document.querySelector<HTMLTemplateElement>('template[data-dom-t]');
if (root && tEl) init(root, JSON.parse(tEl.innerHTML) as DomeniuClient);

/** Un element cu clasă și text (fără innerHTML). */
function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text = '') {
  const e = document.createElement(tag);
  e.className = cls;
  if (text) e.textContent = text;
  return e;
}

function init(root: HTMLElement, t: DomeniuClient) {
  const form = root.querySelector<HTMLFormElement>('[data-dom-form]')!;
  const input = form.querySelector<HTMLInputElement>('[name="nume"]')!;
  const msg = root.querySelector<HTMLElement>('[data-dom-msg]')!;
  const result = document.querySelector<HTMLElement>('[data-dom-result]')!;
  const list = result.querySelector<HTMLElement>('[data-dom-list]')!;
  const note = result.querySelector<HTMLElement>('[data-dom-note]')!;
  let run = 0;

  const row = (domain: string) => {
    const li = el('li', 'dom-row');
    li.dataset.status = 'wait';
    // pe telefon, un domeniu lung se rupe doar înainte de extensie (<wbr>), nu în mijlocul ei
    const name = el('span', 'dom-name');
    const dot = domain.lastIndexOf('.');
    name.appendChild(document.createTextNode(domain.slice(0, dot)));
    name.appendChild(document.createElement('wbr'));
    name.appendChild(document.createTextNode(domain.slice(dot)));
    li.appendChild(name);
    li.appendChild(el('span', 'dom-state', t.checking));
    return li;
  };

  const fill = (li: HTMLElement, r: DomainResult) => {
    li.dataset.status = r.status;
    const state = li.querySelector('.dom-state')!;
    state.textContent = r.status === 'liber' ? t.free : r.status === 'ocupat' ? t.taken : t.unknown;
    if (r.status === 'ocupat' && r.since) {
      li.appendChild(el('span', 'dom-since', `${t.since} ${r.since.slice(0, 4)}`));
    }
    if (r.status === 'liber') {
      const a = el('a', 'dom-wa', t.waLabel);
      a.href = `${t.wa}?text=${encodeURIComponent(t.waMessage.replace('{d}', r.domain))}`;
      a.target = '_blank';
      a.rel = 'noopener';
      li.appendChild(a);
    }
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const domains = candidates(input.value);
    msg.textContent = '';
    input.setAttribute('aria-invalid', String(!domains.length));
    if (!domains.length) {
      msg.textContent = t.invalid;
      return input.focus();
    }
    const id = ++run;
    const rows = new Map(domains.map((d) => [d, row(d)]));
    list.replaceChildren();
    for (const li of rows.values()) list.appendChild(li);
    note.textContent = '';
    result.hidden = false;
    result.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });

    let data: { results?: DomainResult[]; error?: string };
    try {
      const res = await fetch(`/api/domeniu/?nume=${encodeURIComponent(input.value.trim())}`, {
        headers: { Accept: 'application/json' },
      });
      data = await res.json();
    } catch {
      data = { error: 'failed' };
    }
    if (id !== run) return; // a pornit între timp altă verificare
    if (!data.results) {
      for (const li of rows.values()) fill(li, { domain: '', status: 'necunoscut' });
      note.textContent = data.error === 'limit' ? t.limit : t.failed;
      return;
    }
    for (const r of data.results) {
      const li = rows.get(r.domain);
      if (li) fill(li, r);
    }
    const free = data.results.some((r) => r.status === 'liber');
    note.textContent = free ? t.freeNote : t.takenNote;
  });
}
