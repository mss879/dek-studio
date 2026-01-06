import React from 'react';
import { Briefcase } from 'lucide-react';
import ServiceCard from './ServiceCard';

const SpecializedServices: React.FC = () => {
  const services = [
    "Aluminium doors and windows fabrication for all building types",
    "Aluminium roofing systems installation",
    "Aluminium office partitions for modern workspaces",
    "Steel structure fabrication and erection",
    "Custom steel component fabrication",
    "Stainless steel ladders, handrails, and fittings",
    "Industrial grade sand blasting for surface treatment"
  ];

  return (
    <section id="specialized" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#3b82f620_1px,transparent_1px)] [background-size:16px_16px] opacity-50"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-blue-100 rounded-full opacity-30"></div>
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-yellow-100 rounded-full opacity-30"></div>
      
      <div className="container mx-auto px-6 relative">
        <ServiceCard 
          title="Specialized Engineering Services" 
          description="Our specialized engineering services provide custom solutions for aluminum and steel fabrication, meeting diverse architectural and structural requirements."
          icon={<Briefcase className="h-8 w-8" />}
          services={services}
          image="/Specialized Engineering Services.jpg"
          imagePosition="right"
        />
      </div>
    </section>
  );
};

export default SpecializedServices;