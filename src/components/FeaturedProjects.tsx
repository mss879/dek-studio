import React, { useRef, useEffect, useState } from 'react';
import { ShimmerButton } from './ui/shimmer-button';
import { ArrowRight } from 'lucide-react';
import PreloadLink from './PreloadLink';
import Lightbox from './ui/Lightbox';

const FeaturedProjects: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === heroRef.current) {
              entry.target.classList.add('animate-in');
            } else if (entry.target === projectsRef.current) {
              entry.target.classList.add('animate-in');
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) observer.observe(heroRef.current);
    if (projectsRef.current) observer.observe(projectsRef.current);

    return () => observer.disconnect();
  }, []);

  const openLightbox = (images: string[], startIndex: number = 0) => {
    setGalleryImages(images);
    setCurrentImageIndex(startIndex);
    setLightboxOpen(true);
  };

  const projects = [
    {
      title: "Ritz Carlton, Fari Islands",
      location: "Maldives",
      description: "Main MEP contractor for this luxury resort, providing comprehensive mechanical, electrical, and plumbing solutions.",
      image: "/Ritz Carlton.jpg",
      gallery: ["/Ritz Carlton.jpg", "/Ritz Carlton1.jpg"]
    },
    {
      title: "Amari Havodda Resort",
      location: "Maldives",
      description: "Complete MEP solutions for this stunning getaway, ensuring comfort and sustainability in a tropical paradise.",
      image: "/Amari Havodda.jpg",
      gallery: ["/Amari Havodda.jpg", "/Amari Havodda1.jpg"]
    },
    {
      title: "Artisanal Fisheries Harbor",
      location: "Seychelles",
      description: "MEP expertise in this commercial hub, providing essential infrastructure for local industry.",
      image: "/Fisheries Harbor.jpeg",
      gallery: ["/Fisheries Harbor.jpeg", "/Fisheries Harbor1.jpg"]
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white"></div>
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-gray-100 to-transparent"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Hero Project - Split Layout */}
        <div 
          ref={heroRef} 
          className="flex flex-col lg:flex-row mb-24 gap-12 opacity-0 translate-y-10 transition-all duration-1000"
        >
          <div className="w-full lg:w-1/2 relative">
            <div 
              className="overflow-hidden rounded-2xl shadow-2xl h-full cursor-pointer"
              onClick={() => openLightbox(["/Alila Resort.jpeg", "/Alila Resort1.jpeg"])}  
            >
              <img 
                src="/Alila Resort.jpeg" 
                alt="Modern resort interior" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                loading="eager"
              />
              {/* Zoom indicator */}
              <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md opacity-0 hover:opacity-100 transition-opacity duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>
          </div>
          
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <div className="inline-block mb-4 opacity-75">
              <div className="flex items-center space-x-2">
                <div className="w-12 h-0.5 bg-blue-600"></div>
                <span className="text-blue-600 font-medium text-sm uppercase tracking-wider">Our Portfolio</span>
              </div>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
              Take a look at our<br /> recent projects
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Explore our diverse portfolio of MEP projects, showcasing our commitment to excellence in mechanical, electrical, and plumbing services. From luxury resorts to commercial buildings, our innovative solutions and meticulous craftsmanship ensure every project meets the highest standards of quality and sustainability.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <PreloadLink 
                to="/projects" 
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-base font-medium bg-gray-100 text-gray-800 hover:bg-gray-200 transition-colors border border-gray-200 shadow-sm group"
              >
                <span className="flex items-center">
                  Browse portfolio
                  <svg className="w-4 h-4 ml-2 transition-transform duration-300 transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </span>
              </PreloadLink>
            </div>
            
            <div className="mt-12">
              <p className="text-gray-600 mb-4 font-medium">Follow our work on:</p>
              <div className="flex space-x-6">
                <a href="https://www.facebook.com/profile.php?id=100063909611478" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-gray-500 hover:text-blue-600 transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" aria-label="Instagram" className="text-gray-500 hover:text-pink-600 transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="https://www.linkedin.com/company/dek-studio-pvt-ltd/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-500 hover:text-blue-700 transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Additional Project Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div 
            className="overflow-hidden rounded-xl shadow-lg group relative cursor-pointer"
            onClick={() => openLightbox(["/Northolme.jpg", "/Northolme1.jpg"])}
          >
            <img 
              src="/Northolme.jpg" 
              alt="Northolme Resort" 
              className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <h3 className="text-white text-xl font-bold">Northolme Resort</h3>
              <p className="text-gray-200 text-sm">Seychelles</p>
            </div>
            {/* Zoom indicator */}
            <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
              </svg>
            </div>
          </div>
          <div 
            className="overflow-hidden rounded-xl shadow-lg group relative cursor-pointer"
            onClick={() => openLightbox(["/Fari Campus .jpg", "/Fari Campus 1.jpg"])}
          >
            <img 
              src="/Fari Campus .jpg" 
              alt="Fari Campus" 
              className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <h3 className="text-white text-xl font-bold">Fari Campus</h3>
              <p className="text-gray-200 text-sm">Maldives</p>
            </div>
            {/* Zoom indicator */}
            <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
              </svg>
            </div>
          </div>
        </div>
        
        {/* Featured Projects Grid */}
        <div className="mb-16">
          <div 
            ref={projectsRef} 
            className="opacity-0 translate-y-10 transition-all duration-1000"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
              <div>
                <div className="inline-block mb-4 opacity-75">
                  <div className="flex items-center space-x-2">
                    <div className="w-12 h-0.5 bg-blue-600"></div>
                    <span className="text-blue-600 font-medium text-sm uppercase tracking-wider">Featured Work</span>
                  </div>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
                <p className="text-lg text-gray-600 max-w-2xl">
                  Our portfolio showcases our commitment to excellence and innovation in MEP solutions across diverse sectors and locations.
                </p>
              </div>
              <PreloadLink to="/projects" className="mt-6 md:mt-0 inline-flex items-center text-blue-600 font-medium hover:text-blue-800 group">
                View all projects
                <ArrowRight className="ml-1 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </PreloadLink>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:translate-y-[-8px] group"
                >
                  <div 
                    className="h-64 overflow-hidden relative cursor-pointer"
                    onClick={() => openLightbox(project.gallery)}
                  >
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    {/* Zoom indicator */}
                    <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                    </div>
                  </div>
                  <div className="p-6 bg-white relative">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 opacity-0 group-hover:opacity-30 rounded-full -mt-12 -mr-12 transition-opacity duration-500"></div>
                    
                    <div className="flex items-center mb-3">
                      <span className="text-sm py-1 px-3 bg-blue-50 text-blue-700 font-medium rounded-full">{project.location}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">{project.title}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{project.description}</p>
                    <PreloadLink to="/projects" className="text-blue-600 font-medium hover:text-blue-800 inline-flex items-center group">
                      <span className="relative">
                        View project
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
                      </span>
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </PreloadLink>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <ShimmerButton 
            background="rgba(37, 99, 235, 1)" 
            shimmerColor="#ffffff" 
            className="font-medium relative overflow-hidden group"
            onClick={() => window.location.href = '/projects'}
          >
            <span className="whitespace-pre-wrap text-center text-base font-medium leading-none tracking-tight text-white flex items-center relative z-10">
              Explore Our Projects
              <ArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-1 h-5 w-5" />
            </span>
          </ShimmerButton>
        </div>
      </div>

      {/* Lightbox component */}
      <Lightbox 
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={galleryImages}
        currentIndex={currentImageIndex}
        setCurrentIndex={setCurrentImageIndex}
      />
    </section>
  );
};

export default FeaturedProjects;