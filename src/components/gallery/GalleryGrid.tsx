import React, { useState, useEffect } from 'react';
import { MapPin, Clock } from 'lucide-react';
import Lightbox from '../ui/Lightbox';
import { fetchCompletedProjects, completedProjectsToGalleryImages } from '../../lib/projects';

interface GalleryImage {
  id: number | string;
  src: string;
  alt: string;
  category: string;
  project: string;
  location: string;
  completionYear?: string;
}

const GalleryGrid: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
  // Snapshot of image srcs taken when the lightbox opens, so a late backend
  // fetch (which prepends images) can't shift the image being viewed.
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  
  useEffect(() => {
    // Initialize gallery images
    setGalleryImages([
      // Original images
      {
        id: 1,
        src: '/Adaaran Resort.jpg',
        alt: 'Adaaran Resort - Maldives',
        category: 'completed',
        project: 'Adaaran Resort',
        location: 'Maldives',
        completionYear: '2014'
      },
      {
        id: 2,
        src: '/Adaaran Resort1.jpg',
        alt: 'Adaaran Resort - Maldives',
        category: 'completed',
        project: 'Adaaran Resort',
        location: 'Maldives',
        completionYear: '2014'
      },
      {
        id: 3,
        src: '/Mist.jpg',
        alt: 'Mist - Maldives',
        category: 'completed',
        project: 'Mist',
        location: 'Maldives',
        completionYear: '2014'
      },
      {
        id: 4,
        src: '/Mist1.jpg',
        alt: 'Mist - Maldives',
        category: 'completed',
        project: 'Mist',
        location: 'Maldives',
        completionYear: '2014'
      },
      {
        id: 5,
        src: '/Amari Havodda.jpg',
        alt: 'Amari Havodda - Maldives',
        category: 'completed',
        project: 'Amari Havodda Resort',
        location: 'Maldives',
        completionYear: '2015'
      },
      {
        id: 6,
        src: '/Amari Havodda1.jpg',
        alt: 'Amari Havodda - Maldives',
        category: 'completed',
        project: 'Amari Havodda Resort',
        location: 'Maldives',
        completionYear: '2015'
      },
      {
        id: 7,
        src: '/Robinson 20 Villa Extension.jpg',
        alt: 'Robinson 20 Villa Extension - Maldives',
        category: 'completed',
        project: 'Robinson 20 Villa Extension',
        location: 'Maldives',
        completionYear: '2015'
      },
      {
        id: 8,
        src: '/Robinson 20 Villa Extension1.jpg',
        alt: 'Robinson 20 Villa Extension - Maldives',
        category: 'completed',
        project: 'Robinson 20 Villa Extension',
        location: 'Maldives',
        completionYear: '2015'
      },
      {
        id: 9,
        src: '/Northolme.jpg',
        alt: 'Northolme - Seychelles',
        category: 'completed',
        project: 'Northolme',
        location: 'Seychelles',
        completionYear: '2015'
      },
      {
        id: 10,
        src: '/Northolme1.jpg',
        alt: 'Northolme - Seychelles',
        category: 'completed',
        project: 'Northolme',
        location: 'Seychelles',
        completionYear: '2015'
      },
      {
        id: 11,
        src: '/Robinson Noonu Resort.jpg',
        alt: 'Robinson Noonu Resort - Maldives',
        category: 'completed',
        project: 'Robinson Noonu Resort',
        location: 'Maldives',
        completionYear: '2017'
      },
      {
        id: 12,
        src: '/Robinson Noonu Resort1.jpg',
        alt: 'Robinson Noonu Resort - Maldives',
        category: 'completed',
        project: 'Robinson Noonu Resort',
        location: 'Maldives',
        completionYear: '2017'
      },
      {
        id: 13,
        src: '/Watergate Bolgoda.JPG',
        alt: 'Watergate Bolgoda - Sri Lanka',
        category: 'completed',
        project: 'Watergate Bolgoda',
        location: 'Sri Lanka',
        completionYear: '2016'
      },
      {
        id: 14,
        src: '/Watergate Bolgoda1.JPG',
        alt: 'Watergate Bolgoda - Sri Lanka',
        category: 'completed',
        project: 'Watergate Bolgoda',
        location: 'Sri Lanka',
        completionYear: '2016'
      },
      {
        id: 15,
        src: '/Miriandhoo Resort.JPG',
        alt: 'Miriandhoo Resort - Maldives',
        category: 'completed',
        project: 'Miriandhoo Resort',
        location: 'Maldives',
        completionYear: '2018'
      },
      {
        id: 16,
        src: '/Miriandhoo Resort1.JPG',
        alt: 'Miriandhoo Resort - Maldives',
        category: 'completed',
        project: 'Miriandhoo Resort',
        location: 'Maldives',
        completionYear: '2018'
      },
      {
        id: 17,
        src: '/Ritz Carlton.jpg',
        alt: 'Ritz Carlton - Maldives',
        category: 'completed',
        project: 'Ritz Carlton',
        location: 'Maldives',
        completionYear: '2022'
      },
      {
        id: 18,
        src: '/Ritz Carlton1.jpg',
        alt: 'Ritz Carlton - Maldives',
        category: 'completed',
        project: 'Ritz Carlton',
        location: 'Maldives',
        completionYear: '2022'
      },
      {
        id: 19,
        src: '/Fari Campus .jpg',
        alt: 'Fari Campus - Maldives',
        category: 'completed',
        project: 'Fari Campus',
        location: 'Maldives',
        completionYear: '2022'
      },
      {
        id: 20,
        src: '/Fari Campus 1.jpg',
        alt: 'Fari Campus - Maldives',
        category: 'completed',
        project: 'Fari Campus',
        location: 'Maldives',
        completionYear: '2022'
      },
      {
        id: 21,
        src: '/Alila Resort.jpeg',
        alt: 'Alila Resort - Maldives',
        category: 'completed',
        project: 'Alila Resort',
        location: 'Maldives',
        completionYear: '2022'
      },
      {
        id: 22,
        src: '/Alila Resort1.jpeg',
        alt: 'Alila Resort - Maldives',
        category: 'completed',
        project: 'Alila Resort',
        location: 'Maldives',
        completionYear: '2022'
      },
      {
        id: 23,
        src: '/Anse La Mouche.jpg',
        alt: 'Anse La Mouche - Seychelles',
        category: 'completed',
        project: 'Anse La Mouche',
        location: 'Seychelles',
        completionYear: '2024'
      },
      {
        id: 24,
        src: '/Anse La Mouche1.jpg',
        alt: 'Anse La Mouche - Seychelles',
        category: 'completed',
        project: 'Anse La Mouche',
        location: 'Seychelles',
        completionYear: '2024'
      },
      {
        id: 25,
        src: '/Palm Tree Resort Phase.jpg',
        alt: 'Palm Tree Resort Phase - Maldives',
        category: 'completed',
        project: 'Palm Tree Resort Phase',
        location: 'Maldives',
        completionYear: '2006'
      },
      {
        id: 26,
        src: '/Palm Tree Resort Phase1.jpg',
        alt: 'Palm Tree Resort Phase - Maldives',
        category: 'completed',
        project: 'Palm Tree Resort Phase',
        location: 'Maldives',
        completionYear: '2006'
      },
      {
        id: 27,
        src: '/JWM.jpeg',
        alt: 'JWM - Maldives',
        category: 'completed',
        project: 'JWM',
        location: 'Maldives'
      },
      {
        id: 28,
        src: '/JWM1.jpeg',
        alt: 'JWM - Maldives',
        category: 'completed',
        project: 'JWM',
        location: 'Maldives'
      },
      // Commercial Projects
      {
        id: 29,
        src: '/MERRYSIDE.JPG',
        alt: 'MERRYSIDE - Maldives',
        category: 'completed',
        project: 'MERRYSIDE',
        location: 'Maldives',
        completionYear: '2013'
      },
      {
        id: 30,
        src: '/MERRYSIDE1.jpg',
        alt: 'MERRYSIDE - Maldives',
        category: 'completed',
        project: 'MERRYSIDE',
        location: 'Maldives',
        completionYear: '2013'
      },
      {
        id: 31,
        src: '/Vaccine Kenya.JPG',
        alt: 'Vaccine Kenya - Kenya',
        category: 'completed',
        project: 'Vaccine Kenya',
        location: 'Kenya',
        completionYear: '2013'
      },
      {
        id: 32,
        src: '/Vaccine Kenya1.jpg',
        alt: 'Vaccine Kenya - Kenya',
        category: 'completed',
        project: 'Vaccine Kenya',
        location: 'Kenya',
        completionYear: '2013'
      },
      {
        id: 33,
        src: '/Fisheries Harbor.jpeg',
        alt: 'Fisheries Harbor - Seychelles',
        category: 'completed',
        project: 'Fisheries Harbor',
        location: 'Seychelles',
        completionYear: '2010'
      },
      {
        id: 34,
        src: '/Fisheries Harbor1.jpg',
        alt: 'Fisheries Harbor - Seychelles',
        category: 'completed',
        project: 'Fisheries Harbor',
        location: 'Seychelles',
        completionYear: '2010'
      },
      {
        id: 35,
        src: '/Airport-Maldives.jpg',
        alt: 'Airport-Maldives - Maldives',
        category: 'completed',
        project: 'Airport-Maldives',
        location: 'Maldives',
        completionYear: '2017'
      },
      {
        id: 36,
        src: '/Airport-Maldives1.jpg',
        alt: 'Airport-Maldives - Maldives',
        category: 'completed',
        project: 'Airport-Maldives',
        location: 'Maldives',
        completionYear: '2017'
      },
      {
        id: 37,
        src: '/Maniku.jpg',
        alt: 'Maniku - Sri Lanka',
        category: 'completed',
        project: 'Maniku',
        location: 'Sri Lanka',
        completionYear: '2016'
      },
      {
        id: 38,
        src: '/Maniku1.jpg',
        alt: 'Maniku - Sri Lanka',
        category: 'completed',
        project: 'Maniku',
        location: 'Sri Lanka',
        completionYear: '2016'
      },
      {
        id: 39,
        src: '/Sampath Center.png',
        alt: 'Sampath Center - Sri Lanka',
        category: 'completed',
        project: 'Sampath Center',
        location: 'Sri Lanka',
        completionYear: '2019'
      },
      {
        id: 40,
        src: '/Sampath Center1.png',
        alt: 'Sampath Center - Sri Lanka',
        category: 'completed',
        project: 'Sampath Center',
        location: 'Sri Lanka',
        completionYear: '2019'
      },
      {
        id: 41,
        src: '/Colombo University Medical Faculty.webp',
        alt: 'Colombo University Medical Faculty - Sri Lanka',
        category: 'completed',
        project: 'Colombo University Medical Faculty',
        location: 'Sri Lanka',
        completionYear: '2022'
      },
      {
        id: 42,
        src: '/Colombo University Medical Faculty1.webp',
        alt: 'Colombo University Medical Faculty - Sri Lanka',
        category: 'completed',
        project: 'Colombo University Medical Faculty',
        location: 'Sri Lanka',
        completionYear: '2022'
      },
      {
        id: 43,
        src: '/HSIFFA.jpg',
        alt: 'HSIFFA - Maldives',
        category: 'completed',
        project: 'HSIFFA',
        location: 'Maldives',
        completionYear: '2011'
      },
      // Ongoing Projects
      {
        id: 44,
        src: '/Robinson Maldives.jpeg',
        alt: 'Robinson Maldives - Maldives',
        category: 'ongoing',
        project: 'Robinson Maldives',
        location: 'Maldives'
      },
      {
        id: 45,
        src: '/Robinson Maldives1.jpeg',
        alt: 'Robinson Maldives - Maldives',
        category: 'ongoing',
        project: 'Robinson Maldives',
        location: 'Maldives'
      },
      {
        id: 46,
        src: '/Robinson Maldives2.jpeg',
        alt: 'Robinson Maldives - Maldives',
        category: 'ongoing',
        project: 'Robinson Maldives',
        location: 'Maldives'
      },
      {
        id: 47,
        src: '/W Hotel Renovations .jpeg',
        alt: 'W Hotel Renovations - Maldives',
        category: 'ongoing',
        project: 'W Hotel Renovations',
        location: 'Maldives'
      },
      {
        id: 48,
        src: '/W Hotel Renovations 1.jpeg',
        alt: 'W Hotel Renovations - Maldives',
        category: 'ongoing',
        project: 'W Hotel Renovations',
        location: 'Maldives'
      },
      {
        id: 49,
        src: '/W Hotel Renovations 2.jpeg',
        alt: 'W Hotel Renovations - Maldives',
        category: 'ongoing',
        project: 'W Hotel Renovations',
        location: 'Maldives'
      },
      {
        id: 50,
        src: '/reethi-beach-main-banner-01.webp',
        alt: 'Reethi Beach Resort Renovation - Maldives',
        category: 'ongoing',
        project: 'Reethi Beach Resort Renovation',
        location: 'Maldives'
      },
      {
        id: 51,
        src: '/reethi-beach-main-banner-03.webp',
        alt: 'Reethi Beach Resort Renovation - Maldives',
        category: 'ongoing',
        project: 'Reethi Beach Resort Renovation',
        location: 'Maldives'
      }
    ]);
  }, []);

  // Prepend backend-managed completed projects (flagged show_in_gallery) on top
  // of the hard-coded gallery. Falls back gracefully when Supabase is absent.
  useEffect(() => {
    let active = true;
    fetchCompletedProjects().then((rows) => {
      if (!active) return;
      const dbImages = completedProjectsToGalleryImages(rows);
      if (dbImages.length === 0) return;
      setGalleryImages((prev) => {
        const existing = new Set(prev.map((img) => String(img.id)));
        const fresh = dbImages.filter((img) => !existing.has(String(img.id)));
        return [...fresh, ...prev];
      });
    });
    return () => {
      active = false;
    };
  }, []);

  // Simulate loading of images
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // Handle filter change with animation
  const handleFilterChange = (filter: string) => {
    setIsLoading(true);
    setActiveFilter(filter);
    setTimeout(() => {
      setIsLoading(false);
    }, 400);
  };

  // Filter images based on active filter
  const filteredImages = activeFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(image => image.category === activeFilter);

  // Open lightbox with the clicked image. Snapshot the current filtered srcs so
  // the viewer stays stable even if the backend fetch resolves afterwards.
  const openLightbox = (index: number) => {
    setLightboxImages(filteredImages.map((img) => img.src));
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Project Gallery</h2>
            <p className="text-lg text-gray-600 max-w-2xl">
              Browse through our collection of project images showcasing our MEP expertise across various sectors.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
            <button 
              onClick={() => handleFilterChange('all')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                activeFilter === 'all' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              All Projects
            </button>
            <button 
              onClick={() => handleFilterChange('completed')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                activeFilter === 'completed' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              Completed
            </button>
            <button 
              onClick={() => handleFilterChange('ongoing')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                activeFilter === 'ongoing' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              Ongoing
            </button>
          </div>
        </div>
        
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-opacity duration-300 ${isLoading ? 'opacity-50' : 'opacity-100'}`}>
          {filteredImages.map((image, index) => (
            <div 
              key={image.id} 
              className="group relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer"
              onClick={() => openLightbox(index)}
            >
              <div className="aspect-w-16 aspect-h-9 h-64">
                <img 
                  src={image.src} 
                  alt={image.alt} 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                  fetchpriority="auto"
                  decoding="async"
                  width="400"
                  height="300"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full mb-2">
                    {image.category === 'completed' ? 'Completed' : 'Ongoing'}
                  </span>
                  <h3 className="text-white text-lg font-bold mb-1">{image.project}</h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 text-white mr-1" />
                      <p className="text-gray-300 text-sm">{image.location}</p>
                    </div>
                    {image.completionYear && (
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 text-white mr-1" />
                        <p className="text-gray-300 text-sm">{image.completionYear}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Image view indicator */}
              <div className="absolute bottom-3 right-3 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
        
        {/* Show a message if no images match the filter */}
        {filteredImages.length === 0 && !isLoading && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600">No projects found matching this filter.</p>
          </div>
        )}
        
        {/* Count indicator */}
        <div className="mt-6 text-right">
          <span className="text-sm text-gray-500">
            Showing {filteredImages.length} of {galleryImages.length} projects
          </span>
        </div>
      </div>

      {/* Lightbox component */}
      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        images={lightboxImages}
        currentIndex={currentImageIndex}
        setCurrentIndex={setCurrentImageIndex}
      />
    </section>
  );
};

export default GalleryGrid;