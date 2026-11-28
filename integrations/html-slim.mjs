// @ts-check
/**
 * După build: scoate indentarea din HTML-ul paginilor, verifică bugetul primei pagini și clasele
 * din componente care poartă numele unei utilități Tailwind (vezi `twCollisions`).
 *
 * `compressHTML` e oprit intenționat (vezi AGENTS.md), dar indentarea pusă de Prettier ocupă ~12%
 * din HTML. Aici se șterg doar spațiile de la început și sfârșit de rând; rândul nou rămâne, deci
 * spațiul dintre două elemente inline se vede la fel. <script>, <style>, <pre> și <textarea> rămân
 * neatinse: scripturile și stilurile au hash-uri în CSP, iar în celelalte spațiul contează.
 *
 * CSP-ul: Astro pune în <meta> hash-urile TUTUROR stilurilor și scripturilor din site (38 în oct
 * 2026), pe fiecare pagină, deși o pagină are 3–6. Un hash are ~54 de octeți care nu se comprimă,
 * deci ~1,2 KB gzip în plus pe fiecare pagină, tot mai mult cu fiecare componentă nouă. Aici fiecare
 * pagină păstrează doar hash-urile stilurilor și scripturilor ei. Dacă un stil sau script inline nu
 * are hash în CSP-ul lui Astro, browserul l-ar bloca: build-ul se oprește.
 *
 * Bugetul: Lighthouse simulează conexiunea TCP; HTML-ul care încape în ~43.800 de octeți comprimați
 * ajunge în două drumuri dus-întors, peste el e nevoie de al treilea (+150 ms la FCP și LCP, adică
 * peste pragul de 2 s din CI). Peste buget, build-ul se oprește cu explicația, nu Lighthouse cu un
 * LCP fără motiv vizibil.
 */
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

/** Octeți gzip (nivel 6) pentru `/index.html`. ~44.000 aici ≈ 43.300 în serverul din Lighthouse CI. */
const HOME_BUDGET = 44_000;

const KEEP = /(<(script|style|pre|textarea)\b[\s\S]*?<\/\2>)/i;

/** Indentarea scoasă din tot ce nu e <script>/<style>/<pre>/<textarea>. */
export const slim = (/** @type {string} */ html) =>
  html
    .split(KEEP)
    .map((part, i) => {
      // split cu grupuri: [text, potrivire întreagă, numele etichetei, text, …]
      if (i % 3 === 1) return part;
      if (i % 3 === 2) return '';
      return part
        .replace(/\n[ \t]+/g, '\n')
        .replace(/[ \t]+\n/g, '\n')
        .replace(/\n{2,}/g, '\n');
    })
    .join('');

const CSP_META = /<meta http-equiv="content-security-policy" content="([^"]*)"/i;
const INLINE = /<(script|style)\b([^>]*)>([\s\S]*?)<\/\1>/gi;
const sha = (/** @type {string} */ text) =>
  `'sha256-${createHash('sha256').update(text).digest('base64')}'`;

/**
 * CSP-ul paginii, doar cu hash-urile stilurilor și scripturilor inline din ea.
 * @param {string} html
 * @param {string} name pentru mesajul de eroare
 */
export const trimCsp = (html, name) => {
  const meta = html.match(CSP_META);
  if (!meta) return html;
  const policy = meta[1];
  const used = new Set();
  for (const [, tag, attrs, body] of html.matchAll(INLINE)) {
    if (tag.toLowerCase() === 'script') {
      // scripturile cu src vin de pe 'self'; JSON-LD și JSON nu se execută, deci nu cer hash
      if (/\bsrc=/i.test(attrs) || /type="application\/(ld\+)?json"/i.test(attrs)) continue;
    }
    const hash = sha(body);
    if (!policy.includes(hash))
      throw new Error(`${name}: un <${tag}> inline nu are hash în CSP, browserul l-ar bloca.`);
    used.add(hash);
  }
  const trimmed = policy
    .replace(/'sha256-[A-Za-z0-9+/=]+'/g, (h) => (used.has(h) ? h : ''))
    .replace(/ {2,}/g, ' ')
    .replace(/ ;/g, ';');
  return html.replace(meta[0], meta[0].replace(policy, trimmed));
};

