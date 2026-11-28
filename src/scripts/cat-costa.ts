/**
 * „Cât costă?” (butonul din secțiunea de prețuri a primei pagini): un dialog cu 3 întrebări (ce
 * construim, cât de mare, cum plătești), apoi pachetul potrivit, prețul și WhatsApp precompletat.
 * Îl aduce src/scripts/home/pricing.ts la primul click; datele (texte + cifre din pricing.ts) vin
 * din /cat-costa.json, stilul din cat-costa.css, deci prima pagină nu crește. Dacă vizitatorul și-a
 * scris firma la servicii („Vezi-ți firma”), numele intră și în mesaj.
 * Zona din numărătoarea conversațiilor (site.ts) e `cat-costa`, id-ul dialogului.
 */
import css from '../components/home/cat-costa.css?url';
import { waLink } from '../config/site';
import type { Locale } from '../i18n/config';
import { FIRMA } from '../i18n/firma';
import type { CatCostaData } from '../lib/cat-costa';
import { reducedMotion } from './motion';

type Kind = CatCostaData['kind']['options'][number];
type Size = CatCostaData['size']['site']['options'][number];

const lang = document.documentElement.lang.slice(0, 2);
const locale = (lang in FIRMA ? lang : 'ro') as Locale;

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = '') => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};
const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));

