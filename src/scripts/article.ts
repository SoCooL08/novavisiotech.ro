/**
 * Pagina unui articol: secțiunea curentă în cuprins și butonul „Copiază linkul”.
 * Mic și fără dependențe; bara de progres e CSS pur (animation-timeline: scroll()).
 */
const links = new Map(
  [...document.querySelectorAll<HTMLAnchorElement>('[data-toc-link]')].map((a) => [
    a.dataset.tocLink!,
    a,
  ]),
);
const headings = [...links.keys()]
  .map((id) => document.getElementById(id))
  .filter((h): h is HTMLElement => h !== null);

if (headings.length > 0) {
  let current = '';
  const mark = (id: string) => {
    if (id === current) return;
    links.get(current)?.removeAttribute('aria-current');
    if (id) links.get(id)?.setAttribute('aria-current', 'true');
    current = id;
  };
  // Observatorul anunță doar când un titlu trece linia de la 30% din ecran; abia atunci se
  // recalculează secțiunea curentă = ultimul titlu de deasupra liniei.
  const io = new IntersectionObserver(
    () => {
      const above = headings.filter((h) => h.getBoundingClientRect().top < innerHeight * 0.3);
      mark(above.at(-1)?.id ?? '');
    },
    { rootMargin: '0px 0px -70% 0px' },
  );
  headings.forEach((h) => io.observe(h));
}

/* „Copiază linkul”: textul butonului se schimbă 2 secunde în „Link copiat”. */
for (const btn of document.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy!);
      const label = btn.querySelector<HTMLElement>('[data-copy-label]');
      if (!label) return;
      const before = label.textContent;
      label.textContent = btn.dataset.copied ?? '';
      setTimeout(() => (label.textContent = before), 2000);
    } catch {
      /* fără acces la clipboard: linkul rămâne în bara de adrese */
    }
  });
}
