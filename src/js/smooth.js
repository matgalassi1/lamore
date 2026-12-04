// Smooth scroll com Lenis, dirigido pelo ticker do GSAP (um único rAF para tudo).
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap.js';

export let lenis = null;

export function initSmoothScroll() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo.out
    smoothWheel: true,
    syncTouch: false, // toque nativo no mobile
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Âncoras internas passam pelo Lenis (com compensação do header)
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: id === '#topo' ? 0 : -60, duration: 1.6 });
    history.replaceState(null, '', id);
  });

  return lenis;
}
