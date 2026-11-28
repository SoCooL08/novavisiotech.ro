// @ts-check
/**
 * După build: imaginea de distribuire (Facebook, WhatsApp, LinkedIn, X) a fiecărei pagini fără
 * imagine proprie, 1200 × 630, în stilul site-ului.
 *
 * Base.astro dă paginilor fără `image` adresa `/og/<pagina>.jpg`; aici se citește HTML-ul gata
 * construit (titlul din og:title, secțiunea din BreadcrumbList, limba din <html lang>) și se
 * desenează imaginea: satori (text → SVG, cu fonturile site-ului: Manrope, JetBrains Mono, inclusiv
 * ș și ț), resvg (SVG → PNG), sharp (JPEG). La studiile de caz apare captura site-ului clientului,
 * cu lumina în culoarea lui (data-accent). Articolele își păstrează coperta.
 *
 * Fonturile vin din @fontsource (WOFF: satori nu citește WOFF2), fără descărcări la build.
 *
 * Un desen durează ~1 s; imaginile stau în cache (node_modules/.cache/nvt-og/), cu cheia făcută din
 * textele paginii și din codul fișierului ăstuia, deci se redesenează doar ce s-a schimbat.
 */
import { createHash } from 'node:crypto';
import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import sharp from 'sharp';

const W = 1200;
const H = 630;
const SITE = 'https://novavisiotech.ro';
const C = {
  bg: '#04060a',
  surface: '#0e131d',
  blue: '#2e7bff',
  mint: '#2ee6c6',
  text: '#eaf1f8',
  text2: '#97a4b6',
  line: 'rgba(126, 156, 200, 0.16)',
};
/** Eticheta de sus, când pagina n-are o secțiune părinte în breadcrumb (prima pagină, /preturi/…). */
const TAGLINE = {
  ro: 'Agenție web · Sibiu',
  en: 'Web agency · Sibiu, Romania',
  de: 'Webagentur · Hermannstadt',
};

/** Un nod satori: { type, props: { style, children } }. */
const el = (
  /** @type {string} */ type,
  /** @type {Record<string, unknown>} */ style,
  /** @type {unknown[]} */ ...children
) => ({
  type,
  props: { style, children: children.length > 1 ? children : children[0] },
});

/** Textul dintr-un atribut HTML, cu entitățile de bază decodate. */
const decode = (/** @type {string} */ s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

/** Ce se scrie pe imagine, citit din HTML-ul paginii. */
export function readPage(/** @type {string} */ html) {
  const meta = (/** @type {string} */ prop) =>
    html.match(new RegExp(`<meta property="${prop}" content="([^"]*)"`))?.[1];
  const image = meta('og:image') ?? '';
  const title = decode(meta('og:title') ?? '').replace(/\s*\|\s*Nova Visio Tech$/, '');
  const lang = /** @type {'ro' | 'en' | 'de'} */ (
    html.match(/<html lang="([a-z]{2})/)?.[1] ?? 'ro'
  );
  let section;
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      if (data['@type'] === 'BreadcrumbList' && data.itemListElement.length >= 3)
        section = data.itemListElement.at(-2).name;
    } catch {
      /* alt JSON-LD */
    }
  }
  const accent = html.match(/data-hero-visual data-accent="(#[0-9a-fA-F]{3,8})"/)?.[1];
  // pagina fondatorului: o carte de vizită în loc de imaginea agenției (FounderPage.astro)
  const raw = html.match(/<meta name="nvt-og-person" content="([^"]*)"/)?.[1];
  /** @type {Person | undefined} */
  let person;
  try {
    person = raw ? JSON.parse(decode(raw)) : undefined;
  } catch {
    person = undefined;
  }
  return { image, title, lang, kicker: section ?? TAGLINE[lang] ?? TAGLINE.ro, accent, person };
}

/**
 * @typedef {{ name: string, role: string, open: string, chips: string[],
 *   facts: { value: string, label: string }[], url: string }} Person
 */

