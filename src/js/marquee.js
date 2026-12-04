// Marquee infinito: velocidade e sentido reagem ao scroll (velocidade do Lenis).
import { gsap, ScrollTrigger } from './gsap.js';

export function initMarquee(lenis) {
  const track = document.querySelector('.marquee__track');
  if (!track) return () => {};
  const wrap = gsap.utils.wrap(-50, 0);
  const setX = gsap.quickSetter(track, 'xPercent');
  const BASE = 0.018; // % por frame (~60fps)
  let pos = 0, dir = 1, boost = 0, target = 0;

  const onScroll = ({ velocity, direction }) => {
    if (direction) dir = direction;
    target = Math.min(Math.abs(velocity) * 0.012, 0.35);
  };
  lenis?.on('scroll', onScroll);

  const tick = (_, dt) => {
    const f = Math.min(dt / 16.7, 3);
    boost += (target - boost) * 0.08;
    target *= 0.92;
    pos = wrap(pos - (BASE + boost) * dir * f);
    setX(pos);
  };
  const st = ScrollTrigger.create({
    trigger: '.marquee', start: 'top bottom', end: 'bottom top',
    onToggle: (s) => (s.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)),
  });
  if (st.isActive) gsap.ticker.add(tick);

  return () => { gsap.ticker.remove(tick); lenis?.off('scroll', onScroll); st.kill(); gsap.set(track, { xPercent: 0 }); };
}
