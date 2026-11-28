/**
 * Butonul „Nu știi ce pachet? 3 întrebări” din prețurile primei pagini: dialogul „Cât costă?”
 * (src/scripts/cat-costa.ts, cu datele și stilul lui) se aduce doar la primul click. Ctrl/Cmd+click
 * sau o eroare lasă linkul să ducă în calculator.
 */
const trigger = document.querySelector<HTMLAnchorElement>('[data-cat-costa]');
trigger?.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
  e.preventDefault();
  import('../cat-costa').then((m) => m.openCatCosta()).catch(() => location.assign(trigger.href));
});
