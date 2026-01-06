import React from 'react';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import { ShimmerButton } from '../ui/shimmer-button';
import PreloadLink from '../PreloadLink';

const ServicesCTA: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80')] bg-cover bg-center bg-fixed"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 to-blue-700/90"></div>
      
      {/* Decorative elements */}
      <div className="absolute -top-24 left-1/4 w-64 h-64 bg-blue-300/20 rounded-full blur-3xl"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      
      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row bg-white/10 backdrop-blur-md rounded-xl overflow-hidden border border-white/20 shadow-2xl">
            <div className="w-full lg:w-3/5 p-8 md:p-12">
              <div className="inline-block p-3 bg-blue-600/20 rounded-full mb-6">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M12 8V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M12 16H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">
                Ready to transform your project with our MEP expertise?
              </h2>
              <p className="text-lg text-blue-100 mb-8 leading-relaxed">
                Let's collaborate to create innovative, efficient, and sustainable MEP solutions tailored to your specific requirements.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-600/30 rounded-full flex items-center justify-center mr-4">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm">Call us directly</p>
                    <a href="tel:+94112166300" className="text-white text-lg hover:text-blue-200 transition-colors">
                      +94 112 166 300
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-600/30 rounded-full flex items-center justify-center mr-4">
                    <Mail className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm">Email us</p>
                    <a href="mailto:info@dek-studio.com" className="text-white text-lg hover:text-blue-200 transition-colors">
                      info@dek-studio.com
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <PreloadLink to="/contact">
                  <ShimmerButton 
                    background="rgba(255, 255, 255, 1)" 
                    shimmerColor="rgba(59, 130, 246, 0.5)" 
                    className="font-medium w-full sm:w-auto"
                  >
                    <span className="whitespace-pre-wrap text-center text-base font-medium leading-none tracking-tight text-blue-900 flex items-center">
                      Contact Our Team
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </ShimmerButton>
                </PreloadLink>
                
                <PreloadLink to="/projects">
                  <span className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-base font-medium rounded-md text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white transition-colors w-full sm:w-auto">
                    View Our Projects
                  </span>
                </PreloadLink>
              </div>
            </div>
            
            <div className="w-full lg:w-2/5 relative">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80')] bg-cover bg-center">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent lg:bg-gradient-to-t"></div>
              </div>
              
              <div className="relative h-full p-8 md:p-12 flex flex-col justify-end">
                <div className="bg-black/30 backdrop-blur-sm p-6 rounded-lg border border-white/10">
                  <h3 className="text-xl font-bold text-white mb-2">Why Choose DEK Studio?</h3>
                  <ul className="space-y-2 text-blue-100">
                    <li className="flex items-start">
                      <span className="text-blue-300 mr-2">✓</span>
                      <span>21+ years of industry experience</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-300 mr-2">✓</span>
                      <span>Presence in 5 countries</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-300 mr-2">✓</span>
                      <span>Tailored solutions for your needs</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-0">
        <svg className="relative block w-full h-[70px] text-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.17C57.1,105.37,136.27,111.81,214,107.57Z" className="fill-current"></path>
        </svg>
      </div>
    </section>
  );
};

export default ServicesCTA;