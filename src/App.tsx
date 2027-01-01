import React, { useEffect, useCallback, useRef, useState, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import StatsSection from './components/StatsSection';
import FeaturedProjects from './components/FeaturedProjects';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import SEOHelmet from './components/SEOHelmet';
import ScrollToTop from './components/ScrollToTop';

const AboutUs = React.lazy(() => import('./pages/AboutUs'));
const Gallery = React.lazy(() => import('./pages/Gallery'));
const Projects = React.lazy(() => import('./pages/Projects'));
const Services = React.lazy(() => import('./pages/Services'));
const Careers = React.lazy(() => import('./pages/Careers'));
const Contact = React.lazy(() => import('./pages/Contact'));
const Admin = React.lazy(() => import('./pages/Admin'));

function App() {
  const [isHeroLoading, setIsHeroLoading] = useState(true);
  const heroLoadStartRef = useRef<number>(typeof performance !== 'undefined' ? performance.now() : Date.now());
  const hideLoaderTimeoutRef = useRef<number | null>(null);

  const handleHeroLoaded = useCallback(() => {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const elapsedMs = now - heroLoadStartRef.current;
    const minMs = 1000;
    const remainingMs = Math.max(0, minMs - elapsedMs);

    if (hideLoaderTimeoutRef.current) {
      window.clearTimeout(hideLoaderTimeoutRef.current);
    }

    hideLoaderTimeoutRef.current = window.setTimeout(() => {
      setIsHeroLoading(false);
      hideLoaderTimeoutRef.current = null;
    }, remainingMs);
  }, []);

  useEffect(() => {
    return () => {
      if (hideLoaderTimeoutRef.current) {
        window.clearTimeout(hideLoaderTimeoutRef.current);
      }
    };
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-white">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/about" element={<AboutUs />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/services" element={<Services />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin/*" element={<Admin />} />
            <Route path="/" element={
              <>
                <SEOHelmet 
                  title="Leading Electro-Mechanical Construction Service Provider" 
                  description="DEK Studio (Pvt) Ltd is a client-oriented contracting company specializing in integrated Mechanical, Electrical, and Plumbing (MEP) services across Maldives, Seychelles, Kenya, and Sri Lanka."
                  canonicalUrl="https://dek-studio.com/"
                  keywords="MEP services, mechanical engineering, electrical engineering, plumbing services, construction, Maldives, Seychelles, Kenya, Sri Lanka"
                />
                <LoadingScreen visible={isHeroLoading} />
                <Navbar />
                <main>
                  <HeroSection onLoaded={handleHeroLoaded} />
                  <ServicesSection />
                  <StatsSection />
                  <FeaturedProjects />
                  <ContactCTA />
                </main>
                <Footer />
              </>
            } />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;