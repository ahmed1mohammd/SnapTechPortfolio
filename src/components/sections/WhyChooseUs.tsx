import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRocket, faLightbulb, faPalette, faNetworkWired } from '@fortawesome/free-solid-svg-icons';
import { Container, Row, Col } from 'react-bootstrap';
import Skeleton from 'react-loading-skeleton';
import GlitchTitle from '../GlitchTitle';
import './WhyChooseUs.css';

const WhyChooseUs: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock API Fetch
    setTimeout(() => setLoading(false), 1200);
  }, []);

  const cards = [
    { id: 1, icon: faRocket, title: 'Speed & Scale', desc: 'Lightning-fast delivery optimized for high performance.' },
    { id: 2, icon: faLightbulb, title: 'Innovation', desc: 'Next-gen smart solutions that redefine industries.' },
    { id: 3, icon: faPalette, title: 'Creativity', desc: 'Cinematic production & high-end visual aesthetics.' },
    { id: 4, icon: faNetworkWired, title: 'Connectivity', desc: 'Seamlessly linking marketing, tech, and media.' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="why-choose-us-section section" id="about">
      <div className="bg-elements">
        <motion.div className="bg-element el-1" animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} />
        <motion.div className="bg-element el-2" animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: 'linear' }} />
      </div>
      <Container>
        <GlitchTitle text="Why Our Ecosystem?" />
        
        {loading ? (
          <Row className="g-4 row-cols-1 row-cols-md-2 row-cols-lg-3 mt-4">
            {[1, 2, 3].map((n) => (
              <Col key={n}>
                <div className="feature-card glass-panel h-100">
                  <Skeleton circle height={80} width={80} baseColor="#001f3f" highlightColor="#007BFF" className="mb-4" />
                  <Skeleton height={28} width="60%" baseColor="#001f3f" highlightColor="#007BFF" className="mb-3" />
                  <Skeleton count={2} baseColor="#001f3f" highlightColor="#007BFF" />
                </div>
              </Col>
            ))}
          </Row>
        ) : (
          <motion.div 
            className="row g-4 row-cols-1 row-cols-md-2 row-cols-lg-3 mt-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {cards.map((card) => (
              <Col key={card.id}>
                <motion.div className="feature-card glass-panel h-100" variants={cardVariants}>
                  <div className="icon-wrapper">
                    <FontAwesomeIcon icon={card.icon} size="2x" className="feature-icon" />
                  </div>
                  <h3>{card.title}</h3>
                  <p className="text-secondary">{card.desc}</p>
                </motion.div>
              </Col>
            ))}
          </motion.div>
        )}
      </Container>
    </section>
  );
};

export default WhyChooseUs;
