import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuoteLeft } from '@fortawesome/free-solid-svg-icons';
import { Container, Row, Col } from 'react-bootstrap';
import Skeleton from 'react-loading-skeleton';
import GlitchTitle from '../GlitchTitle';
import './Testimonials.css';

const Testimonials: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1600);
  }, []);

  const caseStudies = [
    {
      id: 1,
      name: 'TechNova Rebrand',
      role: 'Cinematic Promo + Digital Strategy',
      metrics: 'Sales increased by 200%',
      text: 'By combining a high-end cinematic brand video with our predictive marketing algorithms, TechNova saw unprecedented growth in Q3.',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 2,
      name: 'StartupX App Launch',
      role: 'App Development + SEO Campaign',
      metrics: '100K+ Downloads in 30 Days',
      text: 'Our smart ecosystem handled the heavy lifting. We built the native app and executed a flawless data-driven launch strategy.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 3,
      name: 'Elena Eco-Brand',
      role: 'E-commerce + Content Production',
      metrics: '350% ROI on Ad Spend',
      text: 'From product photography to the final checkout flow, our integrated approach made Elena the fastest growing eco-brand this year.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=150&q=80'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, type: 'spring' as const } }
  };

  return (
    <section className="testimonials-section section" id="testimonials">
      <Container>
        <div className="text-center mb-5 pb-3">
          <GlitchTitle text="Our Impact" className="mb-3" />
          <p className="text-secondary mx-auto" style={{ maxWidth: '600px' }}>
            Real metrics. Real growth. See how our integrated approach of production and smart marketing creates explosive results.
          </p>
        </div>
        
        {loading ? (
          <Row className="g-4 row-cols-1 row-cols-md-2 row-cols-lg-3 mt-4">
            {[1, 2, 3].map((n) => (
              <Col key={n}>
                <div className={`testimonial-card glass-panel ${n === 2 ? 'card-offset' : ''}`}>
                  <Skeleton height={20} count={3} baseColor="#001f3f" highlightColor="#007BFF" className="mb-4" />
                  <div className="client-info">
                    <Skeleton circle height={60} width={60} baseColor="#001f3f" highlightColor="#007BFF" />
                    <div style={{ flex: 1 }}>
                      <Skeleton height={20} width="60%" baseColor="#001f3f" highlightColor="#007BFF" />
                      <Skeleton height={15} width="40%" baseColor="#001f3f" highlightColor="#007BFF" />
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        ) : (
          <motion.div 
            className="row g-4 row-cols-1 row-cols-md-2 row-cols-lg-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {caseStudies.map((study) => (
              <Col key={study.id}>
                <motion.div className="testimonial-card glass-panel h-100" variants={cardVariants}>
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div className="client-info">
                      <img src={study.image} alt={study.name} className="client-img" />
                      <div>
                        <h4>{study.name}</h4>
                        <p className="role">{study.role}</p>
                      </div>
                    </div>
                    <FontAwesomeIcon icon={faQuoteLeft} className="quote-icon-small" />
                  </div>
                  
                  <div className="metrics-box mb-3 p-2 rounded" style={{ background: 'rgba(0, 123, 255, 0.1)', border: '1px solid rgba(0, 123, 255, 0.3)' }}>
                    <span className="text-primary font-monospace fw-bold">{study.metrics}</span>
                  </div>
                  
                  <p className="testimonial-text">{study.text}</p>
                </motion.div>
              </Col>
            ))}
          </motion.div>
        )}
      </Container>
    </section>
  );
};

export default Testimonials;
