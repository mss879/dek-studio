import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ContactHero from '../components/contact/ContactHero';
import ContactInfo from '../components/contact/ContactInfo';
import ContactForm from '../components/contact/ContactForm';
import ContactMap from '../components/contact/ContactMap';
import ContactCTA from '../components/contact/ContactCTA';
import SEOHelmet from '../components/SEOHelmet';

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEOHelmet 
        title="Contact Us" 
        description="Get in touch with DEK Studio to discuss your MEP project requirements. Contact our team in Sri Lanka, Maldives, Seychelles, or Kenya for expert MEP solutions."
        canonicalUrl="https://golden-heliotrope-bf261e.netlify.app/contact"
        keywords="contact MEP company, MEP consultation, MEP quote, MEP project inquiry, MEP services contact"
      />
      <Navbar />
      <ContactHero />
      <ContactInfo />
      <ContactForm />
      <ContactMap />
      <ContactCTA />
      <Footer />
    </div>
  );
};

export default Contact;