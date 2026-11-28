/** Scriptul din LangSuggest.astro (mutat aici ca pagina să facă mai puține cereri). */
/**
 * Sugestia de limbă: nu redirecționăm niciodată (așa recomandă Google), doar propunem limba potrivită.
 * Semnale: țara după IP (Cloudflare, /cdn-cgi/trace, pe același domeniu) și limba browserului.
 * Apare o singură dată; orice alegere (banner sau switch-ul din header) se ține minte.
 *
 * Limba se alege în fundal, după încărcare, dar bannerul apare abia la prima interacțiune (scroll,
 * atingere, tastă, mouse): nu acoperă titlul cât omul îl citește și nu e o schimbare vizuală târzie.
 * Cu apariția automată, PageSpeed (rulează din SUA, cu browserul în engleză) îl prindea uneori la
 * ~6 s, iar Speed Index sărea de la 1,8 s la 6,8 s (scor 92 în loc de 98).
 */
import suggestCss from '../../components/layout/lang-suggest.css?url';
import { onFirstInteraction, whenIdle } from '../motion';

const KEY = 'nvt-lang';
const remembered = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};
const remember = (locale: string) => {
  try {
    localStorage.setItem(KEY, locale);
  } catch {
    /* fără stocare (navigare privată): bannerul poate reapărea, nu e grav */
  }
};

document.addEventListener('click', (e) => {
  const link = (e.target as Element).closest<HTMLElement>('[data-locale]');
  if (link?.dataset.locale) remember(link.dataset.locale);
});

// țările unde propunem direct româna sau germana; restul lumii primește engleza
const BY_COUNTRY: Record<string, string> = {
  RO: 'ro',
  MD: 'ro',
  DE: 'de',
  AT: 'de',
  CH: 'de',
  LI: 'de',
  LU: 'de',
};

async function country(): Promise<string | undefined> {
  if (import.meta.env.DEV) {
    const test = new URLSearchParams(location.search).get('cc');
    if (test) return test.toUpperCase();
  }
  // local (dev, Lighthouse CI) nu există Cloudflare în față; cererea ar da 404 în consolă
  if (/^(localhost|127\.|\[::1\])/.test(location.hostname)) return;
  try {
    const res = await fetch('/cdn-cgi/trace', { signal: AbortSignal.timeout(2500) });
    if (!res.ok) return;
    return /^loc=([A-Z]{2})$/m.exec(await res.text())?.[1];
  } catch {
    return;
  }
}

function preferred(cc: string | undefined) {
  const browser = (navigator.languages?.[0] ?? navigator.language ?? '').slice(0, 2).toLowerCase();
  const local = cc ? (BY_COUNTRY[cc] ?? 'en') : undefined;
  // românii primesc româna oriunde ar fi
  if (browser === 'ro') return 'ro';
  // în România mulți au telefonul în engleză; un turist german își vede totuși limba
  if (local === 'ro') return browser === 'de' ? 'de' : 'ro';
  if (browser === 'de' || browser === 'en') return browser;
  return local ?? 'en';
}

const root = document.querySelector<HTMLElement>('[data-lang-suggest]');
if (root && !remembered()) {
  const current = root.dataset.current ?? 'ro';
  const suggestion = new Promise<HTMLElement | null>((resolve) =>
    whenIdle(async () => {
      const want = preferred(await country());
      resolve(want === current ? null : root.querySelector<HTMLElement>(`[data-for="${want}"]`));
    }, 2000),
  );
  onFirstInteraction(async () => {
    const box = await suggestion;
    if (!box) return;
    // stilurile bannerului se cer abia acum (nu stau în HTML-ul paginii)
    await new Promise((done) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = suggestCss;
      link.onload = link.onerror = done;
      document.head.appendChild(link);
    });
    box.hidden = false;
    box.querySelector('[data-dismiss]')?.addEventListener('click', () => {
      remember(current);
      box.hidden = true;
    });
  });
}
