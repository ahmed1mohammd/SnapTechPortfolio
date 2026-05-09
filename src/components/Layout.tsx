import React, { useEffect, useState } from 'react';
// @ts-ignore
import Lenis from 'lenis';
import CustomCursor from './CustomCursor';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../ThemeContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoon, faSun, faGlobe } from '@fortawesome/free-solid-svg-icons';
import { faFacebookF, faXTwitter, faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import { Container, Nav } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import MatrixBackground from './MatrixBackground';
import './Layout.css';

const Path = (props: any) => (
  <motion.path
    fill="transparent"
    strokeWidth="3"
    stroke={props.stroke || "currentColor"}
    strokeLinecap="round"
    {...props}
  />
);

const MenuToggle = ({ toggle, isOpen, theme }: { toggle: () => void, isOpen: boolean, theme: string }) => (
  <button onClick={toggle} className="custom-toggler border-0 shadow-none bg-transparent d-md-none" aria-label="Toggle Menu">
    <svg width="24" height="24" viewBox="0 0 23 23">
      <Path
        stroke={theme === 'dark' ? '#fff' : '#000'}
        animate={isOpen ? "open" : "closed"}
        initial={false}
        variants={{
          closed: { d: "M 2 2.5 L 20 2.5" },
          open: { d: "M 3 16.5 L 17 2.5" }
        }}
      />
      <Path
        stroke={theme === 'dark' ? '#fff' : '#000'}
        d="M 2 9.423 L 20 9.423"
        animate={isOpen ? "open" : "closed"}
        initial={false}
        variants={{
          closed: { opacity: 1 },
          open: { opacity: 0 }
        }}
        transition={{ duration: 0.1 }}
      />
      <Path
        stroke={theme === 'dark' ? '#fff' : '#000'}
        animate={isOpen ? "open" : "closed"}
        initial={false}
        variants={{
          closed: { d: "M 2 16.346 L 20 16.346" },
          open: { d: "M 3 2.5 L 17 16.346" }
        }}
      />
    </svg>
  </button>
);

const menuVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      staggerChildren: 0.1
    }
  },
  exit: { opacity: 0, y: -20, transition: { duration: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { i18n, t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    // Lenis Smooth Scroll Setup
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // RTL/LTR setup based on language
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';

    // Handle scroll for navbar
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      lenis.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [i18n.language]);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'ar' : 'en');
  };

  const closeMenu = () => setExpanded(false);

  return (
    <>
      <MatrixBackground />
      <CustomCursor />
      
      {/* Backdrop */}
      <AnimatePresence>
        {expanded && (
          <motion.div 
            className="menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMenu}
          />
        )}
      </AnimatePresence>

      <header className={`header ${isScrolled || expanded ? 'scrolled glass-panel' : ''}`}>
        <Container className="header-content d-flex justify-content-between align-items-center">
          <a href="#home" className="logo" onClick={closeMenu}>
            <h2>SnapTech<span className="accent">.</span></h2>
          </a>
          
          <MenuToggle toggle={() => setExpanded(!expanded)} isOpen={expanded} theme={theme} />

          {/* Desktop Nav */}
          <nav className="nav-links d-none d-md-flex gap-4">
            <a href="#about">{t('nav.about')}</a>
            <a href="#services">{t('nav.services')}</a>
            <a href="#portfolio">{t('nav.portfolio')}</a>
            <a href="#contact">{t('nav.contact')}</a>
          </nav>
          
          <div className="controls d-none d-md-flex gap-3">
            <button onClick={toggleLanguage} className="icon-btn" aria-label="Toggle Language">
              <FontAwesomeIcon icon={faGlobe} size="lg" />
            </button>
            <button onClick={toggleTheme} className="icon-btn" aria-label="Toggle Theme">
              {theme === 'light' ? <FontAwesomeIcon icon={faMoon} size="lg" /> : <FontAwesomeIcon icon={faSun} size="lg" />}
            </button>
          </div>
        </Container>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {expanded && (
            <Container className="d-md-none position-relative">
              <motion.div 
                className="mobile-menu-collapse"
                variants={menuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <Nav className="flex-column text-center mobile-nav-links">
                  <motion.div variants={itemVariants}>
                    <Nav.Link href="#about" onClick={closeMenu} className="mobile-link">{t('nav.about')}</Nav.Link>
                  </motion.div>
                  <motion.div variants={itemVariants}>
                    <Nav.Link href="#services" onClick={closeMenu} className="mobile-link">{t('nav.services')}</Nav.Link>
                  </motion.div>
                  <motion.div variants={itemVariants}>
                    <Nav.Link href="#portfolio" onClick={closeMenu} className="mobile-link">{t('nav.portfolio')}</Nav.Link>
                  </motion.div>
                  <motion.div variants={itemVariants}>
                    <Nav.Link href="#contact" onClick={closeMenu} className="mobile-link">{t('nav.contact')}</Nav.Link>
                  </motion.div>
                </Nav>
                
                <motion.div variants={itemVariants} className="controls d-flex gap-4 justify-content-center mt-4 pt-3 border-top-mobile">
                  <button onClick={toggleLanguage} className="icon-btn" aria-label="Toggle Language">
                    <FontAwesomeIcon icon={faGlobe} size="lg" />
                  </button>
                  <button onClick={toggleTheme} className="icon-btn" aria-label="Toggle Theme">
                    {theme === 'light' ? <FontAwesomeIcon icon={faMoon} size="lg" /> : <FontAwesomeIcon icon={faSun} size="lg" />}
                  </button>
                </motion.div>
              </motion.div>
            </Container>
          )}
        </AnimatePresence>
      </header>

      <main>{children}</main>

      <footer className="footer pt-5 pb-4 mt-5">
        <Container>
          <div className="footer-top row g-5 mb-5">
            <div className="col-lg-4 col-md-6">
              <a href="#home" className="logo mb-3 d-inline-block">
                <h2>SnapTech<span className="accent">.</span></h2>
              </a>
              <p className="text-secondary pe-lg-4">
                {t('hero.subheadline') || "Empowering your brand with cutting-edge web experiences. We build digital products that drive growth and innovation."}
              </p>
              <div className="social-links d-flex gap-3 mt-4">
                <a href="#" className="social-circle"><FontAwesomeIcon icon={faFacebookF} /></a>
                <a href="#" className="social-circle"><FontAwesomeIcon icon={faXTwitter} /></a>
                <a href="#" className="social-circle"><FontAwesomeIcon icon={faInstagram} /></a>
                <a href="#" className="social-circle"><FontAwesomeIcon icon={faLinkedinIn} /></a>
              </div>
            </div>

            <div className="col-lg-2 col-md-6">
              <h5 className="footer-title mb-4">Company</h5>
              <ul className="footer-links list-unstyled">
                <li><a href="#about">{t('nav.about')}</a></li>
                <li><a href="#services">{t('nav.services')}</a></li>
                <li><a href="#portfolio">{t('nav.portfolio')}</a></li>
                <li><a href="#contact">{t('nav.contact')}</a></li>
              </ul>
            </div>

            <div className="col-lg-2 col-md-6">
              <h5 className="footer-title mb-4">Legal</h5>
              <ul className="footer-links list-unstyled">
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Cookie Policy</a></li>
              </ul>
            </div>

            <div className="col-lg-4 col-md-6">
              <h5 className="footer-title mb-4">Subscribe to Newsletter</h5>
              <p className="text-secondary mb-4">Get the latest insights on tech and digital transformation.</p>
              <div className="newsletter-form">
                <input type="email" placeholder="Email address" className="form-control glass-input" />
                <button className="btn-primary mt-3 w-100">Subscribe</button>
              </div>
            </div>
          </div>

          <div className="footer-bottom border-top border-secondary border-opacity-25 pt-4 d-flex flex-column flex-md-row justify-content-between align-items-center">
            <p className="mb-0 text-secondary">&copy; {new Date().getFullYear()} SnapTech Digital Solutions. All rights reserved.</p>
            <p className="mb-0 text-secondary mt-2 mt-md-0">Designed with <span className="accent">♥</span> for the future.</p>
          </div>
        </Container>
      </footer>
    </>
  );
};

export default Layout;
