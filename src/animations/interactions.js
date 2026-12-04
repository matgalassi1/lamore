// Micro-interações de ponteiro: botões magnéticos e tilt 3D (só desktop)
import { gsap } from '../js/gsap.js';
import { EASE } from './config.js';

const clamp = gsap.utils.clamp;

/** O botão segue o cursor alguns pixels. data-magnetic="0.3" define a força. */
export function magnetic(el) {
  const strength = parseFloat(el.dataset.magnetic) || 0.3;
  const max = 14;
  const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: EASE.micro });
  const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: EASE.micro });
  const move = (e) => {
    const r = el.getBoundingClientRect();
    xTo(clamp(-max, max, (e.clientX - (r.left + r.width / 2)) * strength));
    yTo(clamp(-max, max, (e.clientY - (r.top + r.height / 2)) * strength));
  };
  const leave = () => { xTo(0); yTo(0); };
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerleave', leave);
  return () => {
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerleave', leave);
    gsap.set(el, { x: 0, y: 0 });
  };
}

/** Tilt 3D sutil seguindo o mouse (máx. 6°). Aplica no .arch interno. */
export function tilt(el, { max = 6 } = {}) {
  const target = el.querySelector('.arch') || el;
  gsap.set(target, { transformPerspective: 900 });
  const rx = gsap.quickTo(target, 'rotationX', { duration: 0.8, ease: EASE.micro });
  const ry = gsap.quickTo(target, 'rotationY', { duration: 0.8, ease: EASE.micro });
  const move = (e) => {
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry(px * max * 2);
    rx(-py * max * 2);
  };
  const leave = () => { rx(0); ry(0); };
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerleave', leave);
  return () => {
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerleave', leave);
    gsap.set(target, { rotationX: 0, rotationY: 0 });
  };
}
