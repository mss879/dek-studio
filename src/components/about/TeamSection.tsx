import React from 'react';
import { ShimmerButton } from '../ui/shimmer-button';
import { Users, Award, ChevronRight } from 'lucide-react';
import PreloadLink from '../PreloadLink';

const TeamSection: React.FC = () => {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 relative inline-block">
              Our Team
              <div className="absolute -bottom-2 left-0 w-20 h-1 bg-blue-600 rounded-full"></div>
            </h2>
            <p className="text-lg text-gray-300 mb-6">
              Our skilled workforce, from engineers to project managers, is the backbone of DEK Studio. Supported by strong financial systems and client trust, we place the right team in the right place to ensure project success.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center mr-4">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-medium">Skilled Engineers & Technicians</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center mr-4">
                  <Award className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-medium">Certified Project Managers</p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center mr-4">
                  <ChevronRight className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-medium">Dedicated Support Staff</p>
                </div>
              </div>
            </div>
            <PreloadLink to="/careers">
              <ShimmerButton 
                background="rgba(37, 99, 235, 1)" 
                shimmerColor="#ffffff" 
                className="font-medium"
              >
                <span className="whitespace-pre-wrap text-center text-base font-medium leading-none tracking-tight text-white flex items-center">
                  Join Our Team
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </span>
              </ShimmerButton>
            </PreloadLink>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="relative">
              <img 
                src="Our Team.jpg" 
                alt="Team meeting" 
                className="rounded-lg shadow-2xl"
                loading="lazy"
              />
              <div className="absolute bottom-[-25px] right-1 bg-blue-600/80 rounded-lg p-3 shadow-xl max-w-[150px]">
                <p className="text-white text-xs font-medium">
                  "Our team's diverse expertise allows us to tackle complex MEP challenges with innovative solutions."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
