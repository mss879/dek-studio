import React, { useEffect, useState } from 'react';
import ProjectCategory from './ProjectCategory';
import ProjectFilter from './ProjectFilter';
import OngoingProjects from './OngoingProjects';
import ProjectImageHover from './ProjectImageHover';
import Lightbox from '../ui/Lightbox';
import { fetchCompletedProjects, type CompletedProject } from '../../lib/projects';

/** Unified shape used to render both hard-coded and backend completed projects. */
interface DisplayProject {
  key: string;
  title: string;
  location: string;
  images: string[];
  completionYear?: string;
}

const CompletedProjects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [backendProjects, setBackendProjects] = useState<CompletedProject[]>([]);

  useEffect(() => {
    let active = true;
    fetchCompletedProjects().then((rows) => {
      if (active) setBackendProjects(rows);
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

  const hotelProjects = [
    {
      title: "Adaaran Resort",
      location: "Maldives",
      images: ["/Adaaran Resort.jpg", "/Adaaran Resort1.jpg"],
      category: "completed",
      completionYear: "2014"
    },
    {
      title: "Mist",
      location: "Maldives",
      images: ["/Mist.jpg", "/Mist1.jpg"],
      category: "completed",
      completionYear: "2014"
    },
    {
      title: "Amari Havodda",
      location: "Maldives",
      images: ["/Amari Havodda.jpg", "/Amari Havodda1.jpg"],
      category: "completed",
      completionYear: "2015"
    },
    {
      title: "Robinson 20 Villa Extension",
      location: "Maldives",
      images: ["/Robinson 20 Villa Extension.jpg", "/Robinson 20 Villa Extension1.jpg"],
      category: "completed",
      completionYear: "2015"
    },
    {
      title: "Northolme",
      location: "Seychelles",
      images: ["/Northolme.jpg", "/Northolme1.jpg"],
      category: "completed",
      completionYear: "2015"
    },
    {
      title: "Robinson Noonu Resort",
      location: "Maldives",
      images: ["/Robinson Noonu Resort.jpg", "/Robinson Noonu Resort1.jpg"],
      category: "completed",
      completionYear: "2017"
    },
    {
      title: "Watergate Bolgoda",
      location: "Sri Lanka",
      images: ["/Watergate Bolgoda.JPG", "/Watergate Bolgoda1.JPG"],
      category: "completed",
      completionYear: "2016"
    },
    {
      title: "Miriandhoo Resort",
      location: "Maldives",
      images: ["/Miriandhoo Resort.JPG", "/Miriandhoo Resort1.JPG"],
      category: "completed",
      completionYear: "2018"
    },
    {
      title: "Ritz Carlton",
      location: "Maldives",
      images: ["/Ritz Carlton.jpg", "/Ritz Carlton1.jpg"],
      category: "completed",
      completionYear: "2022"
    },
    {
      title: "Fari Campus",
      location: "Maldives",
      images: ["/Fari Campus .jpg", "/Fari Campus 1.jpg"],
      category: "completed",
      completionYear: "2022"
    },
    {
      title: "Alila Resort",
      location: "Maldives",
      images: ["/Alila Resort.jpeg", "/Alila Resort1.jpeg"],
      category: "completed",
      completionYear: "2022"
    },
    {
      title: "Anse La Mouche",
      location: "Seychelles",
      images: ["/Anse La Mouche.jpg", "/Anse La Mouche1.jpg"],
      category: "completed",
      completionYear: "2024"
    },
    {
      title: "Palm Tree Resort Phase",
      location: "Maldives",
      images: ["/Palm Tree Resort Phase.jpg", "/Palm Tree Resort Phase1.jpg"],
      category: "completed",
      completionYear: "2006"
    },
    {
      title: "JW Marriot Resort",
      location: "Maldives",
      images: ["/JWM.jpeg", "/JWM1.jpeg"],
      category: "completed",
      completionYear: "2025"
    },
    {
      title: "Amari Raaya Maldives",
      location: "Maldives",
      images: ["/Amari Raaya Maldives_Ocean Pool Villas _ Exterior 01.JPG", "/Amari Raaya Maldives_Exterior Ocean Villas View from Beach_Sunset .JPG"],
      category: "completed",
      completionYear: "2023"
    },
    {
      title: "One & Only Reethi Rah - Tapasake Restaurant",
      location: "Maldives",
      images: ["/One & Only Reethi Rah.JPG", "/One & Only Reethi Rah (2).jpg"],
      category: "completed",
      completionYear: "2025"
    },
    {
      title: "One and Only Reethi Rah - Mock Up Villas",
      location: "Maldives",
      images: [
        "/One and Only Reethi Rah - Mock Up Villas - 2025/WhatsApp Image 2025-12-20 at 4.43.24 PM.jpeg",
        "/One and Only Reethi Rah - Mock Up Villas - 2025/WhatsApp Image 2025-12-20 at 4.43.24 PM (1).jpeg",
        "/One and Only Reethi Rah - Mock Up Villas - 2025/WhatsApp Image 2025-12-20 at 4.43.27 PM (1).jpeg"
      ],
      category: "completed",
      completionYear: "2025"
    },
    {
      title: "Reethi Beach Resort Renovation",
      location: "Maldives",
      images: [
        "/Reethi Beach Resort Renovation - 2025/WhatsApp Image 2025-09-09 at 1.43.58 PM.jpeg",
        "/Reethi Beach Resort Renovation - 2025/WhatsApp Image 2025-09-09 at 1.44.01 PM (1).jpeg",
        "/Reethi Beach Resort Renovation - 2025/WhatsApp Image 2025-09-09 at 1.44.08 PM (1).jpeg"
      ],
      category: "completed",
      completionYear: "2025"
    },
    {
      title: "Robinson Maldives - Water Villa & Public Area",
      location: "Maldives",
      images: [
        "/Robinson Maldives - 2025/1750934396905.jpg",
        "/Robinson Maldives - 2025/1750934396923.jpg",
        "/Robinson Maldives - 2025/WhatsApp Image 2025-04-07 at 2.46.28 PM (1).jpeg"
      ],
      category: "completed",
      completionYear: "2025"
    },
    {
      title: "W Hotel Renovation",
      location: "Maldives",
      images: [
        "/W Hotel Renovation - 2025/WhatsApp Image 2025-01-30 at 11.51.39 PM.jpeg",
        "/W Hotel Renovation - 2025/WhatsApp Image 2025-01-30 at 11.51.37 PM (1).jpeg",
        "/W Hotel Renovation - 2025/WhatsApp Image 2025-01-30 at 11.51.40 PM (2).jpeg"
      ],
      category: "completed",
      completionYear: "2025"
    }
  ];

  const commercialProjects = [
    {
      title: "MERRYSIDE",
      location: "Maldives",
      images: ["/MERRYSIDE.JPG", "/MERRYSIDE1.jpg"],
      category: "completed",
      completionYear: "2013"
    },
    {
      title: "Vaccine Kenya",
      location: "Kenya",
      images: ["/Vaccine Kenya.JPG", "/Vaccine Kenya1.jpg"],
      category: "completed",
      completionYear: "2013"
    },
    {
      title: "Fisheries Harbor",
      location: "Seychelles",
      images: ["/Fisheries Harbor.jpeg", "/Fisheries Harbor1.jpg"],
      category: "completed",
      completionYear: "2010"
    },
    {
      title: "Airport-Maldives",
      location: "Maldives",
      images: ["/Airport-Maldives.jpg", "/Airport-Maldives1.jpg"],
      category: "completed",
      completionYear: "2017"
    },
    {
      title: "Maniku",
      location: "Sri Lanka",
      images: ["/Maniku.jpg", "/Maniku1.jpg"],
      category: "completed",
      completionYear: "2016"
    },
    {
      title: "Sampath Center",
      location: "Sri Lanka",
      images: ["/Sampath Center.png", "/Sampath Center1.png"],
      category: "completed",
      completionYear: "2019"
    },
    {
      title: "Colombo University Medical Faculty",
      location: "Sri Lanka",
      images: ["/Colombo University Medical Faculty.webp", "/Colombo University Medical Faculty1.webp"],
      category: "completed",
      completionYear: "2022"
    },
    {
      title: "HSIFFA",
      location: "Maldives",
      images: ["/HSIFFA.jpg"],
      category: "completed",
      completionYear: "2011"
    }
  ];

  const showCompleted = activeFilter === 'all' || activeFilter === 'completed';

  const compareByCompletionYear = (
    a: { completionYear?: string; title: string },
    b: { completionYear?: string; title: string }
  ) => {
    const yearA = Number.parseInt(a.completionYear ?? '', 10);
    const yearB = Number.parseInt(b.completionYear ?? '', 10);
    const safeYearA = Number.isFinite(yearA) ? yearA : 0;
    const safeYearB = Number.isFinite(yearB) ? yearB : 0;

    if (safeYearA !== safeYearB) {
      return sortOrder === 'desc' ? safeYearB - safeYearA : safeYearA - safeYearB;
    }
    return a.title.localeCompare(b.title);
  };

  // Backend projects are pinned ON TOP of the hard-coded portfolio; the sort
  // toggle orders each group internally by completion year.
  const backendToDisplay = (section: 'hotel' | 'commercial'): DisplayProject[] =>
    backendProjects
      .filter((p) => p.section === section && p.images.length > 0)
      .map((p) => ({
        key: `db-${p.id}`,
        title: p.title,
        location: p.location,
        images: p.images,
        completionYear: p.completionYear,
      }));

  const hardcodedToDisplay = (
    list: { title: string; location: string; images: string[]; completionYear?: string }[],
    section: string
  ): DisplayProject[] =>
    list.map((p, i) => ({
      key: `hc-${section}-${i}-${p.title}`,
      title: p.title,
      location: p.location,
      images: p.images,
      completionYear: p.completionYear,
    }));

  const sortedHotelProjects: DisplayProject[] = showCompleted
    ? [
        ...backendToDisplay('hotel').sort(compareByCompletionYear),
        ...hardcodedToDisplay(hotelProjects, 'hotel').sort(compareByCompletionYear),
      ]
    : [];

  const sortedCommercialProjects: DisplayProject[] = showCompleted
    ? [
        ...backendToDisplay('commercial').sort(compareByCompletionYear),
        ...hardcodedToDisplay(commercialProjects, 'commercial').sort(compareByCompletionYear),
      ]
    : [];

  const showOngoingProjects = activeFilter === 'all' || activeFilter === 'ongoing';
  
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Projects</h2>
            <p className="text-lg text-gray-600 max-w-3xl">
              Our portfolio of successfully delivered projects showcases our expertise and commitment to excellence in MEP solutions across various sectors.
            </p>
          </div>

          <ProjectFilter activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
        </div>
        
        {showOngoingProjects && <OngoingProjects />}

        <div className={showOngoingProjects ? 'mt-12' : ''}>
        
        {sortedHotelProjects.length > 0 && (
          <ProjectCategory
            title="Completed Hotels & Resorts"
            actions={(
              <button
                type="button"
                onClick={() => setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))}
                className="px-4 py-2 rounded-md text-sm font-medium transition-colors bg-gray-100 text-gray-800 hover:bg-gray-200"
                aria-label={`Sort completed projects by year ${sortOrder === 'desc' ? 'oldest first' : 'newest first'}`}
              >
                Sort: {sortOrder === 'desc' ? 'Newest' : 'Oldest'}
              </button>
            )}
          >
            {sortedHotelProjects.map((project) => (
              <div key={project.key} className="bg-white rounded-lg overflow-hidden shadow-lg border border-gray-100 transition-transform duration-300 hover:shadow-xl hover:-translate-y-1">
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
                  
                  {/* Zoom indicator */}
                  <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-2 justify-between">
                    <span className="text-sm text-blue-600 font-medium">{project.location}</span>
                    {project.completionYear && (
                      <span className="text-sm text-gray-500 font-medium">Completed: {project.completionYear}</span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                </div>
              </div>
            ))}
          </ProjectCategory>
        )}
        
        {sortedCommercialProjects.length > 0 && (
          <ProjectCategory
            title="Completed Commercial & Residential"
            actions={(
              <button
                type="button"
                onClick={() => setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))}
                className="px-4 py-2 rounded-md text-sm font-medium transition-colors bg-gray-100 text-gray-800 hover:bg-gray-200"
                aria-label={`Sort completed projects by year ${sortOrder === 'desc' ? 'oldest first' : 'newest first'}`}
              >
                Sort: {sortOrder === 'desc' ? 'Newest' : 'Oldest'}
              </button>
            )}
          >
            {sortedCommercialProjects.map((project) => (
              <div key={project.key} className="bg-white rounded-lg overflow-hidden shadow-lg border border-gray-100 transition-transform duration-300 hover:shadow-xl hover:-translate-y-1">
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
                  
                  {/* Zoom indicator */}
                  <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-2 justify-between">
                    <span className="text-sm text-blue-600 font-medium">{project.location}</span>
                    {project.completionYear && (
                      <span className="text-sm text-gray-500 font-medium">Completed: {project.completionYear}</span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                </div>
              </div>
            ))}
          </ProjectCategory>
        )}
        </div>
      </div>

      {/* Lightbox component */}
      {lightboxOpen && (
        <Lightbox
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          images={galleryImages}
          currentIndex={currentImageIndex}
          setCurrentIndex={setCurrentImageIndex}
        />
      )}
    </section>
  );
};

export default CompletedProjects;