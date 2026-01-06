import React from 'react';
import { ShimmerButton } from '../ui/shimmer-button';
import { ArrowRight, HeadphonesIcon, PhoneCall } from 'lucide-react';

const ContactCTA: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1535957998253-26ae1ef29506?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2836&q=80')] bg-cover bg-center bg-fixed"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 to-blue-700/90"></div>
      
      {/* Decorative elements */}
      <div className="absolute -top-24 left-1/4 w-64 h-64 bg-blue-300/20 rounded-full blur-3xl"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      
      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block p-3 bg-white/10 backdrop-blur-sm rounded-full mb-6">
              <HeadphonesIcon className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              Need assistance with your MEP project?
            </h2>
            <p className="text-xl text-blue-100 mb-12 leading-relaxed max-w-3xl mx-auto">
              Our expert team is ready to provide the guidance and solutions you need for your mechanical, electrical, and plumbing requirements.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
              <ShimmerButton 
                background="rgba(255, 255, 255, 1)" 
                shimmerColor="rgba(219, 234, 254, 1)" 
                className="font-medium text-lg px-8 py-5"
                onClick={() => window.location.href = 'tel:+94112166300'}
              >
                <span className="whitespace-pre-wrap text-center text-lg font-medium leading-none tracking-tight text-blue-900 flex items-center">
                  <PhoneCall className="mr-2 h-5 w-5" />
                  Call +94 112 166 300
                </span>
              </ShimmerButton>
              
              <ShimmerButton 
                background="rgba(37, 99, 235, 0.1)" 
                shimmerColor="rgba(255, 255, 255, 0.2)" 
                className="font-medium text-lg px-8 py-5 border border-white/40"
                onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
              >
                <span className="whitespace-pre-wrap text-center text-lg font-medium leading-none tracking-tight text-white flex items-center">
                  Email Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </span>
              </ShimmerButton>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center transform transition-transform hover:scale-105 border border-white/20">
                <div className="w-16 h-16 bg-blue-600/80 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 16V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 8H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Quick Response</h3>
                <p className="text-blue-100">We respond to all inquiries within 24 hours to ensure timely assistance.</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center transform transition-transform hover:scale-105 border border-white/20">
                <div className="w-16 h-16 bg-blue-600/80 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 11L11.6993 18L22 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M19 16V21H5V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M11.6993 3L2 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M11.6993 3L22 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Free Consultation</h3>
                <p className="text-blue-100">Schedule a free initial consultation to discuss your project requirements.</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center transform transition-transform hover:scale-105 border border-white/20">
                <div className="w-16 h-16 bg-blue-600/80 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Dedicated Support</h3>
                <p className="text-blue-100">Receive personalized attention from our experienced MEP specialists.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom decorative wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg className="relative block w-full h-12 text-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.17C57.1,105.37,136.27,111.81,214,107.57Z" className="fill-current"></path>
        </svg>
      </div>
    </section>
  );
};

export default ContactCTA;