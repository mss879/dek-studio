import React, { useState } from 'react';
import Lightbox from '../ui/Lightbox';

interface ProjectImageHoverProps {
  mainImage: string;
  hoverImage: string;
  alt: string;
}

const ProjectImageHover: React.FC<ProjectImageHoverProps> = ({ 
  mainImage, 
  hoverImage, 
  alt 
}) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = [mainImage, hoverImage];

  return (
    <>
      <div 
        className="relative w-full h-full overflow-hidden cursor-pointer"
        onClick={() => setLightboxOpen(true)}
      >
        {/* Main Image */}
        <img 
          src={mainImage} 
          alt={alt} 
          className="w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
          loading="lazy"
        />
        {/* Hover Image */}
        <img 
          src={hoverImage} 
          alt={`${alt} - hover`} 
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 opacity-0 group-hover:opacity-100"
          loading="lazy"
        />
        
        {/* Zoom indicator */}
        <div className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-sm rounded-full p-1.5 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
          </svg>
        </div>
      </div>

      {/* Lightbox component */}
      <Lightbox 
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={images}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
      />
    </>
  );
};

export default ProjectImageHover;