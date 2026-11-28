/**
 * Calculatorul de buget pentru reclame (/calculator-buget-reclame/), în browser: buget → clicuri →
 * cereri → cost pe cerere → clienți → venit. La schimbarea platformei, costul pe clic și rata de
 * cereri revin la presupunerile de pornire ale platformei (textele din i18n/reclame.ts le spun).
 */
import type { ReclameClient } from '../i18n/reclame';

const DEFAULTS = { google: { cpc: 0.6, conv: 5 }, meta: { cpc: 0.3, conv: 2 } };

const root = document.querySelector<HTMLElement>('[data-rc]');
const tEl = document.querySelector<HTMLTemplateElement>('template[data-rc-t]');
if (root && tEl) init(root, JSON.parse(tEl.innerHTML) as ReclameClient);

function init(root: HTMLElement, t: ReclameClient) {
  const intl = t.locale === 'en' ? 'en-GB' : t.locale === 'de' ? 'de-DE' : 'ro-RO';
  const eur = (n: number, d = 0) =>
    new Intl.NumberFormat(intl, {
      style: 'currency',
      currency: 'EUR',
      currencyDisplay: 'narrowSymbol',
      maximumFractionDigits: d,
      minimumFractionDigits: d,
    }).format(n);
  const num = (n: number) => new Intl.NumberFormat(intl, { maximumFractionDigits: 0 }).format(n);
  const $ = (name: string) => root.querySelector<HTMLInputElement>(`[name="${name}"]`)!;
  const out = (key: string) => root.querySelector<HTMLElement>(`[data-rc-out="${key}"]`)!;
  const budget = $('buget');
  const budgetRange = $('buget-r');
  const cpc = $('cpc');
  const conv = $('conv');
  const close = $('close');
  const value = $('valoare');
  const warn = root.querySelector<HTMLElement>('[data-rc-warn]')!;
  const feeNote = root.querySelector<HTMLElement>('[data-rc-fee-note]')!;
  const revenueRow = root.querySelector<HTMLElement>('[data-rc-revenue]')!;

  const platform = () =>
    (root.querySelector<HTMLInputElement>('[name="platforma"]:checked')?.value ?? 'google') as
      'google' | 'meta';
  const read = (el: HTMLInputElement) => Math.max(0, Number(el.value.replace(',', '.')) || 0);

  const update = () => {
    const p = platform();
    const b = read(budget);
    const clicks = read(cpc) ? b / read(cpc) : 0;
    const leads = (clicks * read(conv)) / 100;
    const clients = (leads * read(close)) / 10;
    const fee = Math.max(t.fee[p], b * t.fee.share);
    out('clicks').textContent = `~${num(clicks)}`;
    out('leads').textContent = `~${num(leads)}`;
    out('cpl').textContent = leads >= 1 ? `~${eur(b / leads)}` : '—';
    out('clients').textContent = `~${num(clients)}`;
    out('fee').textContent = eur(fee);
    out('total').textContent = eur(b + fee);
    feeNote.textContent = t.feeNote.replace('{x}', eur(t.fee[p]));
    const v = read(value);
    revenueRow.hidden = !v;
    out('revenue').textContent = `~${eur(clients * v)}`;
    warn.textContent = b < 800 ? t.warnLow : '';
  };

  for (const r of root.querySelectorAll<HTMLInputElement>('[name="platforma"]')) {
    r.addEventListener('change', () => {
      const d = DEFAULTS[platform()];
      cpc.value = String(d.cpc);
      conv.value = String(d.conv);
      update();
    });
  }
  budgetRange.addEventListener('input', () => {
    budget.value = budgetRange.value;
    update();
  });
  budget.addEventListener('input', () => {
    budgetRange.value = budget.value;
    update();
  });
  for (const el of [cpc, conv, close, value]) el.addEventListener('input', update);
  update();
}
