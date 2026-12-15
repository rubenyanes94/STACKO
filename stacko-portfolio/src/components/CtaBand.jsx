import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { useCopy } from '../hooks/useCopy';
import { whatsappLink } from '../data/site';
import SplitWords from './SplitWords.jsx';
import Magnetic from './Magnetic.jsx';

// Bloque de cierre reutilizable: toda página termina invitando a contactar.
const CtaBand = ({ title }) => {
  const { t, section } = useCopy();

  return (
    <section className="cta-band">
      <Container>
        <SplitWords className="cta-title" text={title || t('cta.title')} />
        <div className="cta-row">
          <p className="mb-0 cta-text">{t('cta.text')}</p>
          <div className="d-flex flex-wrap gap-3">
            <Magnetic>
              <Link to={section('contact')} className="btn-stk">
                {t('cta.primary')} <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </Magnetic>
            <a href={whatsappLink(t('site.whatsappMessage'))} target="_blank" rel="noopener noreferrer" className="btn-stk-outline">
              <FontAwesomeIcon icon={faWhatsapp} /> WhatsApp
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CtaBand;