/**
 * O clasă din <style>-ul unei componente (`.x[data-astro-cid-…]`) cu numele unei utilități Tailwind
 * primește și regula utilității, pentru că Tailwind vede `class="x"` în sursă și o generează: cercul
 * butonului „sus” se numea `ring` și primea conturul de 1 px al lui `ring` (un pătrat alb). Excepții:
 * utilitățile pe care stilurile le folosesc intenționat ca agățătoare.
 */
const HOOKS = new Set(['text-mint']);
const SCOPED = /\.([a-zA-Z][\w-]*)\[data-astro-cid-\w+\]/g;
const UTILITY = /[{};]\s*\.([a-zA-Z][\w-]*)\s*\{/g;

/** Conținutul blocului `@layer utilities {…}`. */
const utilitiesLayer = (/** @type {string} */ css) => {
  const start = css.search(/@layer utilities\s*\{/);
  if (start < 0) return '';
  const open = css.indexOf('{', start);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}' && --depth === 0) return css.slice(open, i);
  }
  return css.slice(open);
};

/** Numele de clase din componente care sunt și utilități Tailwind. @param {string[]} sheets */
export const twCollisions = (sheets) => {
  const scoped = new Set();
  const utilities = new Set();
  for (const css of sheets) {
    for (const [, name] of css.matchAll(SCOPED)) scoped.add(name);
    for (const [, name] of utilitiesLayer(css).matchAll(UTILITY)) utilities.add(name);
  }
  return [...scoped].filter((name) => utilities.has(name) && !HOOKS.has(name)).sort();
};

/** @param {string} dir @param {string} ext @returns {Promise<string[]>} */
async function filesWith(dir, ext) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await filesWith(full, ext)));
    else if (entry.name.endsWith(ext)) out.push(full);
  }
  return out;
}

/** @returns {import('astro').AstroIntegration} */
export default function htmlSlim() {
  return {
    name: 'nvt-html-slim',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = await filesWith(root, '.html');
        const sheets = new Set(
          await Promise.all((await filesWith(root, '.css')).map((f) => readFile(f, 'utf8'))),
        );
        let before = 0;
        let after = 0;
        for (const file of files) {
          const html = await readFile(file, 'utf8');
          const out = trimCsp(slim(html), path.relative(root, file));
          before += html.length;
          after += out.length;
          if (out !== html) await writeFile(file, out);
          for (const [, tag, , body] of html.matchAll(INLINE)) {
            if (tag.toLowerCase() === 'style') sheets.add(body);
          }
        }
        logger.info(
          `${files.length} pagini: ${Math.round(before / 1024)} → ${Math.round(after / 1024)} KB fără indentare și hash-uri CSP străine`,
        );

        const clash = twCollisions([...sheets]);
        if (clash.length) {
          throw new Error(
            `Clase din componente cu nume de utilitate Tailwind (primesc și stilul ei): ${clash.join(', ')}. ` +
              'Redenumește-le în componentă (vezi `twCollisions` din integrations/html-slim.mjs).',
          );
        }

        // prima pagină stă fie în dist/, fie în dist/client/ (adaptorul Cloudflare)
        const home = files
          .filter((f) => path.basename(f) === 'index.html')
          .sort((a, b) => a.length - b.length)[0];
        if (!home) return;
        const size = gzipSync(await readFile(home)).length;
        const msg = `Prima pagină: ${size} octeți gzip (buget ${HOME_BUDGET})`;
        if (size > HOME_BUDGET) {
          throw new Error(
            `${msg}. Peste buget, Lighthouse adaugă un drum dus-întors (+150 ms LCP). ` +
              'Scoate din HTML-ul sau CSS-ul primei pagini (vezi AGENTS.md → „Bugetul primei pagini”).',
          );
        }
        logger.info(msg);
      },
    },
  };
}
