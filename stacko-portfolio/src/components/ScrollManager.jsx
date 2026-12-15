import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getLenis } from '../lib/lenis';

// BrowserRouter no hace scroll solo: sube al cambiar de página y baja a la sección si hay #hash.
// Si Lenis está activo se desplaza con él; si no (movimiento reducido), con el scroll nativo.
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const lenis = getLenis();
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        if (lenis) lenis.scrollTo(target, { offset: -76 });
        else target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

export default ScrollManager;
