#!/usr/bin/env node
/**
 * Regenerează src/data/activitate.json: commit-urile lui Serban pe zile, pe cele 3 repo-uri
 * (site, Mai e loc?, Azi Pot), pentru graficul de pe /serban-hila/ (ActivityChart.astro).
 * Repo-urile aplicațiilor sunt private, deci în fișier ajung doar numărătorile pe zile.
 *
 * Rulare locală (nu în CI: CI-ul nu are celelalte repo-uri):
 *   node scripts/activitate.mjs site=. mai-e-loc=../../maieloc-wt-claude azi-pot=../../azipot-wt-claude
 *
 * Numără toate branch-urile (`--all`), fără commit-urile de merge și fără boți (dependabot),
 * o singură dată per hash. Prima zi = primul commit de pe site (18 oct 2026).
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2).map((a) => a.split('='));
if (!args.length || args.some((a) => a.length !== 2)) {
  console.error('folosire: node scripts/activitate.mjs id=cale [id=cale ...]');
  process.exit(1);
}

const perRepo = args.map(([id, dir]) => {
  const out = execFileSync(
    'git',
    ['-C', dir, 'log', '--all', '--no-merges', '--format=%H %ad %an', '--date=short'],
    { encoding: 'utf8' },
  );
  const seen = new Set();
  const days = new Map();
  for (const line of out.split('\n')) {
    const [hash, day, ...name] = line.trim().split(' ');
    if (!hash || seen.has(hash) || /\[bot\]$/.test(name.join(' '))) continue;
    seen.add(hash);
    days.set(day, (days.get(day) ?? 0) + 1);
  }
  return { id, days };
});

const all = perRepo.flatMap((r) => [...r.days.keys()]).sort();
const from = all[0];
const to = all.at(-1);
const days = [];
for (let d = new Date(`${from}T00:00:00Z`); d <= new Date(`${to}T00:00:00Z`);) {
  const key = d.toISOString().slice(0, 10);
  days.push({ d: key, c: perRepo.map((r) => r.days.get(key) ?? 0) });
  d.setUTCDate(d.getUTCDate() + 1);
}

const data = { from, to, repos: perRepo.map((r) => r.id), days };
const file = fileURLToPath(new URL('../src/data/activitate.json', import.meta.url));
writeFileSync(file, `${JSON.stringify(data)}\n`);
const total = days.reduce((s, x) => s + x.c.reduce((a, b) => a + b, 0), 0);
console.log(`${file}: ${days.length} zile, ${total} commit-uri (${from} → ${to})`);
