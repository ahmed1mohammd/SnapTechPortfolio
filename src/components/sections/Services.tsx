import React, { useState, useEffect } from 'react';
import Tilt from 'react-parallax-tilt';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCode, faMobileScreen, faArrowTrendUp, faShieldHalved } from '@fortawesome/free-solid-svg-icons';
import { Container, Row, Col } from 'react-bootstrap';
import Skeleton from 'react-loading-skeleton';
import GlitchTitle from '../GlitchTitle';
import './Services.css';

const Services: React.FC = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1300);
  }, []);

  const services = [
    { id: 1, titleKey: 'services.web', icon: faCode, desc: 'Cutting-edge web platforms built for speed and scale.' },
    { id: 2, titleKey: 'services.mobile', icon: faMobileScreen, desc: 'Native and cross-platform mobile experiences.' },
    { id: 3, titleKey: 'services.marketing', icon: faArrowTrendUp, desc: 'Data-driven marketing to skyrocket your growth.' },
    { id: 4, titleKey: 'services.security', icon: faShieldHalved, desc: 'Robust security audits and compliance solutions.' }
  ];

  return (
    <section className="services-section section" id="services">
      <Container>
        <GlitchTitle text={t('services.title')} />
        
        {loading ? (
          <Row className="g-4 row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 mt-4">
            {[1, 2, 3, 4].map((n) => (
              <Col key={n}>
                <div className="service-card glass-panel h-100">
                  <Skeleton circle height={80} width={80} baseColor="#001f3f" highlightColor="#007BFF" className="mb-4" />
                  <Skeleton height={28} width="70%" baseColor="#001f3f" highlightColor="#007BFF" className="mb-3" />
                  <Skeleton count={2} baseColor="#001f3f" highlightColor="#007BFF" />
                </div>
              </Col>
            ))}
          </Row>
        ) : (
          <Row className="g-4 row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 mt-4">
            {services.map((service) => (
              <Col key={service.id}>
                <Tilt
                  tiltMaxAngleX={15}
                  tiltMaxAngleY={15}
                  scale={1.05}
                  transitionSpeed={2500}
                  className="tilt-wrapper h-100"
                >
                  <div className="service-card glass-panel h-100">
                    <div className="service-icon position-relative">
                      {/* Animated Chart Background */}
                      <svg className="animated-chart" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path className="chart-line" d="M0 80 Q 25 50, 50 70 T 100 20" fill="none" stroke="var(--accent-blue)" strokeWidth="3" />
                        <path className="chart-fill" d="M0 80 Q 25 50, 50 70 T 100 20 L 100 100 L 0 100 Z" fill="rgba(0, 123, 255, 0.1)" />
                      </svg>
                      
                      <div className="tech-node top-left"></div>
                      <div className="tech-node top-right"></div>
                      <div className="tech-node bottom-left"></div>
                      <div className="tech-node bottom-right"></div>
                      <FontAwesomeIcon icon={service.icon} size="2x" className="main-icon" />
                    </div>
                    <h3>{t(service.titleKey, service.titleKey.split('.')[1])}</h3>
                    <p className="text-secondary">{service.desc}</p>
                  </div>
                </Tilt>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </section>
  );
};

export default Services;
