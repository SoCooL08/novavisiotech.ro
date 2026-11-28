/**
 * Testul de viteză (/test-viteza-site/): forma rezultatului și reducerea răspunsului PageSpeed
 * Insights (v5) la ce arată pagina. Worker-ul (/api/viteza/) trimite browserului doar `SpeedResult`
 * (~80 KB cu capturile), nu tot raportul Google (~1 MB). Scriptul paginii folosește tipurile și
 * `normalizeUrl()`, ca adresa să fie verificată la fel în browser și pe server.
 */

export type Strategy = 'mobile' | 'desktop';
/** Benzile Lighthouse: ≥ 90 bun, 50–89 mediu, sub 50 slab (pe site „slab” e gri, nu roșu). */
export type Verdict = 'good' | 'average' | 'poor';
export type MetricId = 'lcp' | 'fcp' | 'tbt' | 'cls' | 'si';
export type FieldId = 'lcp' | 'inp' | 'cls';
export type ScoreId = 'performance' | 'accessibility' | 'bestPractices' | 'seo';
export type SpeedError = 'invalid' | 'limit' | 'unreachable' | 'quota' | 'timeout' | 'failed';

export interface SpeedResult {
  /** Adresa la care a ajuns testul (după redirecturi). */
  url: string;
  strategy: Strategy;
  testedAt: string;
  lighthouse: string;
  /** 0–100, `null` când Google n-a putut calcula categoria. */
  scores: Record<ScoreId, number | null>;
  /** Testul de laborator; `value` în ms (CLS fără unitate). */
  metrics: { id: MetricId; value: number; verdict: Verdict }[];
  /** Vizitatorii reali (Chrome UX Report, 28 de zile, percentila 75), când Google are destule date. */
  field: {
    scope: 'url' | 'origin';
    metrics: { id: FieldId; value: number; verdict: Verdict }[];
  } | null;
  /** Ce încetinește site-ul cel mai mult, cu titlurile din raportul Google (în limba cerută). */
  issues: { id: string; title: string; detail: string; savingsMs: number }[];
  /** Captura finală (data:image/…). */
  screenshot: string | null;
  /** Cadrele încărcării, cu momentul fiecăruia în ms. */
  filmstrip: { ms: number; src: string }[];
}

/** `fields` din API: doar ce folosim (fără captura întregii pagini, i18n și cronometrările interne). */
export const PSI_FIELDS =
  'lighthouseResult(requestedUrl,finalDisplayedUrl,finalUrl,lighthouseVersion,fetchTime,runtimeError,categories,audits),loadingExperience,originLoadingExperience';

/**
 * Adresa scrisă de om → URL complet, sau `null` dacă nu e un site public.
 * Acceptă „firma.ro”, „www.firma.ro/pagina”, „https://firma.ro”. Respinge IP-uri, localhost, alte protocoale.
 */
export function normalizeUrl(input: string): string | null {
  const raw = input.trim();
  if (!raw || raw.length > 2000 || /\s/.test(raw)) return null;
  const withScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`;
  let url: URL;
  try {
    url = new URL(withScheme);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
  if (url.username || url.password) return null;
  const host = url.hostname;
  // un domeniu public are cel puțin un punct și un TLD din litere (exclude IP-urile și localhost)
  if (!/^[a-z\d-]+(\.[a-z\d-]+)*\.[a-z¡-￿-]{2,}$/i.test(host)) return null;
  if (/(^|\.)(localhost|local|internal|test|example|invalid)$/i.test(host)) return null;
  url.hash = '';
  return url.href;
}

type Audit = {
  id?: string;
  title?: string;
  score?: number | null;
  scoreDisplayMode?: string;
  displayValue?: string;
  numericValue?: number;
  metricSavings?: Record<string, number | undefined>;
  details?: {
    type?: string;
    overallSavingsMs?: number;
    data?: string;
    items?: { timing?: number; data?: string }[];
  };
};

type CruxMetric = { percentile?: number; category?: string };
type Crux = {
  metrics?: Record<string, CruxMetric | undefined>;
  origin_fallback?: boolean;
};

export type PsiResponse = {
  lighthouseResult?: {
    requestedUrl?: string;
    finalDisplayedUrl?: string;
    finalUrl?: string;
    lighthouseVersion?: string;
    fetchTime?: string;
    runtimeError?: { code?: string; message?: string };
    categories?: Record<
      string,
      { score?: number | null; auditRefs?: { id: string; group?: string }[] } | undefined
    >;
    audits?: Record<string, Audit | undefined>;
  };
  loadingExperience?: Crux;
  originLoadingExperience?: Crux;
};

const METRIC_AUDITS: Record<MetricId, string> = {
  lcp: 'largest-contentful-paint',
  fcp: 'first-contentful-paint',
  tbt: 'total-blocking-time',
  cls: 'cumulative-layout-shift',
  si: 'speed-index',
};

const FIELD_METRICS: Record<FieldId, string> = {
  lcp: 'LARGEST_CONTENTFUL_PAINT_MS',
  inp: 'INTERACTION_TO_NEXT_PAINT',
  cls: 'CUMULATIVE_LAYOUT_SHIFT_SCORE',
};

/** Audituri care explică o metrică, nu spun ce e de reparat. */
const NOT_ISSUES = new Set([
  'largest-contentful-paint-element',
  'lcp-phases-insight',
  'lcp-breakdown-insight',
  'network-dependency-tree-insight',
  'critical-request-chains',
  'main-thread-tasks',
  'layout-shift-elements',
  'layout-shifts',
  'diagnostics',
  'metrics',
  'resource-summary',
  'network-requests',
  'network-rtt',
  'network-server-latency',
  'screenshot-thumbnails',
  'final-screenshot',
  'script-treemap-data',
]);

export const verdictOf = (score: number): Verdict =>
  score >= 0.9 ? 'good' : score >= 0.5 ? 'average' : 'poor';

const pct = (score: number | null | undefined) =>
  typeof score === 'number' ? Math.round(score * 100) : null;

const isImage = (src: unknown): src is string =>
  typeof src === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(src);

/** Cât timp ar câștiga pagina (ms): cea mai mare economie la LCP/FCP, plus blocajul (TBT). */
function savingsOf(a: Audit) {
  const s = a.metricSavings ?? {};
  const paint = Math.max(s.LCP ?? 0, s.FCP ?? 0);
  const fromMetrics = paint + (s.TBT ?? 0);
  return Math.round(Math.max(fromMetrics, a.details?.overallSavingsMs ?? 0));
}

/** Titlurile Google pot avea `cod` sau [linkuri](…) în Markdown: rămâne doar textul. */
const plain = (s = '') =>
  s
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`/g, '')
    .trim();

