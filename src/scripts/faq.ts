/** Scriptul din Faq.astro (în pachetul comun din Base: nu face nimic pe paginile fără FAQ). */
import { loadMotion, onFirstInteraction, reducedMotion, stillBelow } from './motion';

const list = document.querySelector<HTMLElement>('[data-faq-list]');
const light = document.querySelector<HTMLElement>('[data-faq-light]');
const items = [...document.querySelectorAll<HTMLDetailsElement>('[data-faq-item]')];

// Lumina din spate se mută pe întrebarea deschisă (sau pe cea de sub cursor).
const moveTo = (el: HTMLElement | undefined) => {
  if (!list || !light || !el) return;
  const top = el.offsetTop + el.offsetHeight / 2;
  light.style.transform = `translateY(${top.toFixed(0)}px)`;
  light.setAttribute('data-on', '');
};
items.forEach((item) => {
  item.addEventListener('toggle', () => item.open && moveTo(item));
  item.addEventListener('pointerenter', () => moveTo(item));
});
list?.addEventListener('pointerleave', () => moveTo(items.find((i) => i.open)));
// după ce se termină animația de deschidere, lumina se recentrează
list?.addEventListener('transitionend', () => moveTo(items.find((i) => i.open)));
// poziția inițială se calculează abia când FAQ-ul se apropie de ecran (nu la încărcare)
if (list) {
  new IntersectionObserver(
    ([e], obs) => {
      if (!e.isIntersecting) return;
      moveTo(items.find((i) => i.open));
      obs.disconnect();
    },
    { rootMargin: '200px 0px' },
  ).observe(list);
}

onFirstInteraction(async () => {
  if (!list || reducedMotion()) return;
  const { gsap } = await loadMotion();
  if (!stillBelow(list)) return;
  gsap.from(items, {
    opacity: 0,
    x: 40,
    stagger: 0.06,
    duration: 0.9,
    ease: 'expo.out',
    scrollTrigger: { trigger: list, start: 'top 85%', once: true },
  });
});
