import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { useCopy } from '../hooks/useCopy';
import { services } from '../data/services';
import Reveal from './Reveal.jsx';
import SplitWords from './SplitWords.jsx';

// Cada fila lleva a la landing de su servicio (enlazado interno: clave para el SEO de esas páginas).
const Services = () => {
  const { t, to } = useCopy();
  const [titleLine1, titleLine2] = t('services.title');

  return (
    <section id="services" className="section">
      <Container>
        <div className="section-head">
          <div>
            <div className="eyebrow">{t('services.eyebrow')}</div>
            <SplitWords
              className="heading-stk mb-0"
              parts={[{ text: titleLine1 }, { text: titleLine2, className: 'serif-accent' }]}
            />
          </div>
          <p className="text-muted-stk mb-0 section-head-text">{t('services.text')}</p>
        </div>

        <div className="service-list">
          {services.map((service, idx) => (
            <Reveal key={service.id} delay={(idx % 3) * 0.05}>
              <Link to={to(service.page.name, service.page.params)} className="service-row">
                <span className="service-num font-mono">{String(idx + 1).padStart(2, '0')}</span>
                <span className="service-main">
                  <span className="service-title">{t(`services.items.${service.id}.title`)}</span>
                  <span className="service-text">{t(`services.items.${service.id}.text`)}</span>
                </span>
                <span className="service-go" aria-label={t('services.more')}>
                  <FontAwesomeIcon icon={faArrowRight} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Services;
