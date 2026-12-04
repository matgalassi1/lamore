// Ponto único de importação do GSAP e plugins (todos gratuitos desde a 3.13).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: 'expo.out', duration: 1.2 });

export { gsap, ScrollTrigger, SplitText };
