// Verifică frontmatter-ul traducerilor (limite din content.config.ts) și că highlight apare în titlu.
import fs from 'node:fs';

const root = 'src/content/blog';
let bad = 0;
for (const id of fs.readdirSync(root)) {
  for (const l of ['en', 'de']) {
    const f = `${root}/${id}/index.${l}.mdx`;
    if (!fs.existsSync(f)) continue;
    const src = fs.readFileSync(f, 'utf8');
    const fm = src.split('---')[1];
    const get = (k) => {
      const m = fm.match(new RegExp('^' + k + ": '((?:[^']|'')*)'$", 'm'));
      return m ? m[1].replace(/''/g, "'") : undefined;
    };
    const title = get('title');
    const hl = get('highlight');
    const seo = get('seoTitle');
    const desc = get('description');
    const errs = [];
    if (!title) errs.push('title lipsă');
    if (hl && title && title.split(hl).length !== 2)
      errs.push(`highlight „${hl}” nu apare exact o dată în titlu`);
    if (seo && seo.length > 60) errs.push(`seoTitle ${seo.length} > 60`);
    if (desc && (desc.length < 100 || desc.length > 160))
      errs.push(`description ${desc.length} (100–160)`);
    for (const k of ['excerpt', 'lede', 'kicker', 'coverAlt']) if (!get(k)) errs.push(k + ' lipsă');
    if (errs.length) {
      bad++;
      console.log(`${id}/${l}: ${errs.join('; ')}`);
    }
  }
}
console.log(bad ? `${bad} probleme` : 'frontmatter OK');
