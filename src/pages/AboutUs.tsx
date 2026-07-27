import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AboutHero from '../components/about/AboutHero';
import JourneySection from '../components/about/JourneySection';
import VisionMissionSection from '../components/about/VisionMissionSection';
import QualityPolicySection from '../components/about/QualityPolicySection';
import CertificationsSection from '../components/about/CertificationsSection';
import DirectorsSection from '../components/about/DirectorsSection';
import TeamSection from '../components/about/TeamSection';
import AboutCTA from '../components/about/AboutCTA';
import SEOHelmet from '../components/SEOHelmet';

const AboutUs: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEOHelmet 
        title="About Us" 
        description="Learn about DEK Studio's journey, vision, and the team behind our success in the MEP industry across Maldives, Seychelles, Kenya, and Sri Lanka."
        canonicalUrl="https://dek-studio.com/about"
        keywords="MEP company, DEK Studio history, MEP team, MEP vision mission, MEP directors, MEP organization"
      />
      <Navbar />
      <AboutHero />
      <JourneySection />
      <VisionMissionSection />
      <QualityPolicySection />
      <CertificationsSection />
      <DirectorsSection />
      <TeamSection />
      <AboutCTA />
      <Footer />
    </div>
  );
};

export default AboutUs;