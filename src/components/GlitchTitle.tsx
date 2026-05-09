import React, { useState, useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

interface GlitchTitleProps {
  text: string;
  className?: string;
}

const GlitchTitle: React.FC<GlitchTitleProps> = ({ text, className }) => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    if (isInView) {
      setIsGlitching(true);
      controls.start('visible');
      // Stop glitching after 800ms
      setTimeout(() => setIsGlitching(false), 800);
    }
  }, [controls, isInView]);

  return (
    <motion.h2
      ref={ref}
      className={`title ${className || ''}`}
      data-text={text}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, filter: 'blur(10px)' },
        visible: { opacity: 1, filter: 'blur(0px)', transition: { duration: 0.5 } }
      }}
      style={{ position: 'relative' }}
    >
      {text}
      {isGlitching && (
        <>
          <span 
            aria-hidden="true" 
            style={{ 
              position: 'absolute', top: 0, left: '-2px', color: '#0ff', zIndex: -1, 
              clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)', animation: 'glitch 0.2s infinite' 
            }}>
            {text}
          </span>
          <span 
            aria-hidden="true" 
            style={{ 
              position: 'absolute', top: 0, left: '2px', color: '#f0f', zIndex: -2, 
              clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)', animation: 'glitch 0.3s infinite reverse' 
            }}>
            {text}
          </span>
        </>
      )}
    </motion.h2>
  );
};

export default GlitchTitle;
