import React from 'react';
import { Zap } from 'lucide-react';
import ServiceCard from './ServiceCard';

const ElectricalServices: React.FC = () => {
  const services = [
    "Installation of complete Electrical Systems",
    "Power Distribution Systems",
    "Lighting and Lighting Control System",
    "Low Current, Data and Structured Cabling",
    "Low, Medium and High Voltage Power Networks Installations",
    "Installation of Switchgear, Control Centers, Specialized Panels",
    "Lightning Protection and Earth Pits & Networks",
    "Controls and BMS Systems"
  ];

  return (
    <section id="electrical" className="py-24 bg-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:24px_24px] opacity-30"></div>
      
      <div className="container mx-auto px-6 relative">
        <ServiceCard 
          title="Electrical Services" 
          description="Our electrical services provide comprehensive power distribution, lighting, and control systems for modern building requirements."
          icon={<Zap className="h-8 w-8" />}
          services={services}
          image="/electrical service.jpg"
          imagePosition="left"
        />
      </div>
    </section>
  );
};

export default ElectricalServices;