import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faInstagram, faLinkedinIn, faXTwitter, faTiktok, faSnapchat, faYoutube, faGoogle } from '@fortawesome/free-brands-svg-icons';
import { faChartLine, faVideo, faCode } from '@fortawesome/free-solid-svg-icons';
import { Container, Row, Col } from 'react-bootstrap';
import Skeleton from 'react-loading-skeleton';
import './HeroSection.css';

interface HeroData {
  headline: string;
  subheadline: string;
}

const HeroSection: React.FC = () => {
  const { t } = useTranslation();
  const [data, setData] = useState<HeroData | null>(null);
  const [loading, setLoading] = useState(true);

  // Mock API Fetch
  useEffect(() => {
    const fetchData = async () => {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      setData({
        headline: t('hero.headline'),
        subheadline: t('hero.subheadline')
      });
      setLoading(false);
    };
    fetchData();
  }, [t]);

  const socialIcons = [
    { id: 1, icon: faFacebookF, color: '#1877F2' },
    { id: 2, icon: faInstagram, color: '#E4405F' },
    { id: 3, icon: faLinkedinIn, color: '#0A66C2' },
    { id: 4, icon: faXTwitter, color: 'var(--text-primary)' }, 
    { id: 5, icon: faTiktok, color: 'var(--text-primary)' },
    { id: 6, icon: faSnapchat, color: '#FFD700', filter: 'drop-shadow(0px 1px 3px rgba(0,0,0,0.4))' },
    { id: 7, icon: faYoutube, color: '#FF0000' },
    { id: 8, icon: faGoogle, color: '#DB4437' }
  ];

  return (
    <section className="hero-section section" id="home">
      <Container>
        <Row className="align-items-center g-5">
          <Col lg={6} className="text-center text-lg-start hero-content">
            {loading ? (
              <Skeleton height={60} width="80%" baseColor="#001f3f" highlightColor="#007BFF" className="mb-4" />
            ) : (
              <motion.h1 
                className="hero-headline"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                {data?.headline}
              </motion.h1>
            )}
            
            {loading ? (
              <Skeleton height={20} count={2} width="60%" baseColor="#001f3f" highlightColor="#007BFF" className="mb-5" />
            ) : (
              <motion.p 
                className="hero-subheadline text-secondary"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                {data?.subheadline}
              </motion.p>
            )}
            
            <motion.div 
              className="hero-cta justify-content-center justify-content-lg-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <a href="#portfolio" className="btn-primary">{t('nav.portfolio')}</a>
              <a href="#contact" className="btn-secondary">{t('nav.contact')}</a>
            </motion.div>

            {/* Mobile Only: Small Feature Tags Below Buttons */}
            <motion.div 
              className="d-flex flex-wrap gap-2 mt-4 d-lg-none justify-content-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="mobile-feature-box">
                <FontAwesomeIcon icon={faChartLine} /> Marketing
              </div>
              <div className="mobile-feature-box">
                <FontAwesomeIcon icon={faVideo} /> Production
              </div>
              <div className="mobile-feature-box">
                <FontAwesomeIcon icon={faCode} /> Development
              </div>
            </motion.div>
          </Col>

          <Col lg={6} className="d-flex justify-content-center">
            <div className="hero-visual">
              <div className="orbit-container">
                {/* Glowing Gravitational Path */}
                <div className="orbit-ring ring-1"></div>
                <div className="orbit-ring ring-2"></div>

                <motion.div 
                  className="main-image-container"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1 }}
                >
                  {loading ? (
                    <Skeleton circle height={240} width={240} baseColor="#001f3f" highlightColor="#007BFF" />
                  ) : (
                    <>
                      <div className="main-image-wrapper">
                        <img src="/hero_portrait.png" alt="Professional Portrait" className="main-image" />
                        <div className="scanner-laser"></div>
                      </div>
                      
                      {/* Floating Feature Boxes */}
                      <div className="floating-feature-box box-marketing glass-panel">
                        <FontAwesomeIcon icon={faChartLine} className="feature-box-icon" />
                        <div>
                          <strong>Marketing</strong>
                          <span className="d-block text-secondary small">Data-Driven</span>
                        </div>
                      </div>
                      
                      <div className="floating-feature-box box-production glass-panel">
                        <FontAwesomeIcon icon={faVideo} className="feature-box-icon" />
                        <div>
                          <strong>Production</strong>
                          <span className="d-block text-secondary small">Cinematic</span>
                        </div>
                      </div>

                      <div className="scan-data scan-1">MKT_ALG: RUNNING</div>
                      <div className="scan-data scan-2">PROD_SYNC: 99.8%</div>
                      <div className="scan-data scan-3">SYS: OPTIMAL</div>
                    </>
                  )}
                </motion.div>

                {/* Orbiting Icons */}
                {!loading && socialIcons.map((item, index) => {
                  const angle = (index * 360) / socialIcons.length;
                  return (
                    <div
                      key={item.id}
                      className="orbit-icon glass-panel"
                      style={{ 
                        '--start-angle': `${angle}deg`, 
                        color: item.color,
                        filter: item.filter || 'none'
                      } as React.CSSProperties}
                    >
                      <FontAwesomeIcon icon={item.icon} size="lg" />
                    </div>
                  );
                })}

                {/* Floating Cards */}
                {!loading && (
                  <>
                    <motion.div 
                      className="floating-card card-revenue glass-panel"
                      animate={{ y: [0, -10, 0] }}
                      transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                    >
                      <h4>+150%</h4>
                      <p>{t('hero.revenue')}</p>
                    </motion.div>
                    
                    <motion.div 
                      className="floating-card card-clients glass-panel"
                      animate={{ y: [0, 10, 0] }}
                      transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    >
                      <h4>4.9/5</h4>
                      <p>{t('hero.clients')}</p>
                    </motion.div>
                  </>
                )}
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HeroSection;
