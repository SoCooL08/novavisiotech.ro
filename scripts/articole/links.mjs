// Verifică linkurile interne din traduceri față de dist/client și compară cifrele cu originalul.
import fs from 'node:fs';

const root = 'src/content/blog';
const dist = 'dist/client';
let bad = 0;
const exists = (p) =>
  fs.existsSync(`${dist}${p}index.html`) || fs.existsSync(`${dist}${p.replace(/\/$/, '')}.html`);
const nums = (s) =>
  (
    s
      .replace(/^---[\s\S]*?---/, '')
      .replace(/^import .*$/gm, '')
      .replace(/\]\([^)]*\)/g, ']')
      .replace(/href="[^"]*"/g, '')
      .replace(/<Pret[^>]*\/>/g, '')
      .match(/\d+(?:[.,]\d+)*/g) ?? []
  )
    .map((n) => (/^\d{1,3}([.,]\d{3})+$/.test(n) ? n.replace(/[.,]/g, '') : n.replace(',', '.')))
    .map((n) => String(Number(n)))
    .sort();
for (const id of fs.readdirSync(root)) {
  const ro = fs.readFileSync(`${root}/${id}/index.mdx`, 'utf8');
  for (const l of ['en', 'de']) {
    const f = `${root}/${id}/index.${l}.mdx`;
    if (!fs.existsSync(f)) continue;
    const src = fs.readFileSync(f, 'utf8');
    const links = [...src.matchAll(/\]\(([^)]+)\)|href="([^"]+)"/g)].map((m) => m[1] ?? m[2]);
    for (const href of links) {
      if (/^(https?:|mailto:|tel:|#)/.test(href)) continue;
      const path = href.split('#')[0].split('?')[0];
      if (!path.startsWith(`/${l}/`)) {
        console.log(`${id}/${l}: link în altă limbă: ${href}`);
        bad++;
      } else if (!exists(path)) {
        console.log(`${id}/${l}: link spre pagină inexistentă: ${href}`);
        bad++;
      }
    }
    // același număr de linkuri interne ca în română
    const roLinks = [...ro.matchAll(/\]\((\/[^)]*)\)|href="(\/[^"]*)"/g)].length;
    const trLinks = links.filter((h) => h.startsWith('/')).length;
    if (roLinks !== trLinks) {
      console.log(`${id}/${l}: ${trLinks} linkuri interne, originalul are ${roLinks}`);
      bad++;
    }
    // cifrele din text: aceleași ca în română (fără prețurile din <Pret>)
    const a = nums(ro).join(' ');
    const b = nums(src).join(' ');
    if (a !== b) {
      const A = nums(ro);
      const B = nums(src);
      const only = (x, y) =>
        x.filter((n) => {
          const i = y.indexOf(n);
          if (i < 0) return true;
          y.splice(i, 1);
          return false;
        });
      console.log(
        `${id}/${l}: cifre diferite — doar în RO: [${only([...A], [...B]).join(',')}] doar în ${l}: [${only([...B], [...A]).join(',')}]`,
      );
      bad++;
    }
  }
}
console.log(bad ? `${bad} probleme` : 'linkuri și cifre OK');
