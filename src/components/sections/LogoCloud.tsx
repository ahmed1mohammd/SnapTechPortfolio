import React from 'react';
import { Container } from 'react-bootstrap';
import './LogoCloud.css';

const LogoCloud: React.FC = () => {
  const logos = [
    "Google", "Microsoft", "Amazon", "Tesla", "Apple", "Meta", "Netflix", "Spotify"
  ];

  return (
    <section className="logo-cloud-section section">
      <Container fluid className="px-0">
        <div className="marquee-container">
          <div className="marquee-track">
            {/* Duplicate array for seamless looping */}
            {[...logos, ...logos, ...logos].map((logo, index) => (
              <div key={index} className="logo-item glass-panel">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default LogoCloud;
