import React, { useEffect, useState } from 'react';
import { MapPin, Clock } from 'lucide-react';
import ProjectImageHover from './ProjectImageHover';
import Lightbox from '../ui/Lightbox';
import { fetchOngoingProjects, type OngoingProject } from '../../lib/projects';

/**
 * Fallback shown only when the backend has no ongoing projects (e.g. Supabase
 * not configured, or the seed migration not yet applied). Once the project is
 * seeded in the database, the backend copy — whose progress is editable from
 * the Supabase dashboard — supersedes this.
 */
const FALLBACK_ONGOING: OngoingProject[] = [
  {
    id: 'fallback-reethi-villas-ph2',
    title: 'One and Only Reethi Rah - Villas (Phase II)',
    location: 'Villas (Phase II)',
    country: 'Maldives',
    images: [
      '/One and Only Reethi Rah - Villas (Phase II) - 3%25/WhatsApp Image 2025-12-20 at 4.43.22 PM (1).jpeg',
    ],
    progress: 3,
  },
];

const OngoingProjects: React.FC = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [projects, setProjects] = useState<OngoingProject[]>(FALLBACK_ONGOING);

  useEffect(() => {
    let active = true;
    fetchOngoingProjects().then((backend) => {
      if (!active) return;
      // Backend projects (with editable progress) supersede the fallback.
      if (backend.length > 0) setProjects(backend);
    });
    return () => {
      active = false;
    };
  }, []);

  const openLightbox = (images: string[], startIndex: number = 0) => {
    setGalleryImages(images);
    setCurrentImageIndex(startIndex);
    setLightboxOpen(true);
  };

  if (projects.length === 0) return null;

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Ongoing Projects</h2>
          <p className="text-lg text-gray-600 max-w-3xl">
            Our current projects demonstrate our continued commitment to delivering exceptional MEP solutions across multiple countries.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-lg overflow-hidden shadow-lg border border-gray-100 transition-transform duration-300 hover:shadow-xl hover:-translate-y-1">
              <div 
                className="relative h-48 overflow-hidden group cursor-pointer"
                onClick={() => openLightbox(project.images)}
              >
                <ProjectImageHover 
                  mainImage={project.images[0]} 
                  hoverImage={project.images[1] || project.images[0]} 
                  alt={project.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="flex items-center mb-2">
                    <MapPin className="h-4 w-4 text-white mr-1" />
                    <span className="text-sm text-white font-medium">{project.country}</span>
                  </div>
                </div>
                
                {/* Zoom indicator */}
                <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-3">{project.location}</p>
                <div className="flex items-center mb-4">
                  <Clock className="h-4 w-4 text-blue-600 mr-2" />
                  <span className="text-sm text-gray-600">In Progress</span>
                </div>
                
                <div className="mb-2 flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">Progress</span>
                  <span className="text-sm font-medium text-blue-600">{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="relative bg-blue-600 h-2.5 rounded-full"
                    style={{ width: `${project.progress}%` }}
                  >
                    {/* Moving stripes animation */}
                    <div className="absolute inset-0 overflow-hidden">
                      <div 
                        className="absolute top-0 left-0 right-0 bottom-0 animate-stripes"
                        style={{
                          backgroundImage: `repeating-linear-gradient(
                            -45deg,
                            rgba(255, 255, 255, 0.2),
                            rgba(255, 255, 255, 0.2) 10px,
                            transparent 10px,
                            transparent 20px
                          )`,
                          backgroundSize: '28px 28px',
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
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

export default OngoingProjects;