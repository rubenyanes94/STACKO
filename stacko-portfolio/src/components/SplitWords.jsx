import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

/**
 * Titular que se revela palabra por palabra (máscara + desplazamiento), al estilo de los sitios de estudio.
 * `parts`: [{ text, className }] para resaltar tramos (p. ej. la palabra en serif cursiva).
 * El texto completo va en aria-label; las palabras sueltas se ocultan al lector de pantalla.
 */
const SplitWords = ({ as = 'h2', parts, text, className = '', delay = 0, onLoad = false }) => {
  const Tag = as;
  const ref = useRef(null);
  const segments = parts || [{ text }];
  const signature = segments.map((segment) => segment.text).join('|');

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('.wi'),
        { yPercent: 115, y: 0 },
        {
          yPercent: 0,
          y: 0,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.055,
          delay,
          scrollTrigger: onLoad ? undefined : { trigger: el, start: 'top 90%', once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [signature, delay, onLoad]);

  return (
    <Tag ref={ref} className={`split ${className}`} aria-label={segments.map((segment) => segment.text).join('').trim()}>
      {segments.map((segment, segIdx) =>
        segment.text
          .split(/\s+/)
          .filter(Boolean)
          .map((word, idx) => (
            <React.Fragment key={`${segIdx}-${idx}`}>
              <span className="w" aria-hidden="true">
                <span className={`wi ${segment.className || ''}`}>{word}</span>
              </span>{' '}
            </React.Fragment>
          ))
      )}
    </Tag>
  );
};

export default SplitWords;
