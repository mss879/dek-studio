import React, { useState } from 'react';
import Lightbox from '../ui/Lightbox';

const GalleryVideos: React.FC = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Image thumbnails for the video section
  const videoThumbnails = [
    "/fire service.jpg",
    "/mechanical service.jpg",
    "/plumbing service.jpg",
    "/electrical service.jpg",
    "/Specialized Engineering Services.jpg"
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Project Videos</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Watch our project highlights and see our MEP solutions in action.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg overflow-hidden shadow-lg">
            <div className="aspect-w-16 aspect-h-9 h-64">
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/Ew0Fasl464U?si=aYS15Vz5X7bZs3MN" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
              ></iframe>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Fuel Tank Installation</h3>
            
            </div>
          </div>

          <div className="bg-white rounded-lg overflow-hidden shadow-lg">
            <div className="aspect-w-16 aspect-h-9 h-64">
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/FN2H6Zuujdg?si=HxhT66v30tK7k5Rr" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
              ></iframe>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2"> MEP services for Industrial Laundries</h3>
              
            </div>
          </div>

          <div className="bg-white rounded-lg overflow-hidden shadow-lg">
            <div className="aspect-w-16 aspect-h-9 h-64">
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/8AMDgyMHIXA?si=_xuVXqS9yWkxyi5C" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
              ></iframe>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Light Installations</h3>
              
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div className="bg-white rounded-lg overflow-hidden shadow-lg">
            <div className="aspect-w-16 aspect-h-9 h-64">
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/Ez4YVU8CHso?si=iIAWOeD-g-Mo7DOC" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
              ></iframe>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Power Generation Systems</h3>
             
            </div>
          </div>

          <div className="bg-white rounded-lg overflow-hidden shadow-lg">
            <div className="aspect-w-16 aspect-h-9 h-64">
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/mtDbNJdjqUY?si=0vlTgHRDg3O6IylD" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
              ></iframe>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">RO Plants and Potable Water Storage Systems</h3>
             
            </div>
          </div>
        </div>
        
        
        
        <div className="mt-12 text-center">
          <p className="text-gray-600 italic">
            Subscribe to our channel for more project videos and updates.
          </p>
        </div>
      </div>

      {/* Lightbox component */}
      <Lightbox 
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={videoThumbnails}
        currentIndex={currentImageIndex}
        setCurrentIndex={setCurrentImageIndex}
      />
    </section>
  );
};

export default GalleryVideos;