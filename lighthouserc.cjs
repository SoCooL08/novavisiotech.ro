// Lighthouse CI: rulează pe build-ul static (dist/client), pe mobil, la fiecare PR.
// Pragurile sunt promisiunea pe care o vindem clienților: dacă scad, PR-ul se face roșu.
module.exports = {
  ci: {
    collect: {
      staticDistDir: './dist/client',
      // Câte o pagină din tipurile care diferă cu adevărat (LHCI ar alege singur doar primele 5
      // fișiere HTML găsite). Până pe 24 oct erau 16 pagini (12 min din cele ~17 ale CI-ului); cu
      // minutele GitHub Actions limitate, rămân 7 (a 7-a, /serban-hila/, din 28 nov): celelalte pagini de același tip folosesc aceleași
      // componente (paginile de servicii și domenii = BlockPage, articolele = ArticlePage).
      // Local, înainte de un merge fără CI, se pot verifica oricâte (cu un script Lighthouse local).
      url: [
        // prima pagină: cea mai grea (hero, portofoliul, reel-urile) și cea mai la limită la LCP
        '/',
        '/preturi/',
        // pagină din blocuri (servicii, domenii, „Despre”)
        '/servicii-web-design/',
        // studiu de caz: capturi mari + morph
        '/portofoliu/sonnenhaus/',
        // articol: tabel + grafice SVG + coperta
        '/cat-costa-un-site-in-romania/',
        // paginile traduse (germana are cele mai lungi texte)
        '/de/preise/',
        // pagina fondatorului: cartea 3D, graficul, terminalul, diagrama și codul cu Shiki
        // (componente care nu apar pe nicio altă pagină); e și pagina pe care o văd recrutorii
        '/serban-hila/',
      ],
      numberOfRuns: 3,
      settings: {
        // Până la lansare toate build-urile au noindex intenționat; auditul ăsta ar pica degeaba.
        skipAudits: ['is-crawlable'],
      },
    },
    assert: {
      aggregationMethod: 'median-run',
      assertions: {
        'categories:performance': ['error', { minScore: 0.95 }],
        'categories:accessibility': ['error', { minScore: 1 }],
        'categories:best-practices': ['error', { minScore: 0.95 }],
        'categories:seo': ['error', { minScore: 1 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 2000 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.05 }],
        'total-blocking-time': ['error', { maxNumericValue: 150 }],
      },
    },
    // Rapoartele rămân local / ca artefact în GitHub Actions, nu pe un server public.
    upload: { target: 'filesystem', outputDir: './.lighthouseci/reports' },
  },
};
