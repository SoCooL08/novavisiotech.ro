/**
 * „Construit în public”, live (28 nov 2026): cât și când s-a lucrat azi pe cele 3 repo-uri, pentru
 * secțiunea „Laboratorul” de pe prima pagină (src/pages/api/jurnal.ts → src/scripts/home/apps.ts).
 *
 * Repo-urile aplicațiilor sunt private, deci pentru ele ies DOAR ora ultimului commit și numărul de
 * azi, niciodată mesajele (au și notițe interne: vânzare, Instagram, migrații; decizia lui Serban).
 * Pentru site ies și mesajele, dar numai la commit-urile `feat`/`fix` (cele care se văd pe site).
 *
 * O singură cerere GraphQL citește toate branch-urile (lucrul la aplicații stă des pe branch-uri,
 * nu pe main), fără commit-urile de merge și fără boți, o singură dată per hash, ca
 * scripts/activitate.mjs.
 */

export const OWNER = 'SoCooL08';
/** id-ul din activitate.json / data/aplicatii.ts → repo-ul de pe GitHub. */
export const REPOS = {
  site: 'novavisiotech-site',
  'mai-e-loc': 'aplicatie-sport',
  'azi-pot': 'azi-pot',
} as const;
export type RepoId = keyof typeof REPOS;
const IDS = Object.keys(REPOS) as RepoId[];
const ALIAS = (id: RepoId) => `r${IDS.indexOf(id)}`;

export interface RepoPulse {
  /** ISO, ultimul commit (fără merge-uri și boți), sau null dacă n-a găsit niciunul */
  last: string | null;
  /** commit-uri de azi (ziua din București) */
  today: number;
}
export interface JurnalResponse {
  now: string;
  /** începutul zilei de azi la București, ISO */
  since: string;
  repos: Record<RepoId, RepoPulse>;
  /** doar pentru site: ultimul `feat`/`fix`, fără prefix */
  site: { msg: string; at: string } | null;
}

/** Începutul zilei de azi în Europe/Bucharest, ca ISO UTC (ține cont de ora de vară). */
export function bucharestDayStart(now: Date): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Bucharest',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)!.value);
  // cât e ceasul la București acum → miezul nopții de acolo = acum minus ora locală
  const local = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'));
  const offset = local - Math.floor(now.getTime() / 60_000) * 60_000;
  const start = new Date(Date.UTC(get('year'), get('month') - 1, get('day')) - offset);
  return `${start.toISOString().slice(0, 19)}Z`;
}

const COMMIT = 'oid committedDate parents { totalCount } author { name user { login } }';
// doar la site cerem și mesajul (messageHeadline e tăiat de GitHub la ~70 de caractere)
const SITE_COMMIT = `${COMMIT} message`;

/** Cererea GraphQL: pentru fiecare repo, cele mai noi 20 de branch-uri cu istoricul de azi. */
export function query(): string {
  const repos = IDS.map(
    (id) => `${ALIAS(id)}: repository(owner: "${OWNER}", name: "${REPOS[id]}") {
      refs(refPrefix: "refs/heads/", first: 20, orderBy: { field: TAG_COMMIT_DATE, direction: DESC }) {
        nodes { name target { ... on Commit { committedDate today: history(since: $since, first: 100) { nodes { ${COMMIT} } } } } }
      }
      ${id === 'site' ? `defaultBranchRef { target { ... on Commit { history(first: 30) { nodes { ${SITE_COMMIT} } } } } }` : ''}
    }`,
  ).join('\n');
  return `query($since: GitTimestamp!) {\n${repos}\n}`;
}

interface GqlCommit {
  oid: string;
  committedDate: string;
  /** doar în istoricul site-ului */
  message?: string;
  parents: { totalCount: number };
  author: { name: string | null; user: { login: string } | null } | null;
}
interface GqlRepo {
  refs: {
    nodes: {
      name: string;
      target: { committedDate?: string; today?: { nodes: GqlCommit[] } } | null;
    }[];
  };
  defaultBranchRef?: { target: { history?: { nodes: GqlCommit[] } } | null } | null;
}

const isBot = (c: GqlCommit) =>
  /\[bot\]$/.test(c.author?.name ?? '') || /\[bot\]$/.test(c.author?.user?.login ?? '');
const counts = (c: GqlCommit) => c.parents.totalCount < 2 && !isBot(c);

/** `feat(home): aplicațiile primele …` → `Aplicațiile primele …`; null dacă nu e feat/fix. */
export function publicMessage(headline: string): string | null {
  const m = /^(?:feat|fix)(?:\([^)]*\))?!?:\s*(.+)$/.exec(headline.trim());
  if (!m) return null;
  const text = m[1].trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Din răspunsul GraphQL → ce vede pagina (fără mesajele aplicațiilor). */
export function summarize(
  data: Record<string, GqlRepo | null>,
  since: string,
  now: Date,
): JurnalResponse {
  const repos = {} as Record<RepoId, RepoPulse>;
  let site: JurnalResponse['site'] = null;
  for (const id of IDS) {
    const repo = data[ALIAS(id)];
    const seen = new Map<string, GqlCommit>();
    let last: string | null = null;
    for (const ref of repo?.refs.nodes ?? []) {
      // branch-urile Dependabot au vârful făcut de bot; nu e lucru de-al nostru
      if (ref.name.startsWith('dependabot/')) continue;
      for (const c of ref.target?.today?.nodes ?? []) if (!seen.has(c.oid)) seen.set(c.oid, c);
      // vârful branch-ului poate fi un merge; e tot o dată la care s-a lucrat
      const head = ref.target?.committedDate;
      if (head && (!last || Date.parse(head) > Date.parse(last))) last = head;
    }
    const from = Date.parse(since);
    const today = [...seen.values()].filter(
      (c) => counts(c) && Date.parse(c.committedDate) >= from,
    );
    for (const c of today)
      if (!last || Date.parse(c.committedDate) > Date.parse(last)) last = c.committedDate;
    repos[id] = { last, today: today.length };
    if (id === 'site') {
      const hit = (repo?.defaultBranchRef?.target?.history?.nodes ?? [])
        .filter(counts)
        .map((c) => ({ msg: publicMessage((c.message ?? '').split('\n')[0]), at: c.committedDate }))
        .find((c) => c.msg);
      if (hit?.msg)
        site = { msg: hit.msg.length > 120 ? `${hit.msg.slice(0, 119)}…` : hit.msg, at: hit.at };
    }
  }
  return { now: now.toISOString(), since, repos, site };
}
