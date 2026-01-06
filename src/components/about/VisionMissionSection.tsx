import React from 'react';
import VisionCard from './VisionCard';
import MissionCard from './MissionCard';

const VisionMissionSection: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-64 bg-blue-50 rounded-full opacity-50 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-64 bg-blue-50 rounded-full opacity-50 blur-3xl"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
            Our Guiding Principles
          </span>
        
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Guided by clear principles and ambitious goals, we strive to deliver excellence in every project.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="transform transition-all duration-300 hover:-translate-y-2">
            <VisionCard />
          </div>
          <div className="transform transition-all duration-300 hover:-translate-y-2">
            <MissionCard />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMissionSection;