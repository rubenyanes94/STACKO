// Instancia compartida de Lenis (scroll suave) para que ScrollManager y el menú móvil puedan controlarla.
let instance = null;
export const setLenis = (lenis) => {
  instance = lenis;
};
export const getLenis = () => instance;
