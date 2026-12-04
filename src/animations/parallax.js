// Parallax por atributo: data-parallax="0.12" (conteúdo dentro de um arco)
// e data-parallax-box="-0.18" (o próprio bloco). Sempre scrub.
import { gsap } from '../js/gsap.js';

export function parallax(el, { factor = 1, attr = 'parallax' } = {}) {
  const speed = parseFloat(el.dataset[attr]) * factor;
  if (!speed) return null;
  return gsap.fromTo(el, { yPercent: -speed * 50 }, {
    yPercent: speed * 50,
    ease: 'none',
    scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1 },
  });
}
