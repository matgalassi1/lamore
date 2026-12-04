// Poeira dourada no hero: até 40 partículas lentas, opacidade baixa.
// Só desktop e sem reduced-motion; pausa quando o hero sai da tela.
import { gsap, ScrollTrigger } from './gsap.js';

export function initDust() {
  const canvas = document.querySelector('.hero__dust');
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  const N = 38;
  let w, h, dpr, parts = [];

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.offsetWidth; h = canvas.offsetHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const spawn = (initial) => ({
    x: Math.random() * w,
    y: initial ? Math.random() * h : h + 10,
    r: Math.random() * 1.4 + 0.4,
    vy: -(Math.random() * 0.18 + 0.05),
    vx: (Math.random() - 0.5) * 0.08,
    a: Math.random() * 0.35 + 0.08,
    t: Math.random() * Math.PI * 2,
    ts: Math.random() * 0.01 + 0.004,
  });

  resize();
  parts = Array.from({ length: N }, () => spawn(true));

  const tick = (_, dt) => {
    const f = Math.min(dt / 16.7, 3);
    ctx.clearRect(0, 0, w, h);
    for (const p of parts) {
      p.t += p.ts * f;
      p.x += (p.vx + Math.sin(p.t) * 0.06) * f;
      p.y += p.vy * f;
      if (p.y < -10) Object.assign(p, spawn(false));
      const alpha = p.a * (0.6 + 0.4 * Math.sin(p.t * 2));
      ctx.beginPath();
      ctx.fillStyle = `rgba(241, 215, 154, ${alpha})`;
      ctx.shadowColor = 'rgba(241, 215, 154, .6)';
      ctx.shadowBlur = 6;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  let running = false;
  const start = () => { if (!running) { running = true; gsap.ticker.add(tick); } };
  const stop = () => { running = false; gsap.ticker.remove(tick); };
  const st = ScrollTrigger.create({ trigger: '.hero', start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? start() : stop()) });
  if (st.isActive) start();
  window.addEventListener('resize', resize);

  return () => { stop(); st.kill(); window.removeEventListener('resize', resize); ctx.clearRect(0, 0, w, h); };
}