/** Cartea de vizită a fondatorului: numele, rolul, stack-ul, cifrele și adresa paginii. */
export function personCard(/** @type {Person} */ p, /** @type {string} */ mark) {
  const mono = { fontFamily: 'Mono, Mono Ext' };
  return el(
    'div',
    {
      width: W,
      height: H,
      display: 'flex',
      position: 'relative',
      overflow: 'hidden',
      background: C.bg,
      backgroundImage: `linear-gradient(${C.line} 1px, transparent 1px), linear-gradient(90deg, ${C.line} 1px, transparent 1px)`,
      backgroundSize: '64px 64px',
      fontFamily: 'Manrope, Manrope Ext',
      color: C.text,
    },
    el('div', {
      position: 'absolute',
      right: -300,
      top: -340,
      width: 900,
      height: 900,
      borderRadius: 900,
      backgroundImage: `radial-gradient(circle, ${C.blue}55 0%, transparent 62%)`,
    }),
    el('div', {
      position: 'absolute',
      left: -320,
      bottom: -420,
      width: 820,
      height: 820,
      borderRadius: 820,
      backgroundImage: `radial-gradient(circle, ${C.mint}33 0%, transparent 60%)`,
    }),
    el(
      'div',
      {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '60px 72px',
      },
      // sus: „disponibil”, ca o etichetă cu punct verde
      el(
        'div',
        { display: 'flex' },
        el(
          'div',
          {
            ...mono,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '10px 22px',
            borderRadius: 999,
            border: `1px solid ${C.mint}88`,
            background: `${C.mint}14`,
            fontSize: 22,
            letterSpacing: 2,
            textTransform: 'uppercase',
            color: C.mint,
          },
          el('div', { width: 12, height: 12, borderRadius: 12, background: C.mint }),
          p.open,
        ),
      ),
      // mijloc: numele și rolul în stânga, cifrele în dreapta
      el(
        'div',
        { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' },
        el(
          'div',
          { display: 'flex', flexDirection: 'column', width: 700 },
          el('div', { fontSize: 112, fontWeight: 800, lineHeight: 1, letterSpacing: -4 }, p.name),
          el(
            'div',
            {
              ...mono,
              marginTop: 20,
              fontSize: 34,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: C.mint,
            },
            p.role,
          ),
          el(
            'div',
            { display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 30 },
            ...p.chips.map((c) =>
              el(
                'div',
                {
                  ...mono,
                  padding: '8px 16px',
                  borderRadius: 999,
                  border: `1px solid ${C.line}`,
                  background: `${C.surface}cc`,
                  fontSize: 20,
                  color: C.text,
                },
                c,
              ),
            ),
          ),
        ),
        el(
          'div',
          {
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            width: 290,
            paddingLeft: 32,
            borderLeft: `2px solid ${C.line}`,
          },
          ...p.facts.slice(0, 3).map((f) =>
            el(
              'div',
              { display: 'flex', flexDirection: 'column' },
              el(
                'div',
                {
                  fontSize: 52,
                  fontWeight: 800,
                  lineHeight: 1,
                  letterSpacing: -1.5,
                  color: C.text,
                },
                f.value,
              ),
              el(
                'div',
                { marginTop: 4, fontSize: 19, fontWeight: 700, lineHeight: 1.25, color: C.text2 },
                f.label,
              ),
            ),
          ),
        ),
      ),
      // jos: adresa paginii și marca
      el(
        'div',
        { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
        el(
          'div',
          { ...mono, display: 'flex', alignItems: 'center', gap: 14, fontSize: 24, color: C.text2 },
          el('div', { width: 40, height: 3, borderRadius: 3, background: C.mint }),
          p.url,
        ),
        el(
          'div',
          { display: 'flex', alignItems: 'center', gap: 12, color: C.text2 },
          { type: 'img', props: { src: mark, width: 40, height: 33 } },
          el('div', { fontSize: 22, fontWeight: 700 }, 'Nova Visio Tech'),
        ),
      ),
    ),
  );
}

/**
 * Fonturile: latin + latin-ext (ș, ț, ă, â, ä, ö, ü). Subsetul latin-ext are alt nume („… Ext”) și
 * stă al doilea în font-family: satori nu caută o literă lipsă într-un alt font cu același nume.
 */
export async function loadFonts(/** @type {string} */ root) {
  const file = (/** @type {string} */ pkg, /** @type {string} */ name) =>
    readFile(path.join(root, 'node_modules', '@fontsource', pkg, 'files', name));
  const fonts = [];
  for (const sub of ['latin', 'latin-ext']) {
    const ext = sub === 'latin-ext' ? ' Ext' : '';
    for (const weight of /** @type {const} */ ([700, 800]))
      fonts.push({
        name: `Manrope${ext}`,
        weight,
        style: /** @type {const} */ ('normal'),
        data: await file('manrope', `manrope-${sub}-${weight}-normal.woff`),
      });
    fonts.push({
      name: `Mono${ext}`,
      weight: /** @type {const} */ (500),
      style: /** @type {const} */ ('normal'),
      data: await file('jetbrains-mono', `jetbrains-mono-${sub}-500-normal.woff`),
    });
  }
  return fonts;
}

/** Desenul unei imagini; `shot` = captura clientului (data URI), doar la studiile de caz. */
export function card(
  /** @type {{ title: string, kicker: string, accent?: string }} */ page,
  /** @type {string} */ mark,
  /** @type {string | undefined} */ shot,
) {
  const glow = page.accent ?? C.blue;
  const long = page.title.length > 44;
  const titleSize = page.title.length <= 26 ? 84 : long ? 60 : 72;
  const textWidth = shot ? 540 : 650;

  const right = shot
    ? el(
        'div',
        {
          position: 'absolute',
          right: -40,
          top: 118,
          width: 600,
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 18,
          border: `1px solid ${C.line}`,
          background: C.surface,
          overflow: 'hidden',
        },
        el(
          'div',
          { display: 'flex', alignItems: 'center', gap: 8, height: 34, padding: '0 16px' },
          ...['#ff5f57', '#febc2e', '#28c840'].map((c) =>
            el('div', { width: 10, height: 10, borderRadius: 10, background: c, opacity: 0.8 }),
          ),
        ),
        {
          type: 'img',
          props: { src: shot, width: 600, height: 375, style: { objectFit: 'cover' } },
        },
      )
    : {
        type: 'img',
        props: {
          src: mark,
          width: 420,
          height: 345,
          style: { position: 'absolute', right: 30, top: 142 },
        },
      };

  return el(
    'div',
    {
      width: W,
      height: H,
      display: 'flex',
      position: 'relative',
      overflow: 'hidden',
      background: C.bg,
      backgroundImage: `linear-gradient(${C.line} 1px, transparent 1px), linear-gradient(90deg, ${C.line} 1px, transparent 1px)`,
      backgroundSize: '64px 64px',
      fontFamily: 'Manrope, Manrope Ext',
      color: C.text,
    },
    // luminile: albastru (sau culoarea clientului) în dreapta sus, mentă în stânga jos
    el('div', {
      position: 'absolute',
      right: -260,
      top: -300,
      width: 900,
      height: 900,
      borderRadius: 900,
      backgroundImage: `radial-gradient(circle, ${glow}55 0%, transparent 62%)`,
    }),
    el('div', {
      position: 'absolute',
      left: -320,
      bottom: -420,
      width: 820,
      height: 820,
      borderRadius: 820,
      backgroundImage: `radial-gradient(circle, ${C.mint}2e 0%, transparent 60%)`,
    }),
    right,
    el(
      'div',
      {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 72px',
      },
      el(
        'div',
        { display: 'flex', alignItems: 'center', gap: 16 },
        { type: 'img', props: { src: mark, width: 52, height: 43 } },
        el('div', { fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }, 'Nova Visio Tech'),
      ),
      el(
        'div',
        { display: 'flex', flexDirection: 'column', width: textWidth },
        el(
          'div',
          {
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            fontFamily: 'Mono, Mono Ext',
            fontSize: 22,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: C.mint,
          },
          el('div', { width: 12, height: 12, borderRadius: 12, background: C.mint }),
          page.kicker,
        ),
        el(
          'div',
          {
            marginTop: 22,
            fontSize: titleSize,
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: titleSize * -0.035,
            lineClamp: 3,
            display: 'block',
          },
          page.title,
        ),
      ),
      el(
        'div',
        {
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          fontFamily: 'Mono, Mono Ext',
          fontSize: 22,
          color: C.text2,
        },
        el('div', { width: 40, height: 3, borderRadius: 3, background: C.mint }),
        'novavisiotech.ro',
      ),
    ),
  );
}

/** Desenul → JPEG (calitate bună, ~60–120 KB: WhatsApp nu arată imagini prea mari). */
export async function render(/** @type {any} */ tree, /** @type {any[]} */ fonts) {
  const svg = await satori(tree, { width: W, height: H, fonts });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: W } }).render().asPng();
  return sharp(png).jpeg({ quality: 86, mozjpeg: true }).toBuffer();
}

