/** Scriptul secțiunii „Laboratorul” (Apps.astro), adus de src/scripts/home.ts. */
import appsCss from '../../components/home/apps.css?url';
import type { JurnalResponse } from '../../lib/jurnal';
import { commits, fill, relative, type PulseTexts } from '../../lib/jurnal-text';
import { refreshScroll } from '../motion';

// Stilurile secțiunii (apps.css) se cer cu 1,5 ecrane înainte să ajungă secțiunea în ecran.

const section = document.querySelector('#aplicatii');
if (section) {
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = appsCss;
      // secțiunea își schimbă înălțimea când vin stilurile; secțiunile fixate de dedesubt se recalculează
      link.onload = refreshScroll;
      document.head.appendChild(link);
    },
    { rootMargin: '150% 0px' },
  );
  io.observe(section);
  // Datele live se cer abia când banda intră în ecran (nu la încărcare): nu adaugă nimic la
  // încărcarea paginii și nici la Lighthouse, care nu derulează.
  const box = section.querySelector('[data-pulse]');
  if (box) {
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      void livePulse(section);
    });
    seen.observe(box);
  }
}

/**
 * Înlocuiește cifrele de la build cu cele live: câte commit-uri azi pe cele trei proiecte, ora
 * ultimului commit pe fiecare aplicație și (doar în română) ultimul `feat`/`fix` de pe site.
 * Fără token sau dacă GitHub nu răspunde, rămân cifrele de la build. Doar textContent (Trusted Types).
 */
async function livePulse(root: Element) {
  const box = root.querySelector<HTMLElement>('[data-pulse]');
  if (!box?.dataset.t) return;
  let data: JurnalResponse;
  try {
    const res = await fetch('/api/jurnal/');
    if (!res.ok) return;
    data = (await res.json()) as JurnalResponse;
  } catch {
    return;
  }
  const t = JSON.parse(box.dataset.t) as PulseTexts;
  const lang = box.dataset.lang ?? 'ro';

  const render = () => {
    const today = Object.values(data.repos).reduce((s, r) => s + r.today, 0);
    const total = box.querySelector('[data-pulse-total]');
    if (total && today > 0) total.textContent = fill(t.today, { c: commits(t, today) });
    for (const el of root.querySelectorAll<HTMLElement>('[data-pulse-app]')) {
      const r = data.repos[el.dataset.pulseApp as keyof JurnalResponse['repos']];
      if (r?.last) el.textContent = fill(t.app, { t: relative(r.last, lang), n: r.today });
    }
    const site = box.querySelector<HTMLElement>('[data-pulse-site]');
    if (site && data.site) {
      site.textContent = `${fill(t.site, { t: relative(data.site.at, lang) })} „${data.site.msg}”`;
    }
  };
  render();
  const label = box.querySelector('[data-pulse-label]');
  if (label) label.textContent = t.live;
  box.dataset.live = '';
  // ora relativă („acum 3 min”) se actualizează fără o cerere nouă
  window.setInterval(render, 60_000);
}
