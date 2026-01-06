import React from 'react';
import { Shield } from 'lucide-react';
import ServiceCard from './ServiceCard';

const FireProtectionServices: React.FC = () => {
  const services = [
    "Automatic Sprinklers and Dry Systems",
    "EOL and Extended-Coverage Sprinklers Systems",
    "Pump Rooms Installations",
    "Water Deluge System",
    "Fire Alarm and Emergency Lighting",
    "Fire Hydrants, HRC, Breeching Inlets and Landing Valves",
    "FM200 and Wet-Chemical Clean-Agent Fire Suppression Systems",
    "Industrial and Warehouses Specialized Fire Suppression Systems"
  ];

  return (
    <section id="fire-protection" className="py-24 bg-white relative overflow-hidden">
      {/* Background pattern - shield pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:24px_24px] opacity-30"></div>
      
      <div className="container mx-auto px-6 relative">
        <ServiceCard 
          title="Fire Protection Services" 
          description="Our fire protection services provide state-of-the-art safety installations and systems to protect lives and property."
          icon={<Shield className="h-8 w-8" />}
          services={services}
          image="/fire service.jpg"
          imagePosition="left"
        />
      </div>
    </section>
  );
};

export default FireProtectionServices;