const build = (data: CatCostaData) => {
  const { t } = data;
  const digits = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, data.thousands);
  const money = (n: number) => fill(data.money, { x: digits(n) });

  const dialog = el('dialog', 'cc');
  dialog.id = 'cat-costa';
  dialog.setAttribute('aria-labelledby', 'cc-titlu');
  const card = el('div', 'cc-card');
  const head = el('div', 'cc-head');
  const eyebrow = el('p', 'cc-eyebrow');
  const title = el('span', 'cc-title', t.title);
  title.id = 'cc-titlu';
  const count = el('span');
  eyebrow.appendChild(title);
  eyebrow.appendChild(count);
  const close = el('button', 'cc-x', '×');
  close.type = 'button';
  close.setAttribute('aria-label', t.close);
  close.addEventListener('click', () => dialog.close());
  head.appendChild(eyebrow);
  head.appendChild(close);
  const bar = el('div', 'cc-bar');
  const progress = el('i');
  bar.appendChild(progress);
  const body = el('div', 'cc-body');
  card.appendChild(head);
  card.appendChild(bar);
  card.appendChild(body);
  dialog.appendChild(card);
  // click pe fundal (în afara cardului) închide
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  let kind: Kind | undefined;
  let size: Size | undefined;

  const show = (step: number, nodes: HTMLElement[]) => {
    count.textContent = step <= 3 ? ` · ${fill(t.step, { n: step })}` : '';
    progress.style.transform = `scaleX(${Math.min(step, 3) / 3})`;
    body.textContent = '';
    nodes.forEach((node) => body.appendChild(node));
    // cititorul de ecran anunță întrebarea nouă; tastatura pornește de la ea
    body.querySelector<HTMLElement>('h2')?.focus();
  };
  const question = (text: string) => {
    const h = el('h2', 'cc-q', text);
    h.tabIndex = -1;
    return h;
  };
  const list = (items: HTMLElement[]) => {
    const wrap = el('div', 'cc-opts');
    items.forEach((item) => wrap.appendChild(item));
    return wrap;
  };
  const choice = (label: string, text: string | undefined, pick: () => void) => {
    const b = el('button', 'cc-opt');
    b.type = 'button';
    b.appendChild(el('b', '', label));
    if (text) b.appendChild(el('span', '', text));
    b.addEventListener('click', pick);
    return b;
  };
  const back = (to: () => void) => {
    const b = el('button', 'cc-link', `← ${t.back}`);
    b.type = 'button';
    b.addEventListener('click', to);
    return b;
  };

  const stepKind = () =>
    show(1, [
      question(data.kind.title),
      list(
        data.kind.options.map((o) => {
          if (!o.href)
            return choice(o.label, o.text, () => {
              kind = o;
              stepSize();
            });
          // „Am deja site”: fără pachet de site, deci direct în calculator, la serviciile lunare
          const a = el('a', 'cc-opt');
          a.href = o.href;
          a.appendChild(el('b', '', `${o.label} →`));
          a.appendChild(el('span', '', o.text));
          return a;
        }),
      ),
    ]);

  const stepSize = () => {
    const s = data.size[kind!.id as 'site' | 'shop'];
    show(2, [
      question(s.title),
      list(
        s.options.map((o) =>
          choice(o.label, undefined, () => {
            size = o;
            stepPay();
          }),
        ),
      ),
      back(stepKind),
    ]);
  };

  const stepPay = () =>
    show(3, [
      question(data.pay.title),
      list([
        choice(data.pay.full.label, data.pay.full.text, () => result(false)),
        choice(data.pay.split.label, data.pay.split.text, () => result(true)),
      ]),
      back(stepSize),
    ]);

  const result = (split: boolean) => {
    const p = size!;
    const line = !split
      ? t.result.full
      : p.deposit && p.rest
        ? fill(t.result.split, { deposit: money(p.deposit), n: p.rest.n, x: money(p.rest.x) })
        : fill(data.onRequest, { plan: p.plan });
    let message = fill(t.message, {
      kind: kind!.label,
      plan: p.plan,
      price: !split
        ? p.price
        : `${p.price} (${
            p.deposit && p.rest
              ? fill(t.messageSplit, { deposit: money(p.deposit), n: p.rest.n, x: money(p.rest.x) })
              : t.messageSplitAsk
          })`,
    });
    try {
      const firm = sessionStorage.getItem('nvt_firma');
      if (firm) message += ` ${FIRMA[locale].wa} ${firm}.`;
    } catch {}

    const plan = question(p.plan);
    plan.className = 'cc-plan';
    const price = el('p', 'cc-price', p.price);
    const nodes: HTMLElement[] = [el('p', 'cc-eyebrow', t.result.eyebrow), plan, price];
    nodes.push(el('p', 'cc-line', line));
    if (p.care)
      nodes.push(
        el('p', 'cc-line', p.care > 1 ? fill(t.result.careN, { n: p.care }) : t.result.care1),
      );
    const actions = el('div', 'cc-actions');
    const wa = el('a', 'cc-btn cc-main', t.result.whatsapp);
    wa.href = waLink(message);
    actions.appendChild(wa);
    if (p.calc) {
      const calc = el('a', 'cc-btn', t.result.calc);
      calc.href = p.calc;
      actions.appendChild(calc);
    }
    const again = el('button', 'cc-link', t.result.again);
    again.type = 'button';
    again.addEventListener('click', stepKind);
    actions.appendChild(again);
    nodes.push(actions, el('p', 'cc-note', t.result.note));
    show(4, nodes);

    // prețul urcă de la 0 la sumă (doar cifrele; „de la”, € rămân pe loc)
    const target = Number(p.price.replace(/\D/g, ''));
    if (reducedMotion() || !target) return;
    const start = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / 700);
      const value = Math.round(target * (1 - (1 - k) ** 3));
      price.textContent = p.price.replace(/\d[\d.,]*\d|\d/, digits(value));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  stepKind();
  document.body.appendChild(dialog);
  return dialog;
};

const loadCss = () =>
  new Promise<void>((resolve) => {
    const link = el('link');
    link.rel = 'stylesheet';
    link.href = css;
    link.onload = link.onerror = () => resolve();
    document.head.appendChild(link);
  });

let ready: Promise<HTMLDialogElement> | undefined;

/** Deschide dialogul; prima dată aduce datele și stilul. Respinge dacă datele nu vin. */
export const openCatCosta = async () => {
  ready ??= Promise.all([
    fetch(locale === 'ro' ? '/cat-costa.json' : `/${locale}/cat-costa.json`).then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json() as Promise<CatCostaData>;
    }),
    loadCss(),
  ]).then(([data]) => build(data));
  ready.catch(() => (ready = undefined));
  const dialog = await ready;
  dialog.showModal();
  dialog.querySelector<HTMLElement>('h2')?.focus();
};
