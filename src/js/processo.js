// "Como funciona": a linha dourada se desenha com o scroll e cada passo
// acende quando a linha chega até ele.
import { gsap } from './gsap.js';

export function initProcesso({ vertical }) {
  const steps = document.querySelector('[data-steps]');
  if (!steps) return () => {};
  const items = [...steps.querySelectorAll('.step')];
  const line = steps.querySelector(vertical ? '.steps__line--v' : '.steps__line--h');
  const draw = line.querySelector('.steps__draw');

  // Limiar de cada passo = posição do ponto ao longo da linha (0 → 1)
  let th = [];
  const measure = () => {
    const r = line.getBoundingClientRect();
    const pr = draw.getBoundingClientRect();
    th = items.map((it) => {
      const d = it.querySelector('.step__dot').getBoundingClientRect();
      return vertical
        ? (d.top + d.height / 2 - pr.top) / Math.max(1, pr.height)
        : (d.left + d.width / 2 - pr.left) / Math.max(1, pr.width);
    });
    return r;
  };
  measure();

  const light = (p) => items.forEach((it, i) => it.classList.toggle('is-lit', p >= th[i] - 0.02));
  light(0);

  gsap.fromTo(draw,
    { clipPath: vertical ? 'inset(0% 0% 100% 0%)' : 'inset(0% 100% 0% 0%)' },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      ease: 'none',
      scrollTrigger: {
        trigger: steps,
        start: vertical ? 'top 65%' : 'top 70%',
        end: vertical ? 'bottom 55%' : 'bottom 50%',
        scrub: 1,
        onRefresh: measure,
      },
      onUpdate() { light(this.progress()); },
    });

  return () => items.forEach((it) => it.classList.remove('is-lit'));
}

export function processoStatic() {
  document.querySelectorAll('.step').forEach((s) => s.classList.add('is-lit'));
}
