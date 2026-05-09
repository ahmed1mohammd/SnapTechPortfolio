import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container, Row, Col } from 'react-bootstrap';
import Skeleton from 'react-loading-skeleton';
import GlitchTitle from '../GlitchTitle';
import './Portfolio.css';

const categories = ['All', 'Digital Strategy', 'Cinematic Production', 'Photography', 'AI & Smart Solutions'];

const allProjects = [
  { id: 1, title: 'Urban Photography', category: 'Photography', img: 'https://images.unsplash.com/photo-1511406361295-0a1ff814c0ce?auto=format&fit=crop&w=600&q=80', specs: { iso: '800', fstop: 'f/1.4', fps: 'RAW' } },
  { id: 2, title: 'Neural Ad Platform', category: 'Digital Strategy', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80', specs: { iso: 'DATA', fstop: 'ALG', fps: '99.9%' } },
  { id: 3, title: 'Brand Story Promo', category: 'Cinematic Production', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80', specs: { iso: '400', fstop: 'f/2.8', fps: '60fps' } },
  { id: 4, title: 'Predictive Ecosystem', category: 'AI & Smart Solutions', img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80', specs: { iso: 'NODE', fstop: 'SYS', fps: 'SYNC' } },
  { id: 5, title: 'Portrait Series', category: 'Photography', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80', specs: { iso: '100', fstop: 'f/1.8', fps: 'RAW' } },
  { id: 6, title: 'Tech Event Coverage', category: 'Cinematic Production', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80', specs: { iso: '1600', fstop: 'f/4', fps: '120fps' } }
];

const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [projects, setProjects] = useState(allProjects);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1400);
  }, []);

  useEffect(() => {
    if (activeCategory === 'All') {
      setProjects(allProjects);
    } else {
      setProjects(allProjects.filter(p => p.category === activeCategory));
    }
  }, [activeCategory]);

  return (
    <section className="portfolio-section section" id="portfolio">
      <Container>
        <GlitchTitle text="Our Creations" />
        
        <div className="filter-buttons">
          {categories.map((cat) => (
            <button 
              key={cat} 
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <Row className="g-4 row-cols-1 row-cols-md-2 row-cols-lg-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <Col key={n}>
                <div className="portfolio-item glass-panel" style={{ height: '250px' }}>
                  <Skeleton height="100%" baseColor="#001f3f" highlightColor="#007BFF" />
                </div>
              </Col>
            ))}
          </Row>
        ) : (
          <motion.div layout className="row g-4 row-cols-1 row-cols-md-2 row-cols-lg-3">
            <AnimatePresence>
              {projects.map((project) => (
                <Col key={project.id} as={motion.div}
                  layout
                  initial={{ opacity: 0, scale: 0.9, filter: 'blur(5px) hue-rotate(90deg)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px) hue-rotate(0deg)' }}
                  exit={{ opacity: 0, scale: 0.9, filter: 'blur(5px) hue-rotate(-90deg)' }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="portfolio-item glass-panel viewfinder-container">
                    <div className="portfolio-img-wrapper">
                      <img src={project.img} alt={project.title} loading="lazy" />
                      
                      {/* Viewfinder Corners */}
                      <div className="vf-corner vf-tl"></div>
                      <div className="vf-corner vf-tr"></div>
                      <div className="vf-corner vf-bl"></div>
                      <div className="vf-corner vf-br"></div>
                      
                      {/* Camera Focus Grid */}
                      <div className="focus-grid"></div>
                      
                      {/* Tech Specs Overlay */}
                      <div className="tech-specs-overlay">
                        <span className="spec-item">ISO:{project.specs.iso}</span>
                        <span className="spec-item">F:{project.specs.fstop}</span>
                        <span className="spec-item">R:{project.specs.fps}</span>
                      </div>
                      
                      <div className="portfolio-overlay">
                        <h3 className="glitch-text">{project.title}</h3>
                        <p>{project.category}</p>
                      </div>
                    </div>
                  </div>
                </Col>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </Container>
    </section>
  );
};

export default Portfolio;
