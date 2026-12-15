import React from 'react';
import { Container } from 'react-bootstrap';
import { useCopy } from '../hooks/useCopy';
import Reveal from './Reveal.jsx';
import SplitWords from './SplitWords.jsx';

const Process = () => {
  const { t } = useCopy();

  return (
    <section className="section section-soft">
      <Container>
        <div className="eyebrow">{t('process.eyebrow')}</div>
        <SplitWords className="heading-stk mb-5" text={t('process.title')} />
        <div className="process-grid">
          {t('process.steps').map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.08}>
              <div className="process-step">
                <div className="process-number">0{idx + 1}</div>
                <h3 className="process-title">{item.title}</h3>
                <p className="text-muted-stk mb-0">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Process;
