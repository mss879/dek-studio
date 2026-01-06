import React from 'react';
import { ArrowRight, Camera } from 'lucide-react';
import { ShimmerButton } from '../ui/shimmer-button';
import PreloadLink from '../PreloadLink';

const ProjectsCTA: React.FC = () => {
  return (
    <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80')] bg-cover bg-center opacity-10"></div>
      
      <div className="container mx-auto px-6 relative">
        <div className="max-w-3xl mx-auto text-center">
          <Camera className="h-12 w-12 text-blue-400 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">See Our Work in Action</h2>
          <p className="text-xl text-gray-300 mb-8">
            Visit our gallery to explore photos and videos of our completed projects and witness the quality of our MEP solutions firsthand.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <PreloadLink to="/gallery">
              <ShimmerButton 
                background="rgba(37, 99, 235, 1)" 
                shimmerColor="#ffffff" 
                className="font-medium"
              >
                <span className="whitespace-pre-wrap text-center text-base font-medium leading-none tracking-tight text-white flex items-center">
                  View Gallery
                  <ArrowRight className="ml-2 h-5 w-5" />
                </span>
              </ShimmerButton>
            </PreloadLink>
            
            <PreloadLink to="/contact">
              <span className="inline-flex items-center justify-center px-6 py-3 border border-white text-base font-medium rounded-md text-white hover:bg-white hover:bg-opacity-10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white transition-colors">
                Contact Us
              </span>
            </PreloadLink>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsCTA;