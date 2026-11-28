# novavisiotech.ro

The source of [novavisiotech.ro](https://novavisiotech.ro/), the site of Nova Visio Tech, a small web studio in Sibiu, Romania. Built and maintained by [Serban Hila](https://novavisiotech.ro/en/serban-hila/).

It is a real production site, not a template: about 300 pages in three languages, a handful of small tools that run on the edge, and a CI that blocks any pull request that makes the site slower.

> This repository is a public snapshot of a private one (where the history, pull requests and internal notes live). Code comments and commit messages are in Romanian, the working language of the project.

## Stack

- **Astro 7** (static pages + server routes), **Tailwind CSS 4**, TypeScript
- **Cloudflare Workers**: static assets, 14 API routes, 2 Durable Objects, cron triggers, Analytics Engine, rate limiting
- **GSAP** for the scroll animations, **Shiki** for code blocks, **sharp** for images
- **Anthropic API** (Claude) for the site assistant
- **Resend** for email, **Cloudflare Turnstile** against bots
- **GitHub Actions + Lighthouse CI** on every pull request; deploys through Cloudflare Workers Builds on merge

## What is in here

**Pages**

- About 300 HTML pages in Romanian, English and German, built from typed content (`src/i18n/*.ts`). Translation files are checked for parity at build time (`assertParity`): a key missing in one language fails the build.
- 32 articles (MDX) with their own SVG charts, a client portfolio with case studies, and pages for the two mobile apps the studio is building.
- 205 Open Graph images drawn at build time (`integrations/og-images.mjs`), cached between CI runs.

**Server routes** (`src/pages/api/`, all on Workers)

| Route                         | What it does                                                                                                             |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `contact`, `abonare`, `lista` | Contact form, newsletter, app waitlist. Turnstile + per-IP rate limits, signed confirmation links (HMAC, Web Crypto).    |
| `audit`                       | Instant SEO audit of any site: fetches the home page (max 3 MB, 10 s) and reads it with `HTMLRewriter`.                  |
| `viteza`                      | Speed test through the PageSpeed Insights API.                                                                           |
| `domeniu`                     | Suggests and checks available `.ro` domains for a business name.                                                         |
| `asistent`                    | Chat assistant that answers only from the site's own content (Claude).                                                   |
| `programare`                  | Booking a 20-minute call; the slots live in a Durable Object (`src/lib/calendar.ts`).                                    |
| `status`                      | Uptime and SSL status pages for maintenance clients, fed by a Durable Object and a 5-minute cron (`src/lib/monitor.ts`). |
| `portal`                      | Passwordless client portal: magic link by email, HttpOnly session cookie.                                                |
| `vitale`, `csp`, `click`      | Real-user Web Vitals, CSP violation reports and contact clicks, written to Analytics Engine.                             |

**Build-time checks** (`integrations/html-slim.mjs`)

- The home page HTML has a hard budget of 44,000 bytes gzipped. Above it, Lighthouse's simulated TCP needs a third round trip and LCP goes past 2 s, so the build stops and says why.
- Each page keeps only the CSP hashes of the inline scripts and styles it actually uses (Astro puts all of them on every page).
- Component classes that collide with Tailwind utility names fail the build.

## Quality gates

Every pull request runs Prettier, `astro check`, the build, and Lighthouse on six representative pages (mobile, median of 3 runs). It fails below:

| Performance | Accessibility | Best practices | SEO | LCP   | CLS  | TBT    |
| ----------- | ------------- | -------------- | --- | ----- | ---- | ------ |
| 95          | 100           | 95             | 100 | 2.0 s | 0.05 | 150 ms |

See [`lighthouserc.cjs`](lighthouserc.cjs) and [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

## Running it

```bash
pnpm install
cp .dev.vars.example .dev.vars   # Turnstile test keys are already in it
pnpm dev                          # http://localhost:4321
pnpm verify                       # format check + types + build
```

Node 22+, pnpm 9. The forms, the assistant and the speed test need their API keys in `.dev.vars`; the pages work without them.

## Layout

```
src/
  pages/          routes (RO at the root, EN under /en/, DE under /de/), api/ = server routes
  components/     Astro components (home, page, blog, layout, blocks)
  i18n/           all copy, per language, parity-checked
  lib/            server logic: calendar, monitor, audit, rate limits, signing
  scripts/        client-side scripts (animations, forms, vitals)
  content/blog/   articles (MDX)
integrations/     build steps: OG images, HTML slimming + budgets
public/_headers   security headers (CSP, HSTS, Permissions-Policy)
```

Working rules for people and coding agents are in [`AGENTS.md`](AGENTS.md) (in Romanian).

## License

All rights reserved. The code is public so it can be read and reviewed. The texts, images, logo and client case studies belong to Nova Visio Tech and their owners and may not be reused.
