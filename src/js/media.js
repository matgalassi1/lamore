// Imagens: fallback para placeholder se um arquivo sumir e refresh do
// ScrollTrigger quando fontes e imagens terminam de carregar.
import { ScrollTrigger } from './gsap.js';

export function initMediaFallbacks() {
  document.querySelectorAll('.pic img').forEach((img) => {
    img.addEventListener('error', () => {
      const pic = img.closest('.pic');
      const name = (img.currentSrc || img.src).split('/').pop().replace(/-\d+\.\w+$/, '.jpg');
      const ph = document.createElement('div');
      ph.className = `img-ph ${pic.className.replace('pic', '').trim()}`;
      ph.setAttribute('role', 'img');
      ph.setAttribute('aria-label', img.alt);
      ph.innerHTML = `<span>${name}</span>`;
      pic.replaceWith(ph);
    }, { once: true });
  });
}

export function refreshWhenReady() {
  let queued = false;
  const refresh = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; ScrollTrigger.refresh(); });
  };

  document.fonts?.ready.then(refresh);
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    if (!img.complete) img.addEventListener('load', refresh, { once: true });
  });
  window.addEventListener('load', refresh, { once: true });
}
