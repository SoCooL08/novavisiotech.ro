/**
 * Asistentul AI: butonul rotund din stânga jos și fereastra de chat. Îl încarcă site.ts după idle,
 * doar când PUBLIC_ASSISTANT=true, deci nu adaugă nimic în HTML-ul paginilor. Conversația stă doar
 * în memoria paginii; răspunsurile vin de la /api/asistent/. Textul răspunsurilor e pus cu
 * textContent, iar adresele (/preturi/, https://…) devin linkuri, fără innerHTML.
 */
import css from '../styles/asistent.css?url';
import { ASISTENT, type AssistError } from '../i18n/asistent';
import type { Locale } from '../i18n/config';

const locale: Locale =
  (/^\/(en|de)(\/|$)/.exec(location.pathname)?.[1] as Locale | undefined) ?? 'ro';
const t = ASISTENT[locale];
const WA = 'https://wa.me/40756160973';
type Turn = { role: 'user' | 'assistant'; content: string };
const history: Turn[] = [];

const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = css;
document.head.appendChild(link);

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text = '') {
  const e = document.createElement(tag);
  e.className = cls;
  if (text) e.textContent = text;
  return e;
}

/** Un paragraf în care adresele interne și linkurile https devin <a>. */
function linkified(text: string) {
  const p = el('p', 'as-text');
  for (const part of text.split(/(https?:\/\/[^\s)]+|\/[a-z0-9-]+(?:\/[a-z0-9-]+)*\/)/gi)) {
    if (/^(https?:\/\/|\/)/i.test(part) && part.length > 1) {
      const a = document.createElement('a');
      a.href = part;
      a.textContent = part;
      if (part.startsWith('http')) {
        a.target = '_blank';
        a.rel = 'noopener';
      }
      p.appendChild(a);
    } else if (part) p.appendChild(document.createTextNode(part));
  }
  return p;
}

const button = el('button', 'as-fab');
button.type = 'button';
button.setAttribute('aria-label', t.button);
button.setAttribute('aria-expanded', 'false');
button.appendChild(el('span', 'as-fab-dot'));
button.appendChild(el('span', 'as-fab-label', t.button));

const panel = el('section', 'as-panel');
panel.hidden = true;
panel.setAttribute('aria-label', t.title);
const head = el('header', 'as-head');
head.appendChild(el('p', 'as-title', t.title));
const close = el('button', 'as-close', '×');
close.type = 'button';
close.setAttribute('aria-label', t.close);
head.appendChild(close);
const log = el('div', 'as-log');
log.setAttribute('aria-live', 'polite');
const form = el('form', 'as-form');
const input = el('textarea', 'as-input');
input.rows = 2;
input.maxLength = 800;
input.placeholder = t.placeholder;
input.setAttribute('aria-label', t.placeholder);
const send = el('button', 'as-send', t.send);
send.type = 'submit';
form.appendChild(input);
form.appendChild(send);
const note = el('p', 'as-note', t.note);
panel.appendChild(head);
panel.appendChild(log);
panel.appendChild(form);
panel.appendChild(note);
document.body.appendChild(panel);
document.body.appendChild(button);

const bubble = (role: 'user' | 'assistant' | 'error', text: string) => {
  const b = el('div', `as-msg as-${role}`);
  b.appendChild(role === 'assistant' ? linkified(text) : el('p', 'as-text', text));
  if (role === 'error') {
    const a = el('a', 'as-wa', t.whatsapp);
    a.href = WA;
    a.target = '_blank';
    a.rel = 'noopener';
    b.appendChild(a);
  }
  log.appendChild(b);
  log.scrollTop = log.scrollHeight;
  return b;
};
bubble('assistant', t.hello);

const toggle = (open: boolean) => {
  panel.hidden = !open;
  button.setAttribute('aria-expanded', String(open));
  if (open) input.focus();
};
button.addEventListener('click', () => toggle(!!panel.hidden));
close.addEventListener('click', () => toggle(false));
addEventListener('keydown', (e) => e.key === 'Escape' && !panel.hidden && toggle(false));
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    form.requestSubmit();
  }
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text || send.disabled) return;
  input.value = '';
  bubble('user', text);
  history.push({ role: 'user', content: text });
  send.disabled = true;
  const wait = bubble('assistant', '…');
  wait.classList.add('as-wait');
  let out: { text?: string; error?: AssistError } = {};
  try {
    const res = await fetch('/api/asistent/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ locale, messages: history.slice(-8) }),
    });
    out = (await res.json()) as typeof out;
  } catch {
    out = { error: 'failed' };
  }
  wait.remove();
  send.disabled = false;
  if (out.text) {
    history.push({ role: 'assistant', content: out.text });
    bubble('assistant', out.text);
  } else {
    history.pop(); // întrebarea fără răspuns nu rămâne în conversație
    bubble('error', t.errors[out.error ?? 'failed']);
  }
});
