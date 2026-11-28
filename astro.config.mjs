// @ts-check
import { defineConfig, envField, fontProviders } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import htmlSlim from './integrations/html-slim.mjs';
import ogImages from './integrations/og-images.mjs';
import { findPaths, localesOf, ROUTES } from './src/i18n/config.ts';

const SITE_URL = 'https://novavisiotech.ro';

// Indexarea (src/config/site.ts) pornește cu PUBLIC_INDEXABLE=true. În Workers Builds variabila se
// aplică tuturor branch-urilor, așa că preview-urile (orice branch în afară de main) rămân mereu
// noindex, chiar dacă ea e setată. Vite citește variabila din process.env abia după config.
if (process.env.WORKERS_CI_BRANCH && process.env.WORKERS_CI_BRANCH !== 'main') {
  process.env.PUBLIC_INDEXABLE = 'false';
}

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,

  // Aceleași URL-uri ca pe WordPress: /preturi/, /blog/, /cat-costa-un-site-in-romania/
  trailingSlash: 'always',
  // Fără minificare: altfel spațiul dintre două elemente puse pe rânduri separate dispare.
  // Indentarea se scoate după build, fără riscul ăsta (integrations/html-slim.mjs).
  compressHTML: false,
  build: { format: 'directory', inlineStylesheets: 'always' },

  // Site static servit de Cloudflare. Worker-ul rulează doar pentru rutele cu `prerender = false` (ex. formularul).
  // Imaginile se optimizează la build, deci nu folosim Cloudflare Images sau KV la rulare.
  // Fără inspectorul workerd (porturile 9229/9230): două build-uri sau servere de dev pornite în
  // paralel, din worktree-uri diferite, se loveau de port și build-ul cădea cu EADDRINUSE.
  adapter: cloudflare({
    imageService: { build: 'compile', runtime: 'passthrough' },
    inspectorPort: false,
  }),
  session: false,

  // Formularul de contact (/api/contact). Toate sunt opționale: fără ele, formularul trimite omul
  // pe WhatsApp. Secretele se pun în Cloudflare (wrangler secret put) și local în .dev.vars;
  // cheia publică Turnstile e o variabilă de build (PUBLIC_…). Detalii în docs/STADIU.md.
  env: {
    schema: {
      PUBLIC_TURNSTILE_SITE_KEY: envField.string({
        context: 'client',
        access: 'public',
        optional: true,
      }),
      TURNSTILE_SECRET_KEY: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
      }),
      CRM_WEBHOOK_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      CRM_WEBHOOK_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_TO: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_FROM: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Testul de viteză (/api/viteza/): cheia Google PageSpeed Insights API. Fără ea Google dă des 429.
      PAGESPEED_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      // Asistentul AI (/api/asistent/, docs în src/pages/api/asistent.ts): cheia Anthropic e secret de
      // runtime; butonul de chat apare doar cu PUBLIC_ASSISTANT=true la build (variabilă în Workers Builds).
      ANTHROPIC_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      // „Construit în public” (/api/jurnal/, src/lib/jurnal.ts): token GitHub fine-grained, doar
      // citire (Contents: read) pe site + cele 2 aplicații. Fără el, secțiunea rămâne cu cifrele de la build.
      GITHUB_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
      PUBLIC_ASSISTANT: envField.boolean({ context: 'client', access: 'public', default: false }),
    },
  },

  // Română la rădăcină (aceleași URL-uri ca acum), engleza sub /en/, germana sub /de/.
  i18n: {
    locales: ['ro', 'en', 'de'],
    defaultLocale: 'ro',
    routing: { prefixDefaultLocale: false },
  },

  integrations: [
    mdx(),
    htmlSlim(),
    // imaginea de distribuire a fiecărei pagini fără imagine proprie (1200 × 630, /og/)
    ogImages(),
    // Paginile traduse primesc în sitemap și adresele lor în celelalte limbi (hreflang), din aceeași
    // hartă ca switch-ul de limbă (findPaths: ROUTES, studiile de caz, articolele traduse). Româna e
    // și varianta x-default.
    sitemap({
      // paginile de status și portalul clienților (noindex) nu au ce căuta în Google
      filter: (page) =>
        ![...Object.values(ROUTES.status), ...Object.values(ROUTES.portal)].includes(
          new URL(page).pathname,
        ),
      serialize(item) {
        const paths = findPaths(new URL(item.url).pathname);
        const langs = localesOf(paths);
        if (paths && langs.length > 1) {
          item.links = [
            ...langs.map((lang) => ({ lang, url: new URL(String(paths[lang]), SITE_URL).href })),
            { lang: 'x-default', url: new URL(paths.ro, SITE_URL).href },
          ];
        }
        return item;
      },
    }),
  ],

  // Paginile se descarcă în fundal când pui mouse-ul pe un link (pe telefon: când linkul intră în
  // ecran), deci se deschid aproape instant, iar trecerea animată dintre ele rămâne fluidă.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },

  // Articolele n-au blocuri de cod; Shiki ar pune stiluri inline incompatibile cu CSP-ul.
  markdown: { syntaxHighlight: false },

  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Manrope',
      cssVariable: '--font-manrope',
      weights: ['200 800'],
      styles: ['normal'],
      // latin-ext conține ă, ș, ț
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains',
      // doar pentru etichete mici, deci o singură grosime
      weights: [500],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['monospace'],
    },
  ],

  // CSP cu hash-uri generate automat pentru fiecare script și stil emis de Astro.
  // frame-ancestors nu merge în <meta>, de aceea stă în public/_headers.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        'upgrade-insecure-requests',
      ],
    },
  },

  vite: {
    plugins: [tailwindcss()],
    // `astro dev` are cache-ul lui Vite separat de `astro build`: build-ul pornește intern tot un
    // server Vite și rescria dependențele optimizate ale serverului de dev pornit în paralel
    // („The file does not exist … deps_ssr/astro_env_runtime.js”), iar /api/viteza/ dădea 500.
    cacheDir: process.argv.includes('dev') ? 'node_modules/.vite-dev' : 'node_modules/.vite',
  },
});
