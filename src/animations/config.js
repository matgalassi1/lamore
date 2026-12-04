// Linguagem de motion do L'amore: lenta, como tecido caindo.
// Proibido: bounce, elastic, back exagerado.
export const EASE = {
  in: 'expo.out',      // entradas / revelações
  micro: 'power3.out', // micro-interações
  curtain: 'expo.inOut', // cortinas / transições
};

export const DUR = {
  micro: 0.4,   // 0,3 – 0,5s
  reveal: 1.2,  // 0,9 – 1,4s
  hero: 1.6,    // até 1,8s por etapa
};

export const STAGGER = 0.09; // 0,06 – 0,12s

export const TRIGGER = { start: 'top 80%', once: true };

export const MQ = {
  desktop: '(min-width: 769px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 768px) and (prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
};
