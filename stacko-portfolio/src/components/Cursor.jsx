import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

// Cursor propio (solo escritorio con ratón): punto que crece sobre enlaces y botones.
const Cursor = () => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return undefined;

    document.documentElement.classList.add('has-cursor');
    const moveX = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const moveY = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (event) => {
      moveX(event.clientX);
      moveY(event.clientY);
      el.classList.add('is-on');
      const hot = event.target.closest?.('a, button, summary, [role="button"], input, select, textarea, .project-card');
      el.classList.toggle('is-hot', Boolean(hot));
    };
    const onLeave = () => el.classList.remove('is-on');

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return <div ref={ref} className="cursor" aria-hidden="true"><span /></div>;
};

export default Cursor;
