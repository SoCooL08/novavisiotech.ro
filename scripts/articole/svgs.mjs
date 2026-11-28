/** Lista șirurilor de tradus din graficele unui articol: node scripts/articole/svgs.mjs <folder-articol> */
import { strings } from './lib.mjs';
const id = process.argv[2];
const { list, per } = strings(id);
for (const [f, arr] of Object.entries(per))
  console.log(f + ': ' + arr.map((t) => list.indexOf(t)).join(','));
list.forEach((t, i) => console.log(i + ' | ' + t));
