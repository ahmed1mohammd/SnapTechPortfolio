import { ThemeProvider } from './ThemeContext';
import Layout from './components/Layout';
import HeroSection from './components/sections/HeroSection';
import LogoCloud from './components/sections/LogoCloud';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Services from './components/sections/Services';
import Portfolio from './components/sections/Portfolio';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';

function App() {
  return (
    <ThemeProvider>
      <Layout>
        <HeroSection />
        <div className="circuit-divider" />
        <LogoCloud />
        <div className="circuit-divider" />
        <WhyChooseUs />
        <div className="circuit-divider" />
        <Services />
        <div className="circuit-divider" />
        <Portfolio />
        <div className="circuit-divider" />
        <Testimonials />
        <div className="circuit-divider" />
        <Contact />
      </Layout>
    </ThemeProvider>
  );
}

export default App;
