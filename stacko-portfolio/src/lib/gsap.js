import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Solo en el navegador: el prerender (Node) importa estos módulos pero nunca los ejecuta.
if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export { gsap, ScrollTrigger };
