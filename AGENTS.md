# novavisiotech.ro: reguli de lucru

Site-ul agenției Nova Visio Tech (Sibiu), rescris din WordPress/Elementor în cod. Rolul lui: portofoliu + vânzarea serviciilor (site-uri, magazine online, Google/Meta Ads, mentenanță). Textele sunt în română (la rădăcină), engleză (`/en/`) și germană (`/de/`), la persoana „tu” / „you” / „du”.

## Stack

- **Astro 7** (static, fără JS în browser decât unde e nevoie), **Tailwind CSS 4**, TypeScript strict.
- **Cloudflare Workers** (static assets). Paginile sunt prerandate; Worker-ul rulează doar pentru rute cu `export const prerender = false` (ex. viitorul `/api/contact`).
- Imaginile se optimizează la build (`imageService: compile`). Fără Cloudflare Images, fără KV, fără sesiuni.
- Fonturi auto-găzduite prin `fonts` din `astro.config.mjs` (Manrope pentru tot, JetBrains Mono 500 pentru etichete).
- Node ≥ 22.22, pnpm 9 (`packageManager` în `package.json`).

## Comenzi

| Comandă           | Ce face                                                                                                        |
| ----------------- | -------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`        | server local pe http://localhost:4321 (în fundal: `astro dev --background`, apoi `astro dev stop/status/logs`) |
| `pnpm verify`     | Prettier + `astro check` + build: ce rulează CI-ul, fără Lighthouse                                            |
| `pnpm lighthouse` | Lighthouse mobil pe `dist/client` (rulează după `pnpm build`)                                                  |
| `pnpm format`     | formatează tot                                                                                                 |

## Git și PR-uri

- `main` = producție. **Nu se face commit direct pe `main`.** Orice schimbare intră printr-un PR.
- Branch-uri: `feat/…` (secțiuni, pagini), `content/…` (texte, articole), `fix/…`, `chore/…` (config, dependențe).
- Commit-uri scurte, în stil Conventional Commits: `feat: hero cu titlu animat`, `fix: diacritice în titlu`.
- Înainte de push: `pnpm verify`. CI-ul rulează și Lighthouse cu praguri (performanță ≥ 95, accesibilitate 100, best practices ≥ 95, SEO 100, LCP < 2 s, CLS < 0,05). Dacă un prag pică, se repară, nu se coboară pragul.
- **Minutele GitHub Actions sunt limitate** (planul gratuit: 2.000 pe lună; în octombrie s-au terminat pe 24). CI-ul rulează doar pe PR-uri (nu și după merge, nu pentru documentație), cu Lighthouse pe 6 pagini. Grupează modificările mici într-un singur PR și nu împinge commit-uri doar ca să pornească CI-ul. Când minutele sunt la zero, merge-ul se face pe verificarea locală: `pnpm verify` + `pnpm lighthouse` (aceleași pagini și praguri), cu rezultatul trecut în descrierea PR-ului.
- Fiecare PR primește un link de preview de la Cloudflare. Serban îl verifică pe telefon înainte de merge.

## URL-uri (SEO)

- **Cele 37 de adrese de pe WordPress se păstrează identic**: lista e în `docs/url-uri-existente.txt`. Orice adresă schimbată primește 301 în `public/_redirects`.
- `trailingSlash: 'always'`: toate linkurile interne se termină în `/`.
- Articolele stau la rădăcină (`/cat-costa-un-site-in-romania/`), nu sub `/blog/`.

## Limbi (i18n)

- **Niciun text vizibil scris direct în componente.** Textele stau în `src/i18n/`, pentru toate cele trei limbi. Româna e sursa; tipurile (`HomeContent`, `BlockPage`, `PricingContent`…) obligă EN/DE să aibă aceleași câmpuri, iar `assertParity` (`i18n/parity.ts`) oprește build-ul dacă o traducere are altă structură sau alte cifre decât originalul.
- Limba paginii: `asLocale(Astro.currentLocale)`, din URL. Linkurile WhatsApp cu mesaj: `waLink(text)` din `src/config/site.ts`, cu mesajul în limba paginii.
- **Adresele:** `ROUTES` (`src/i18n/config.ts`) are fiecare pagină, cu adresa RO (cea de pe WordPress, nu se schimbă) și, când e tradusă, adresele EN/DE (traduse, naturale: `/en/web-design-services/`, `/de/webdesign-leistungen/`). `hreflang`, switch-ul de limbă, bannerul și sitemap-ul vin de acolo prin `findPaths()`, fără nimic în pagină. O pagină fără EN/DE există doar în română: switch-ul duce atunci la prima pagină a limbii.
- **Linkuri:** în texte, `pageHref('pricing', 'en')` (oprește build-ul dacă pagina nu e tradusă); în meniu și footer (`ui.ts`) linkurile au cheia paginii (`key`), iar cele spre pagini netraduse nu apar. Pachetele de preț: `plansOf(grupa, ['Start'], 'en')`, după numele românesc.
- **O pagină din blocuri în 3 limbi:** (1) `src/i18n/servicii/<pagina>.en.ts` și `.de.ts`, același tip `BlockPage`, aceleași blocuri și id-uri, linkuri cu `pageHref`; (2) intrarea în `BLOCK_PAGES` din `src/i18n/pagini.ts`; (3) adresele `en`/`de` în `ROUTES`. Ruta se face singură (`src/pages/{en,de}/[...slug].astro`). O pagină cu layout propriu intră în `CUSTOM_PAGES` și în `LocalizedPage.astro`. Detalii în `docs/STADIU.md` → „Cum funcționează limbile”.
- **Pagini cu layout propriu** (prețuri, legal, calculator, test de viteză): componenta din `components/page/` citește limba din `Astro.currentLocale`; cheia intră în `CUSTOM_PAGES`. **Studiile de caz** sunt `CaseStudyPage` (textele în `portofoliu.{en,de}.ts`, accesor `portofoliu.limbi.ts`); linkurile spre ele: `casePaths(id)[locale]`. **Paginile de domeniu** (`i18n/domenii/<x>.en.ts`) folosesc ajutoarele din `domenii/shared.ts` cu limba ca ultim argument (`monthlyPlans(text, 'en')`, `auditCta(msg, 'de')`, `caseHref('savoarea', 'en')`).
- Germana scrie „Hermannstadt (Sibiu)”. Fără redirect automat după IP sau limbă; doar bannerul de sugestie (`LangSuggest.astro`).

## SEO pe pagină

- Fiecare pagină folosește `src/layouts/Base.astro` cu `title` (sub 60 de caractere, majusculă doar la început) și `description` (120–155 de caractere).
- Un singur `<h1>` pe pagină. JSON-LD suplimentar prin prop-ul `schema`.
- Până la lansare totul are `noindex` și `robots.txt` cu `Disallow`. Producția pornește indexarea cu `PUBLIC_INDEXABLE=true` (doar în mediul de producție din Cloudflare).

## Design

- **Paleta 60-30-10**: 60% negru (`ink`), 30% albastru (`blue`, carduri `surface`), 10% mentă (`mint`): doar cifra-cheie, cuvântul evidențiat și CTA-ul. Fără fundaluri pline mentă, fără roșu (starea „rău” = gri mat).
- Culorile implicite Tailwind sunt scoase din `@theme`; se folosesc doar token-urile din `src/styles/global.css`.
- Titluri: utilitarul `display` (Manrope 800, majuscule, tracking −0.042em). **Diacritice**: la titluri mari cu majuscule, virgula de sub Ș/Ț coboară ~0.32em, deci `line-height` minim 1.26 + `padding-bottom: .14em` (deja în `display`). Nu micșora line-height-ul.
- Etichete: utilitarul `eyebrow` (JetBrains Mono 500, majuscule, tracking .2em).
- Vocea: cifre, nu adjective. Nu inventa statistici: orice cifră pe site trebuie să fie reală (de la client sau dintr-o sursă citată).

## Animații

- Animă doar `transform`, `opacity`, `clip-path`, `filter`. Niciodată `width/height/top/left`.
- Reveal-uri simple: CSS scroll-driven (`animation-timeline: view()`) în `@supports`, cu conținutul vizibil implicit. Coregrafii complexe (pin, scroll orizontal, SplitText): GSAP + ScrollTrigger, încărcate doar pe paginile care le folosesc.
- `prefers-reduced-motion: reduce` → variantă statică sau mult redusă, pe fiecare animație (nu global cu `0.01ms`).
- Elementul LCP (de obicei titlul) apare fără să aștepte JS. WebGL / efectele grele se încarcă după prima afișare, se opresc când nu sunt vizibile și au fallback CSS.
- Fără scroll „hijack” pe telefon. Fără flash-uri, shake sau puls continuu.
- Trecerile între pagini: `@view-transition { navigation: auto; }`, doar în `prefers-reduced-motion: no-preference`.
- **Textul mare de deasupra fold-ului nu pornește niciodată de la `opacity: 0`.** Pe telefon, elementul LCP poate fi paragraful, nu titlul (cuvintele titlului sunt `inline-block`, deci candidați separați). Intrările pornesc estompat (opacity ~0.2 + blur), ca textul să fie pictat din primul cadru.
- GSAP se încarcă prin `onFirstScrollOrIdle()` sau `whenIdle()` din `src/scripts/motion.ts`, niciodată la încărcare: dacă JS-ul greu rulează înainte de LCP, Lighthouse mobil îl simulează de 4× mai lent.
- Primitive gata făcute: clasa `reveal` (apariție la scroll, CSS pur), `data-magnetic` pe butoane, `loadMotion()` pentru ScrollTrigger, `glideTo()` pentru derulare lină.
- **Scroll-ul e cel nativ peste tot, fără Lenis sau alt scroll din JavaScript** (scos pe 23 oct): îl muta pe firul principal, deci orice cadru lent de GSAP oprea pagina (pe un laptop obișnuit ~20 de cadre pe secundă). Fără `scroll-behavior: smooth` pe `html` (strică măsurătorile ScrollTrigger); ancorele din pagină le derulează lin `site.ts`.
- **Nicio citire de layout în cadrele de scroll** (`scrollY`, `getBoundingClientRect`, `clientWidth`, `innerHeight` în `requestAnimationFrame`, `onUpdate` sau bucla unei animații): vin după stilurile scrise de GSAP în același cadru și forțează recalcularea lor. Poziția se citește în evenimentul `scroll`, mărimile în `ResizeObserver`. Măsurat cu un script local (secțiunea „stil/layout forțat din scripturi”).
- **„Ce facem” și portofoliul de pe prima pagină nu mai sunt legate de scroll** (26 nov, Serban: „mult mai wow, eventual fără scroll”). Serviciile sunt un pachet de carduri (`services-deck.css` + `deck()` din `services.ts`): cardurile stau unul peste altul în aceeași celulă de grilă, poziția în pachet e `--p`, cele din spate se văd ca urechi (`.peek`, construite de script), iar cardul ales vine în față cu o animație WAAPI. Portofoliul e o scenă cover-flow (`portfolio-ui.css` + `carousel()` din `portfolio.ts`): proiectele stau în aceeași celulă, scriptul scrie `--o` / `--a` / `--op` (poziția față de centru), mișcarea o face tranziția CSS; săgeți, dock cu miniaturi, tragere cu mouse-ul sau degetul, taste. Amândouă se schimbă și singure: cronometrul e o animație CSS pe bara de progres, iar `animationend` aduce cardul următor (pauză cu mouse-ul / degetul / focusul pe ele, oprire la prima alegere a omului). Aceeași mecanică pe desktop și pe telefon; fiecare secțiune are un ecran. Singura secțiune fixată la scroll rămasă e roadmap-ul (`Process.astro`). Stilurile lor nu stau în HTML: scriptul le cere înainte de secțiune și pornește mecanica abia după ce au ajuns (`data-deck`, `.is-live`); până atunci, sau fără JavaScript, cardurile stau unul sub altul, respectiv pe un rând glisabil.

## Capcane Astro

- `compressHTML: false` e intenționat: compilatorul șterge spațiul dintre două elemente puse pe rânduri separate (`în</span>⏎<strong>` devine „în0,5 s”), iar Prettier sparge rândurile exact așa. În `astro dev` se poate întâmpla și cu setarea asta, deci între elemente inline de pe rânduri diferite pune explicit `{' '}`.
- Clase Tailwind dinamice (`text-${tone}`) nu sunt văzute de Tailwind; scrie clasa completă.
- Pentru vizibilitate responsivă pe componente care au deja `inline-flex`, folosește `max-sm:hidden`, nu `hidden sm:inline-flex` (ordinea din CSS câștigă).
- **`@keyframes` sunt globale în Astro** (nu sunt locale pe componentă). Dă-le nume unice (`rm-pulse`, `speed-pulse`), altfel o componentă preia animația alteia.
- Clasele din `<style>`-ul unei componente nu au voie să poarte numele unei utilități Tailwind (`ring`, `static`, `col-1`, `shadow`, `border`…): Tailwind vede `class="ring"` în sursă, generează utilitatea și elementul primește și stilul ei (cercul butonului „sus” avea un pătrat alb de 1 px, până pe 26 oct). Build-ul se oprește la o astfel de coliziune (`twCollisions` din `integrations/html-slim.mjs`); utilitățile folosite intenționat ca agățătoare în stiluri (`.ph-title .text-mint`) stau în `HOOKS`.
- Textul `.sr-only` (poziționat absolut) dintr-un carusel cu `overflow-x: auto` scapă din carusel dacă niciun părinte din carusel nu e `position: relative`, și lărgește pagina pe telefon.
- `content-visibility: auto` aplică „paint containment”: un copil `position: fixed` devine fix față de secțiune, nu față de ecran. Nu-l pune pe secțiuni cu elemente fixe (ex. bara verticală de la servicii).
- Secțiunea fixată la scroll (roadmap-ul) are nevoie de înălțimile reale ale secțiunilor de deasupra, de aceea `cv-mobile` (content-visibility) se aplică doar sub 1024 px.
- **Atributul `hidden` nu poate fi anulat din CSS-ul nostru**: Tailwind 4 îl declară `display: none !important`. Un element ascuns până pornește scriptul (săgețile și dock-ul portofoliului) se arată cu `el.hidden = false`, nu cu o regulă `display`.
- GSAP și toate ScrollTrigger-ele pornesc prin `onFirstInteraction()` (scroll, atingere, mouse, tastă), nu la încărcare: pregătirea lor costă ~0,5 s de CPU pe telefon.
- `inlineStylesheets: 'always'`: CSS-ul e pus direct în HTML (−2 cereri care blocau afișarea, LCP 1,98 → 1,82 s).
- **Bugetul primei pagini:** Lighthouse simulează TCP-ul. HTML-ul de până la ~43.800 de octeți comprimați ajunge în două drumuri dus-întors; peste prag apare al treilea, iar LCP-ul crește cu ~150 ms, peste pragul de 2 s (s-a întâmplat pe 19 oct, la +400 de octeți). După build, `integrations/html-slim.mjs` scoate indentarea din toate paginile (−8%) și oprește build-ul dacă `/index.html` trece de 44.000 de octeți gzip. Utilitarele Tailwind folosite pe orice pagină ajung în CSS-ul tuturor paginilor, deci și pe prima: preferă clase deja folosite. Când nu mai e loc, CSS-ul unei secțiuni de jos poate ieși din HTML ca fișier cerut la apropiere, ca `promises.css` (vezi `docs/STADIU.md` → „Efectele de lansare”). Pe 26 nov au ieșit la fel `apps.css` (secțiunea „Laboratorul”, aplicațiile proprii), așezarea reel-urilor (în `reels-ui.css`) și `lang-suggest.css` (cerut abia când bannerul de limbă apare), iar FAQ-ul primei pagini nu mai are JSON-LD (`<Faq schema={false} />`). Când un astfel de CSS schimbă înălțimea unei secțiuni de deasupra celor fixate, scriptul cheamă `refreshScroll()` din `motion.ts` la `onload`.
- **Un script nou pe fiecare pagină costă LCP**, chiar dacă e mic și `type="module"`: Lighthouse simulează și cererile de scripturi pornite înainte de LCP. Codul comun tuturor paginilor intră în `src/scripts/site.ts` (scriptul din `Base`), nu într-un `<script>` de componentă. Mai ales un `import()`: îl împachetează helperul de preload al lui Vite, care azi stă în `motion.js` (importat și de `site.ts`); un al doilea script cu `import()` care nu importă `motion` îl scoate într-un `preload-helper.js` separat, așteptat de toate. Pe 19 oct, declanșatorul căutării ca `Search.astro` separat a adus +120 ms la LCP pe `/` (1.863 → 1.987 ms). Verifică în `dist/client/_astro/` că nu apare `preload-helper`. Același lucru pentru secțiunile primei pagini: scripturile lor stau în `src/scripts/home/*.ts`, aduse de un singur `<script>` din `HomePage.astro` (`src/scripts/home.ts`); ale componentelor din layout (Atmosphere, ScrollTop, LangSuggest) și FAQ-ul vin din scriptul din `Base`. Pe 23 oct, 14 cereri JS → 5 au dus LCP-ul pe `/` de la 1.968 la 1.807 ms (local, mediana a 5 rulări); fonturile n-au contat.
- **Fără citiri de layout la pornirea unui script** (`scrollY`, `scrollHeight`, `getBoundingClientRect`, `innerWidth/innerHeight`): calculează tot layout-ul paginii chiar în sarcina scriptului, adică o sarcină lungă după FCP (TBT). Folosește `afterPaint()` din `motion.ts`, `ResizeObserver` (fără scrieri în el) sau citește în evenimentul care chiar are nevoie.
- **Paginile se pregătesc în fundal** (Speculation Rules, `public/speculation-rules.json`): scripturile lor rulează înainte ca omul să le vadă. Ce pornește cronometre, animații vizibile, măsurători sau muncă grea la încărcare așteaptă `whenActive()` / `whenIdle()` din `motion.ts`; ce citește `sessionStorage` scris de pagina anterioară la click trebuie exclus din reguli (ex. `[href*='?din=']`). O măsurătoare de timp scade `activationStart`.
- Tipurile Worker (`worker-configuration.d.ts`) se amestecă cu DOM-ul: `element.append(...)` dă eroare de tip, folosește `appendChild`.
- Prettier sparge textul pe rânduri, deci `textContent` include spații și rânduri noi: folosește `.trim()` când contează lungimea (ex. animația de tastare din `SearchAd`).
- `astro dev` ține minte un import eșuat: dacă un fișier e importat înainte să existe, repornește serverul de dev după ce-l creezi.
- **Intrările GSAP `once: true`** se creează doar pentru elemente încă sub punctul de pornire (`stillBelow(el)` din `motion.ts`). Altfel, pe o pagină reîncărcată la jumătate, intrarea se declanșează și se șterge chiar în timpul calculului celorlalte, iar GSAP aruncă „Cannot read properties of undefined (reading 'end')”, așa că restul animațiilor din secțiune nu mai pornesc.
- **`view-transition-name` permanent pe header** strică fundalul mega-meniului în Chrome (elementul devine „backdrop root”). Numele se pune doar în timpul trecerii: `html:active-view-transition .site-header`.
- **`ScrollTrigger.refresh()`** costă 50–170 ms de layout forțat: nu-l chema la fiecare eveniment (ex. `contentvisibilityautostatechange`), ci doar când chiar s-a schimbat o înălțime, și după ce scroll-ul s-a oprit.

## Pagini din blocuri

- Paginile de servicii, „Despre” și cele locale / de industrie sunt `BlockPage` (texte în `src/i18n/servicii/<pagina>.ts`, ruta = `<BlockPage page={…} />`). Detalii în `docs/STADIU.md` → „Arhitectura paginilor”.
- Prețurile de pe ele vin din `pricing.ts` prin `plansOf()` / `footnoteOf()`: nu le copia de mână.
- Un serviciu nou intră întâi în catalogul din `src/i18n/servicii/index.ts` (de acolo apare în mega-meniu, „Vezi și” și `llms.txt`).

## Articole (blog)

- Un articol = `src/content/blog/<adresa>/index.mdx` + `cover.jpg` + graficele `fig-N.svg`. Folderul dă adresa, la rădăcină (`/site-web-in-rate/`). Detalii în `docs/STADIU.md` → „Blogul”.
- **Prețurile nu se scriu de mână în text:** `<Pret plan="Start" />`, `<Transe plans={[…]} />`, `<PriceChart … />` le iau din `pricing.ts`.
- Componentele din MDX (`<Pull>`, `<Box>`, `<Figure>`, `<Next>`, `<Cta>`, prețurile) vin din `src/pages/[slug].astro`; în articol se importă doar graficele SVG.
- SVG-urile din articole nu au stiluri inline (CSP): culorile și fonturile se dau prin clase (`nvg-*`, `f-*`, `s-*`, `m`), definite în `Figure.astro`.
- În listele de pe pagini (ex. `guides` din „Vezi și”), un link spre un articol care nu există oprește build-ul.
- Titlurile mari: cuvintele cu cratimă („site-ul”) se țin pe un rând cu `titleTokens()` din `i18n/blog.ts`, nu cu U+2011 (Google trebuie să vadă cratima obișnuită).
- **Traducerile articolelor** stau lângă original: `index.en.mdx` / `index.de.mdx` (doar textele din frontmatter: title, highlight, seoTitle, description, excerpt, lede, kicker, coverAlt) și `fig-N.en.svg` / `fig-N.de.svg`; adresa tradusă intră în `BLOG_SLUGS` (`i18n/config.ts`). Linkurile interne din MDX duc la paginile aceleiași limbi (`/en/pricing/`, `/en/blog/<slug>/`); prețurile rămân `<Pret plan=… />` cu numele românesc. Pașii și ajutoarele (`scripts/articole/`): `docs/PREDARE-traduceri.md` → „Cum traduci un articol”.

## Securitate

- CSP generat de Astro (`security.csp` în `astro.config.mjs`) cu hash-uri pentru fiecare script/stil. **Orice domeniu extern nou** (GTM, Meta Pixel, Turnstile, YouTube) trebuie adăugat explicit în `directives`, altfel e blocat.
- `frame-ancestors`, HSTS și restul header-elor stau în `public/_headers`.
- Secretele (chei Turnstile, Resend, CRM) stau în Cloudflare (`wrangler secret put`) și local în `.dev.vars` (ignorat de Git). Niciodată în cod sau în `PUBLIC_*`.
- Formularele: validare pe server, Turnstile, limită de cereri.

## La lansare (checklist)

Pașii compleți, cu setările zonei Cloudflare și revenirea la WordPress: `docs/LANSARE.md`.

1. `PUBLIC_INDEXABLE=true` ca variabilă de build (build-urile altor branch-uri decât `main` rămân noindex oricum, din `astro.config.mjs`).
2. Domeniul `novavisiotech.ro` legat de Worker; `workers_dev: false` pentru producție, ca adresa `*.workers.dev` să nu fie duplicat în Google.
3. Toate cele 37 de URL-uri răspund 200 (sau 301 spre noua adresă).
4. Sitemap-ul retrimis în Google Search Console.
5. Emailul (MX la ROMARG) rămâne neatins în DNS.
6. `/cdn-cgi/trace` răspunde (bannerul de limbă ia țara de acolo); `/en/` și `/de/` au `hreflang` corect.

## Documentație Astro

https://docs.astro.build. Ghiduri utile: [routing](https://docs.astro.build/en/guides/routing/), [content collections](https://docs.astro.build/en/guides/content-collections/), [styling](https://docs.astro.build/en/guides/styling/), [fonts](https://docs.astro.build/en/guides/fonts/).
