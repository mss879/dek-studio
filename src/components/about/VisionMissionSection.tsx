import React from 'react';
import VisionCard from './VisionCard';
import MissionCard from './MissionCard';
import SectionHeading from './SectionHeading';

const VisionMissionSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-64 bg-blue-50 rounded-full opacity-50 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-64 bg-blue-50 rounded-full opacity-50 blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          title="Vision & Mission"
          subtitle="Guided by clear principles and ambitious goals, we strive to deliver excellence in every project."
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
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