/**
 * Grafice SVG traduse pentru un articol: din fig-N.svg face fig-N.en.svg și fig-N.de.svg.
 * Utilizare (din rădăcina repo-ului): node scripts/articole/makesvg.mjs <folder-articol> traduceri.json
 * `traduceri.json` = { "en": [...], "de": [...] }, câte un text la fiecare șir din
 * `node scripts/articole/svgs.mjs <folder-articol>` (aceeași ordine). Sumele „1.900 €” din grafice
 * devin „€1,900” în engleză.
 */
import fs from 'node:fs';
import path from 'node:path';
import { root, figs, strings } from './lib.mjs';

const id = process.argv[2];
const tr = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const { list } = strings(id);
for (const l of ['en', 'de'])
  if (tr[l].length !== list.length)
    throw new Error(`${id}: ${l} are ${tr[l].length} șiruri, trebuie ${list.length}`);

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// „1.900 €” → „€1,900” (engleza)
const eur = (s) =>
  s.replace(
    /(\d[\d.]*) ?€/g,
    (_, n) => '€' + (/^\d{1,3}(\.\d{3})+$/.test(n) ? n.replace(/\./g, ',') : n),
  );

for (const l of ['en', 'de']) {
  for (const f of figs(id)) {
    let s = fs.readFileSync(path.join(root, id, f), 'utf8');
    // înlocuiri într-un singur pas (marcatori), ca o traducere să nu fie înlocuită a doua oară
    const order = list.map((t, i) => [t, i]).sort((a, b) => b[0].length - a[0].length);
    const marks = [];
    for (const [t, i] of order) {
      const reT = new RegExp('(>\\s*)' + esc(t) + '(\\s*<)', 'g');
      s = s.replace(reT, (_, a, b) => {
        marks.push(tr[l][i]);
        return a + '\u0001' + (marks.length - 1) + '\u0002' + b;
      });
      const reA = new RegExp('aria-label="' + esc(t) + '"', 'g');
      s = s.replace(reA, () => {
        marks.push(tr[l][i]);
        return 'aria-label="\u0001' + (marks.length - 1) + '\u0002"';
      });
    }
    s = s.replace(/\u0001(\d+)\u0002/g, (_, n) => marks[Number(n)]);
    if (l === 'en')
      s = s.replace(/>(\s*)([^<>]*\d ?€[^<>]*)</g, (m, a, t) => '>' + a + eur(t) + '<');
    fs.writeFileSync(path.join(root, id, f.replace('.svg', `.${l}.svg`)), s);
  }
}
console.log(id, 'OK', figs(id).length, 'grafice');
