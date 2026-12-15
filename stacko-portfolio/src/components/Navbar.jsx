import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { useCopy } from '../hooks/useCopy';
import LanguageToggle from './LanguageToggle.jsx';
import { getLenis } from '../lib/lenis';

// `page`: página propia (NavLink marca la activa). `section`: ancla dentro de la home.
const links = [
  { page: 'projects', key: 'nav.work' },
  { page: 'agents', key: 'nav.agents' },
  { section: 'services', key: 'nav.services' },
  { section: 'about', key: 'nav.about' },
];

const Navbar = () => {
  const { t, to, section } = useCopy();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

  // Cierra el menú móvil al navegar
  useEffect(() => setMenuOpen(false), [pathname, hash]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    // Lenis intercepta la rueda del ratón: se pausa mientras el menú está abierto
    const lenis = getLenis();
    if (lenis) (menuOpen ? lenis.stop() : lenis.start());
    return () => {
      document.body.style.overflow = '';
      getLenis()?.start();
    };
  }, [menuOpen]);

  const renderLinks = () =>
    links.map((link) => {
      const LinkComponent = link.page ? NavLink : Link;
      return (
        <LinkComponent key={link.key} to={link.page ? to(link.page) : section(link.section)} className="nav-link-stk">
          {t(link.key)}
        </LinkComponent>
      );
    });

  return (
    <>
      <nav className="nav-stk fixed-top d-flex align-items-center">
        <div className="container d-flex align-items-center justify-content-between">
          <Link to={to('home')} className="brand" aria-label="STACKO home">
            STACKO<span className="brand-dot" aria-hidden="true" />
          </Link>

          <div className="d-none d-lg-flex align-items-center gap-4">
            {renderLinks()}
            <LanguageToggle />
            <Link to={section('contact')} className="btn-stk py-2 px-3">
              {t('nav.cta')}
            </Link>
          </div>

          <div className="d-flex d-lg-none align-items-center gap-2">
            <LanguageToggle />
            <button
              type="button"
              className="btn border-0 p-2"
              style={{ color: 'var(--text)' }}
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              aria-expanded={menuOpen}
            >
              <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} size="lg" />
            </button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div className="nav-mobile d-lg-none d-flex flex-column gap-4" data-lenis-prevent>
          {renderLinks()}
          <div className="pt-4 mt-2 d-flex flex-column gap-4" style={{ borderTop: '1px solid var(--border)' }}>
            <Link to={section('contact')} className="btn-stk">
              {t('nav.cta')}
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