function fieldOf(crux: Crux | undefined) {
  if (!crux?.metrics) return [];
  const out: { id: FieldId; value: number; verdict: Verdict }[] = [];
  for (const [id, key] of Object.entries(FIELD_METRICS) as [FieldId, string][]) {
    const m = crux.metrics[key];
    if (typeof m?.percentile !== 'number') continue;
    const verdict: Verdict =
      m.category === 'FAST' ? 'good' : m.category === 'AVERAGE' ? 'average' : 'poor';
    // CrUX dă CLS înmulțit cu 100 (5 = 0,05)
    out.push({ id, value: id === 'cls' ? m.percentile / 100 : m.percentile, verdict });
  }
  return out;
}

/** Răspunsul PageSpeed → ce arată pagina. Aruncă `unreachable` dacă Lighthouse n-a putut deschide site-ul. */
export function reducePsi(psi: PsiResponse, strategy: Strategy): SpeedResult {
  const lhr = psi.lighthouseResult;
  if (!lhr?.audits || !lhr.categories) throw new Error('unreachable');
  if (lhr.runtimeError?.code && lhr.runtimeError.code !== 'NO_ERROR')
    throw new Error('unreachable');
  const audits = lhr.audits;
  const cat = lhr.categories;

  const metrics = (Object.entries(METRIC_AUDITS) as [MetricId, string][]).flatMap(([id, key]) => {
    const a = audits[key];
    if (typeof a?.numericValue !== 'number' || typeof a.score !== 'number') return [];
    return [{ id, value: a.numericValue, verdict: verdictOf(a.score) }];
  });

  const refs = cat.performance?.auditRefs ?? [];
  const seen = new Set<string>();
  const issues = refs
    // „hidden”: în Lighthouse 12 noile „insights” dublează auditurile vechi (în 13 le înlocuiesc)
    .filter((r) => r.group !== 'metrics' && r.group !== 'hidden' && !NOT_ISSUES.has(r.id))
    .flatMap((r) => {
      const a = audits[r.id];
      if (!a || typeof a.score !== 'number' || a.score >= 0.9) return [];
      if (a.scoreDisplayMode === 'informative' || a.scoreDisplayMode === 'notApplicable') return [];
      const title = plain(a.title);
      if (!title || seen.has(title)) return [];
      seen.add(title);
      return [
        { id: r.id, title, detail: plain(a.displayValue), savingsMs: savingsOf(a), score: a.score },
      ];
    })
    // întâi ce aduce cel mai mult timp, apoi ce are scorul cel mai mic
    .sort((x, y) => y.savingsMs - x.savingsMs || x.score - y.score)
    .slice(0, 5)
    .map(({ score: _score, ...rest }) => rest);

  const urlField = fieldOf(psi.loadingExperience);
  const originField = fieldOf(psi.originLoadingExperience);
  const field = urlField.length
    ? {
        scope: psi.loadingExperience?.origin_fallback ? ('origin' as const) : ('url' as const),
        metrics: urlField,
      }
    : originField.length
      ? { scope: 'origin' as const, metrics: originField }
      : null;

  const shot = audits['final-screenshot']?.details?.data;
  const filmstrip = (audits['screenshot-thumbnails']?.details?.items ?? []).flatMap((f) =>
    isImage(f.data) && typeof f.timing === 'number'
      ? [{ ms: Math.round(f.timing), src: f.data }]
      : [],
  );

  return {
    url: lhr.finalDisplayedUrl ?? lhr.finalUrl ?? lhr.requestedUrl ?? '',
    strategy,
    testedAt: lhr.fetchTime ?? new Date().toISOString(),
    lighthouse: lhr.lighthouseVersion ?? '',
    scores: {
      performance: pct(cat.performance?.score),
      accessibility: pct(cat.accessibility?.score),
      bestPractices: pct(cat['best-practices']?.score),
      seo: pct(cat.seo?.score),
    },
    metrics,
    field,
    issues,
    screenshot: isImage(shot) ? shot : null,
    filmstrip,
  };
}
