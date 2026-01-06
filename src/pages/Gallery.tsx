import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import GalleryHero from '../components/gallery/GalleryHero';
import GalleryGrid from '../components/gallery/GalleryGrid';
import GalleryVideos from '../components/gallery/GalleryVideos';
import GalleryCTA from '../components/gallery/GalleryCTA';
import SEOHelmet from '../components/SEOHelmet';

const Gallery: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEOHelmet 
        title="Project Gallery" 
        description="Explore DEK Studio's portfolio of MEP projects through our gallery of completed and ongoing projects across Maldives, Seychelles, Kenya, and Sri Lanka."
        canonicalUrl="https://golden-heliotrope-bf261e.netlify.app/gallery"
        keywords="MEP projects gallery, MEP construction photos, MEP installation images, construction portfolio, MEP project showcase"
      />
      <Navbar />
      <GalleryHero />
      <GalleryGrid />
      <GalleryVideos />
      <GalleryCTA />
      <Footer />
    </div>
  );
};

export default Gallery;