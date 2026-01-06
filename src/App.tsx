import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import StatsSection from './components/StatsSection';
import FeaturedProjects from './components/FeaturedProjects';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';
import AboutUs from './pages/AboutUs';
import Gallery from './pages/Gallery';
import Projects from './pages/Projects';
import Services from './pages/Services';
import Contact from './pages/Contact';
import SEOHelmet from './components/SEOHelmet';
import { preloadPages } from './lib/preload';
import ScrollToTop from './components/ScrollToTop';

function App() {
  // Preload all page components when the app loads
  useEffect(() => {
    // Create hidden iframes to preload routes
    const preloadRoutes = () => {
      const routes = ['/about', '/gallery', '/projects', '/services', '/contact'];
      preloadPages(routes);
    };
    
    // Wait for the main page to load before preloading other routes
    window.addEventListener('load', preloadRoutes);
    
    return () => {
      window.removeEventListener('load', preloadRoutes);
    };
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-white">
        <Routes>
          <Route path="/about" element={<AboutUs />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/" element={
            <>
              <SEOHelmet 
                title="Leading Electro-Mechanical Construction Service Provider" 
                description="DEK Studio (Pvt) Ltd is a client-oriented contracting company specializing in integrated Mechanical, Electrical, and Plumbing (MEP) services across Maldives, Seychelles, Kenya, and Sri Lanka."
                canonicalUrl="https://golden-heliotrope-bf261e.netlify.app/"
                keywords="MEP services, mechanical engineering, electrical engineering, plumbing services, construction, Maldives, Seychelles, Kenya, Sri Lanka"
              />
              <Navbar />
              <main>
                <HeroSection />
                <ServicesSection />
                <StatsSection />
                <FeaturedProjects />
                <ContactCTA />
              </main>
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;