/** Captura studiului de caz (src/assets/portfolio/<id>-desktop.webp), tăiată de sus, ca data URI. */
export async function caseShot(/** @type {string} */ root, /** @type {string} */ id) {
  const src = path.join(root, 'src/assets/portfolio', `${id}-desktop.webp`);
  const jpg = await sharp(src)
    .resize(1200, 750, { fit: 'cover', position: 'top' })
    .jpeg({ quality: 80 })
    .toBuffer()
    .catch(() => undefined);
  return jpg && `data:image/jpeg;base64,${jpg.toString('base64')}`;
}

/**
 * Toate fișierele .html din dist/client.
 * @param {string} dir
 * @returns {Promise<string[]>}
 */
async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(full)));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

/** @returns {import('astro').AstroIntegration} */
export default function ogImages() {
  return {
    name: 'nvt-og-images',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const client = fileURLToPath(dir);
        const root = process.cwd();
        const fonts = await loadFonts(root);
        const markSvg = await readFile(path.join(root, 'src/assets/brand/nvt-mark.svg'));
        const mark = `data:image/svg+xml;base64,${markSvg.toString('base64')}`;
        const cacheDir = path.join(root, 'node_modules/.cache/nvt-og');
        await mkdir(cacheDir, { recursive: true });
        // desenul depinde de codul de aici: o schimbare de design golește cache-ul
        const version = createHash('sha1')
          .update(await readFile(fileURLToPath(import.meta.url)))
          .digest('hex');
        const done = new Set();
        let count = 0;
        let drawn = 0;
        for (const file of await htmlFiles(client)) {
          const page = readPage(await readFile(file, 'utf8'));
          if (!page.image.startsWith(`${SITE}/og/`)) continue; // imagine proprie (articol)
          const rel = page.image.slice(SITE.length + 1);
          if (done.has(rel)) continue;
          done.add(rel);
          // studiu de caz: captura site-ului clientului, tăiată de sus
          const id = rel.match(/^og\/portofoliu\/([a-z0-9-]+)\.jpg$/)?.[1];
          const out = path.join(client, rel);
          await mkdir(path.dirname(out), { recursive: true });
          const key = createHash('sha1')
            .update(
              JSON.stringify([version, page.title, page.kicker, page.accent, id, page.person]),
            )
            .digest('hex');
          const cached = path.join(cacheDir, `${key}.jpg`);
          try {
            await copyFile(cached, out);
          } catch {
            const shot = id ? await caseShot(root, id) : undefined;
            const tree = page.person ? personCard(page.person, mark) : card(page, mark, shot);
            const jpg = await render(tree, fonts);
            await writeFile(cached, jpg);
            await writeFile(out, jpg);
            drawn++;
          }
          count++;
        }
        logger.info(
          `${count} imagini de distribuire în /og/ (${drawn} desenate acum, restul din cache)`,
        );
      },
    },
  };
}
