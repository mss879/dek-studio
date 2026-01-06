import React from 'react';
import { Wind } from 'lucide-react';
import ServiceCard from './ServiceCard';

const MechanicalServices: React.FC = () => {
  const services = [
    "Complete Air Conditioning System includes Chillers, AHU's and FCU's",
    "Kitchen Hood, Extract and Fresh Air",
    "Air Treatment and Heat Recovery Units",
    "All kind of Split and Package Units",
    "GI, Stainless Steel, Aluminum and Pre-Insulated Ducting",
    "Refrigerant Piping, Networking and Control Valves",
    "Cooling Towers and Heat Transfer Stations",
    "Specialized Engineering Services as LPG, Steam, Compressed Air and Central Vacuum Systems"
  ];

  return (
    <section id="mechanical" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#3b82f620_1px,transparent_1px)] [background-size:16px_16px] opacity-50"></div>
      
      <div className="container mx-auto px-6 relative">
        <ServiceCard 
          title="Mechanical Services" 
          description="Our mechanical services encompass a wide range of HVAC and specialized systems designed for optimal performance and energy efficiency."
          icon={<Wind className="h-8 w-8" />}
          services={services}
          image="/mechanical service.jpg"
          imagePosition="right"
        />
      </div>
    </section>
  );
};

export default MechanicalServices;