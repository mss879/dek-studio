import React from 'react';
import { ShimmerButton } from '../ui/shimmer-button';
import { ArrowRight } from 'lucide-react';
import PreloadLink from '../PreloadLink';

const GalleryCTA: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl">
          <div className="flex flex-col lg:flex-row">
            <div className="w-full lg:w-1/2 p-12 lg:p-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to start your next project?
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Contact our team today to discuss your MEP requirements and discover how our expertise can bring your vision to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <PreloadLink to="/contact">
                  <ShimmerButton 
                    background="rgba(37, 99, 235, 1)" 
                    shimmerColor="#ffffff" 
                    className="font-medium"
                  >
                    <span className="whitespace-pre-wrap text-center text-base font-medium leading-none tracking-tight text-white flex items-center">
                      Get in Touch
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </span>
                  </ShimmerButton>
                </PreloadLink>
                
                <PreloadLink to="/projects">
                  <span className="inline-flex items-center justify-center px-6 py-3 border border-gray-600 text-base font-medium rounded-md text-white hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
                    View All Projects
                  </span>
                </PreloadLink>
              </div>
            </div>
            <div className="w-full lg:w-1/2 relative">
              <img 
                src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
                alt="Modern interior with MEP systems" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-transparent to-transparent lg:block hidden"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GalleryCTA;