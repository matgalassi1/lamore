// Preloader: “ateliê” se escreve, L'AMORE sobe letra por letra com shimmer dourado,
// BY MANU BARBOSA fecha o tracking e o painel abre como cortina.
// Só na primeira visita da sessão. Resolve a promessa quando a cortina começa a abrir.
import { gsap } from './gsap.js';
import { EASE } from '../animations/config.js';

const KEY = 'lamore-intro';
const fontsReady = (ms = 1500) => Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, ms))]);

export function runPreloader({ lenis }) {
  const html = document.documentElement;
  const pre = document.querySelector('.preloader');
  const skip = !pre || !html.classList.contains('motion') || html.classList.contains('intro-seen');
  if (skip) { pre?.remove(); return Promise.resolve(); }

  return new Promise(async (resolve) => {
    lenis?.stop();
    html.style.overflow = 'hidden';
    window.scrollTo(0, 0);
    await fontsReady();

    const script = pre.querySelector('.preloader__script');
    const name = pre.querySelector('.preloader__name');
    const chars = [...name.children];
    const by = pre.querySelector('.preloader__by');
    const mark = pre.querySelector('.preloader__mark');
    const [top, bottom] = pre.querySelectorAll('.preloader__half');

    // Gradiente contínuo atravessando as letras separadas
    const W = name.offsetWidth;
    name.style.setProperty('--w', `${W * 2.2}px`);
    chars.forEach((c) => c.style.setProperty('--off', `${c.offsetLeft}px`));

    const short = matchMedia('(max-width: 768px)').matches;
    const tl = gsap.timeline({
      onComplete() {
        pre.remove();
        html.style.overflow = '';
        lenis?.start();
        try { sessionStorage.setItem(KEY, '1'); } catch {}
      },
    });

    if (short) {
      // Celular: a marca aparece num fade e a cortina abre (~1,6s no total)
      tl.from(mark, { autoAlpha: 0, y: 12, duration: 0.6, ease: 'power2.out' })
        .to(mark, { autoAlpha: 0, duration: 0.35, ease: 'power2.in' }, 0.95)
        .to(top, { yPercent: -100, duration: 0.8, ease: EASE.curtain }, 1.0)
        .to(bottom, { yPercent: 100, duration: 0.8, ease: EASE.curtain }, 1.0)
        .call(resolve, null, 1.15);
      return;
    }

    tl.fromTo(script, { clipPath: 'inset(-30% 100% -40% -10%)' }, { clipPath: 'inset(-30% -10% -40% -10%)', duration: 1.1, ease: 'power2.inOut' })
      .from(chars, { yPercent: 115, duration: 1.1, ease: EASE.in, stagger: 0.06 }, 0.3)
      .fromTo(by, { letterSpacing: '0.6em', autoAlpha: 0 }, { letterSpacing: '0.32em', autoAlpha: 1, duration: 1.2, ease: EASE.in }, 0.75)
      .fromTo(name, { '--shift': '0px' }, { '--shift': `${-W * 1.2}px`, duration: 1.1, ease: 'power2.inOut' }, 1.0)
      .to(mark, { autoAlpha: 0, y: -24, duration: 0.5, ease: 'power2.in' }, 2.15)
      .to(top, { yPercent: -100, duration: 1.1, ease: EASE.curtain }, 2.3)
      .to(bottom, { yPercent: 100, duration: 1.1, ease: EASE.curtain }, 2.3)
      .call(resolve, null, 2.55);
  });
}
