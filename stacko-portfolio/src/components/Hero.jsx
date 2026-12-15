import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { useCopy } from '../hooks/useCopy';
import { projects } from '../data/projects';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import SplitWords from './SplitWords.jsx';
import Magnetic from './Magnetic.jsx';

const Hero = () => {
  const { t, lang, to, section } = useCopy();
  const [titleStart, titleAccent, titleEnd] = t('hero.title');
  const statLabels = t('hero.stats');
  const root = useRef(null);
  // Solo cuentan los proyectos con URL pública: "en producción" no puede incluir los que aún no la tienen.
  const liveCount = projects.filter((project) => project.links.live).length;
  const stats = [`${liveCount}+`, '24/7', t('hero.statDays'), 'ES · EN'];

  // Entrada escalonada del resto del hero (el titular se anima solo en SplitWords).
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.hero-fade', { opacity: 0, y: 24, duration: 1, ease: 'power3.out', stagger: 0.12, delay: 0.5 });
      gsap.to('.hero-title-wrap', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={root}>
      <Container className="hero-inner">
        <div className="hero-fade eyebrow">{t('hero.eyebrow')}</div>

        <div className="hero-title-wrap">
          <SplitWords
            as="h1"
            className="hero-title"
            onLoad
            delay={0.15}
            parts={[
              { text: titleStart },
              { text: titleAccent, className: 'serif-accent' },
              { text: titleEnd },
            ]}
            key={lang}
          />
        </div>

        <div className="hero-bottom">
          <p className="hero-fade lead-stk mb-0">{t('hero.lead')}</p>
          <div className="hero-fade hero-actions">
            <Magnetic>
              <Link to={section('contact')} className="btn-stk">
                {t('hero.primary')} <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </Magnetic>
            <Link to={to('projects')} className="link-arrow">
              {t('hero.secondary')} <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>
        </div>

        <div className="hero-fade stat-strip">
          {stats.map((value, idx) => (
            <div key={statLabels[idx]} className="stat">
              <div className="stat-value">{value}</div>
              <div className="stat-label">{statLabels[idx]}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Hero;
