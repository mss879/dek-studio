import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ServicesHero from '../components/services/ServicesHero';
import ServicesIntro from '../components/services/ServicesIntro';
import MechanicalServices from '../components/services/MechanicalServices';
import ElectricalServices from '../components/services/ElectricalServices';
import PlumbingServices from '../components/services/PlumbingServices';
import FireProtectionServices from '../components/services/FireProtectionServices';
import SpecializedServices from '../components/services/SpecializedServices';
import Capabilities from '../components/services/Capabilities';
import ServicesCTA from '../components/services/ServicesCTA';
import SEOHelmet from '../components/SEOHelmet';

const Services: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEOHelmet 
        title="Our Services" 
        description="Comprehensive MEP solutions including mechanical, electrical, plumbing, and fire protection services tailored to meet the unique requirements of your project."
        canonicalUrl="https://golden-heliotrope-bf261e.netlify.app/services"
        keywords="MEP services, mechanical engineering, electrical engineering, plumbing services, fire protection, HVAC, building services, specialized engineering, aluminum fabrication, steel fabrication"
      />
      <Navbar />
      <ServicesHero />
      <ServicesIntro />
      <MechanicalServices />
      <ElectricalServices />
      <PlumbingServices />
      <FireProtectionServices />
      <SpecializedServices />
      <Capabilities />
      <ServicesCTA />
      <Footer />
    </div>
  );
};

export default Services;