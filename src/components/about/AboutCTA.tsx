import React from 'react';
import PreloadLink from '../PreloadLink';
import { ShimmerButton } from '../ui/shimmer-button';
import { ArrowRight } from 'lucide-react';

const AboutCTA: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-r from-blue-700 to-blue-600 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80')] bg-cover bg-center opacity-10"></div>
      
      {/* Decorative elements */}
      <div className="absolute -top-24 left-1/4 w-64 h-64 bg-blue-300/20 rounded-full blur-3xl"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Ready to work with us?</h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Contact our team today to discuss your project requirements and discover how our MEP expertise can bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <PreloadLink to="/contact">
              <ShimmerButton 
                background="rgba(255, 255, 255, 1)" 
                shimmerColor="rgba(219, 234, 254, 1)" 
                className="font-medium"
              >
                <span className="whitespace-pre-wrap text-center text-base font-medium leading-none tracking-tight text-blue-700 flex items-center">
                  Contact Us
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </ShimmerButton>
            </PreloadLink>
            
            <PreloadLink to="/services">
              <span className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-base font-medium rounded-md text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white transition-colors">
                Explore Our Services
              </span>
            </PreloadLink>
          </div>
        </div>
      </div>
      
      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg className="relative block w-full h-12 text-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.17C57.1,105.37,136.27,111.81,214,107.57Z" className="fill-current"></path>
        </svg>
      </div>
    </section>
  );
};

export default AboutCTA;