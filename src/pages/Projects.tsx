import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectsHero from '../components/projects/ProjectsHero';
import ProjectsIntro from '../components/projects/ProjectsIntro';
import CompletedProjects from '../components/projects/CompletedProjects';
import ProjectsCTA from '../components/projects/ProjectsCTA';
import SEOHelmet from '../components/SEOHelmet';

const Projects: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEOHelmet 
        title="Our Projects" 
        description="Discover DEK Studio's portfolio of completed and ongoing MEP projects across Maldives, Seychelles, Kenya, and Sri Lanka, showcasing our expertise in diverse sectors."
        canonicalUrl="https://golden-heliotrope-bf261e.netlify.app/projects"
        keywords="MEP projects, hotel MEP, resort MEP, commercial MEP, residential MEP, completed projects, ongoing projects"
      />
      <Navbar />
      <ProjectsHero />
      <ProjectsIntro />
      <CompletedProjects />
      <ProjectsCTA />
      <Footer />
    </div>
  );
};

export default Projects;