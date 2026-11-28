// Ajutor pentru traducerea articolelor: vezi docs/PREDARE-traduceri.md → „Cum traduci un articol”.
import fs from 'node:fs';
import path from 'node:path';
export const root = 'src/content/blog';
export const figs = (id) =>
  fs
    .readdirSync(path.join(root, id))
    .filter((f) => /^fig-\d+\.svg$/.test(f))
    .sort();
// ordinea: textele din document, apoi aria-label; fiecare șir o singură dată pe articol
export function strings(id) {
  const seen = new Map(); // text -> index
  const per = {};
  for (const f of figs(id)) {
    const s = fs.readFileSync(path.join(root, id, f), 'utf8');
    const out = [];
    const re = />([^<>]+)</g;
    let m;
    while ((m = re.exec(s))) {
      const t = m[1].trim();
      if (t && /\p{L}/u.test(t)) out.push(t);
    }
    const re2 = /aria-label="([^"]*)"/g;
    while ((m = re2.exec(s))) out.push(m[1]);
    per[f] = out;
    for (const t of out) if (!seen.has(t)) seen.set(t, seen.size);
  }
  return { list: [...seen.keys()], per };
}
