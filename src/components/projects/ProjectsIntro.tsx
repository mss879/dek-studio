import React from 'react';
import { ShimmerButton } from '../ui/shimmer-button';
import { ArrowRight } from 'lucide-react';

const ProjectsIntro: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Portfolio</h2>
            <p className="text-lg text-gray-600 mb-6">
              DEK Studio has delivered exceptional MEP solutions across diverse sectors, including hotels, resorts, commercial, and residential projects. Explore our portfolio of completed and ongoing projects in Maldives, Seychelles, Kenya, and Sri Lanka.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Our expertise spans from luxury resorts to commercial buildings, with a focus on quality, innovation, and sustainability in every project we undertake.
            </p>
            
            <ShimmerButton 
              background="rgba(37, 99, 235, 1)" 
              shimmerColor="#ffffff" 
              className="font-medium"
              onClick={() => window.location.href = '/gallery'}
            >
              <span className="whitespace-pre-wrap text-center text-base font-medium leading-none tracking-tight text-white flex items-center">
                View Our Gallery
                <ArrowRight className="ml-2 h-5 w-5" />
              </span>
            </ShimmerButton>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-2 gap-4">
              <div className="h-64 overflow-hidden rounded-lg shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
                  alt="Luxury resort" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-64 overflow-hidden rounded-lg shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
                  alt="Resort pool" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-64 overflow-hidden rounded-lg shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
                  alt="Commercial building" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-64 overflow-hidden rounded-lg shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
                  alt="Residential building" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsIntro;