// "L'AMORE" gigante em contorno dourado, revelado de baixo para cima no fim da página
import { gsap } from './gsap.js';

export function initFooter() {
  const word = document.querySelector('.footer__giant span');
  if (!word) return;
  gsap.fromTo(word, { yPercent: 100, y: 0 }, {
    yPercent: 0,
    ease: 'none',
    scrollTrigger: { trigger: '.footer__giant', start: 'top bottom', end: 'bottom bottom', scrub: 1 },
  });
}
