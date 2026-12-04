// Hero: entrada (arco + linhas + "sim" + filete + ramo) e scroll (parallax + fade do texto)
import { gsap, SplitText } from './gsap.js';
import { EASE, DUR } from '../animations/config.js';
import { prepDraw } from '../animations/draw.js';

let introPlayed = false;

function archPath(svg, el) {
  const w = el.offsetWidth;
  const h = el.offsetHeight;
  const r = w / 2;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.setAttribute('width', w);
  svg.setAttribute('height', h);
  svg.querySelector('path').setAttribute('d', `M0.5 ${h} V${r} A${r - 0.5} ${r - 0.5} 0 0 1 ${w - 0.5} ${r} V${h}`);
}

export function initHero({ ready, mobile }) {
  const hero = document.querySelector('.hero');
  if (!hero) return () => {};
  const arch = hero.querySelector('.hero__arch');
  const frame = arch.querySelector('.arch-frame');
  const media = arch.querySelector('.arch__media');
  const img = media.querySelector('img, .img-ph');
  const title = hero.querySelector('[data-hero="title"]');
  const ramo = hero.querySelector('[data-hero="ramo"]');
  const fades = hero.querySelectorAll('[data-hero="fade"]');

  // Filete do arco desenhado em SVG (substitui o ::after)
  arch.classList.add('has-svg-frame');
  archPath(frame, arch);
  const ro = new ResizeObserver(() => {
    archPath(frame, arch);
    if (introPlayed) gsap.set(frame.querySelector('path'), { strokeDasharray: 'none', strokeDashoffset: 0 });
  });
  ro.observe(arch);

  gsap.set([arch, title, ramo, ...fades], { visibility: 'visible' });
  // O "sim" começa escondido pela máscara; o SplitText copia o estilo para o clone
  const HIDDEN = 'inset(-30% 100% -40% -10%)';
  const SHOWN = 'inset(-30% -10% -40% -10%)';
  if (!introPlayed) gsap.set(title.querySelector('.hero__sim'), { clipPath: HIDDEN });
  const split = SplitText.create(title, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
  const sim = title.querySelector('.hero__sim');
  const framePaths = prepDraw(frame);
  const ramoPaths = prepDraw(ramo);

  // Com o preloader ativo, a foto e o título ficam pintados por baixo da cortina
  // (bom para o LCP); os estados iniciais só são aplicados quando o hero começa.
  const ir = !document.querySelector('.preloader');
  const tl = gsap.timeline({
    paused: true,
    onComplete() {
      introPlayed = true;
      split.revert();
      gsap.set(title.querySelector('.hero__sim'), { clipPath: 'none' });
      gsap.set(framePaths, { strokeDasharray: 'none' });
    },
  });
  tl.fromTo(media, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: DUR.hero, ease: EASE.in, immediateRender: ir }, 0)
    .fromTo(img, { scale: 1.25 }, { scale: 1, duration: DUR.hero, ease: EASE.in, immediateRender: ir }, 0)
    .from(split.lines, { yPercent: 110, duration: 1.4, ease: EASE.in, stagger: 0.12, immediateRender: ir }, 0.15)
    .fromTo(sim, { clipPath: HIDDEN }, { clipPath: SHOWN, duration: 1.3, ease: 'power2.inOut' }, 0.55)
    .to(framePaths, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' }, 0.5)
    .to(ramoPaths, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.08 }, 0.9)
    .fromTo(fades, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 1.2, ease: EASE.in, stagger: 0.12 }, 0.45);

  if (introPlayed) tl.progress(1);
  else ready.then(() => tl.play());

  // Scroll: parallax na imagem e o texto sobe e some levemente
  const k = mobile ? 0.5 : 1;
  gsap.to(arch, { yPercent: -12 * k, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 1 } });
  gsap.to('[data-hero-text]', { y: -90 * k, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 1 } });

  return () => { ro.disconnect(); arch.classList.remove('has-svg-frame'); };
}

/** Reduced-motion: só mostra tudo com um fade curto. */
export function heroReduced() {
  gsap.to('.hero [data-hero]', { autoAlpha: 1, duration: 0.3 });
}

/** Celular: entrada leve (fade-up em sequência), sem SplitText, traços ou parallax. */
export function heroSimple({ ready }) {
  const items = gsap.utils.toArray('.hero [data-hero]');
  const tl = gsap.timeline({ paused: true, onComplete: () => { introPlayed = true; } })
    .fromTo(items, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out', stagger: 0.08 });
  if (introPlayed) tl.progress(1);
  else ready.then(() => tl.play());
  return () => {};
}
