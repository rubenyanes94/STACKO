import { useLanguage } from '../context/language';

/**
 * Atajo para los textos del sitio:
 *   t('hero.title')       → texto en el idioma activo
 *   to('projects')        → URL de la página en el idioma activo (/proyectos o /en/projects)
 *   section('contact')    → ancla de la home en el idioma activo (/#contact o /en#contact)
 */
export const useCopy = () => {
  const { lang, t, to } = useLanguage();

  return {
    t,
    to,
    section: (id) => `${to('home')}#${id}`,
    lang,
  };
};
