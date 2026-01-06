import React from 'react';
import { Droplet } from 'lucide-react';
import ServiceCard from './ServiceCard';

const PlumbingServices: React.FC = () => {
  const services = [
    "Installation of Cold and Hot Water Networks",
    "Installation of Drainage, Rain and Sanitary Fixing works",
    "Pump Rooms, Storage Tanks and Pressurized Water Distribution Systems",
    "Grey Water Systems",
    "Grease Removal and Treatment",
    "Water Cooling Works",
    "Central Heating and Solar Water Systems",
    "Irrigation Works"
  ];

  return (
    <section id="plumbing" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Background pattern - water droplet pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#3b82f610_1px,transparent_1px)] [background-size:20px_20px] opacity-50"></div>
      
      <div className="container mx-auto px-6 relative">
        <ServiceCard 
          title="Plumbing Services" 
          description="Our plumbing services deliver innovative water networks, drainage, and irrigation solutions for sustainable water management."
          icon={<Droplet className="h-8 w-8" />}
          services={services}
          image="/plumbing service.jpg"
          imagePosition="right"
        />
      </div>
    </section>
  );
};

export default PlumbingServices;