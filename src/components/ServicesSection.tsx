import React, { useState } from 'react';
import { Wind, Zap, Droplet, Shield, Briefcase, Plus, Minus } from 'lucide-react';

const ServicesSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const services = [
    {
      icon: <Wind className="h-8 w-8" />,
      title: 'Mechanical Services',
      description: 'Advanced HVAC, ventilation, and specialized systems designed for optimal performance and energy efficiency.',
      href: '/services#mechanical',
      image: '/mechanical service.jpg'
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Electrical Services',
      description: 'Comprehensive power distribution, lighting, and control systems for modern building requirements.',
      href: '/services#electrical',
      image: '/electrical service.jpg'
    },
    {
      icon: <Droplet className="h-8 w-8" />,
      title: 'Plumbing Services',
      description: 'Innovative water networks, drainage, and irrigation solutions for sustainable water management.',
      href: '/services#plumbing',
      image: '/plumbing service.jpg'
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Fire Protection Services',
      description: 'State-of-the-art fire safety installations and systems to protect lives and property.',
      href: '/services#fire-protection',
      image: '/fire service.jpg'
    },
    {
      icon: <Briefcase className="h-8 w-8" />,
      title: 'Specialized Engineering Services',
      description: 'Custom aluminum and steel fabrication solutions for diverse architectural and structural requirements.',
      href: '/services#specialized',
      image: '/Specialized Engineering Services.jpg'
    }
  ];

  const toggleService = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="services" className="relative overflow-hidden bg-white py-24 text-black md:py-28">
      <div className="mx-auto w-full max-w-[1240px] px-4 md:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between mb-16">
          <div className="space-y-6">
            <div className="space-y-3">
              <h2 className="text-[44px] font-semibold tracking-tight md:text-5xl lg:text-[56px] font-sans text-gray-900">
                Our Specialized Services<span className="text-blue-600">.</span>
              </h2>
            </div>
          </div>
          <p className="max-w-xl text-sm text-gray-500 md:text-base lg:max-w-lg">
            Engineering Excellence Rooted in Global Standards and Multidisciplinary Expertise
          </p>
        </div>

        <div className="divide-y divide-blue-600 border-y border-blue-600">
          {services.map((service, index) => (
            <div key={index} className="border-blue-600">
              <h3>
                <button
                  type="button"
                  onClick={() => toggleService(index)}
                  className="group flex w-full flex-col gap-6 py-8 text-left transition-colors duration-300 hover:bg-gray-50 focus:outline-none"
                  aria-expanded={openIndex === index}
                >
                  <div className="flex w-full flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
                    <div className="flex w-full items-start gap-4 md:items-center">
                      <div className="flex flex-1 min-w-0 items-baseline gap-3 md:gap-6">
                        <div className="flex items-baseline gap-2 text-xs uppercase tracking-[0.35em] text-gray-500">
                          <span className="text-base font-medium text-black md:text-lg">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="text-blue-600">/</span>
                        </div>
                        <h3 className="min-w-0 text-2xl font-semibold leading-tight text-gray-900 md:text-[32px] font-sans">
                          {service.title}
                        </h3>
                      </div>
                      <span 
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-gray-50 text-blue-600 transition-colors duration-300 ${
                          openIndex === index ? 'bg-white text-blue-600 border-blue-600' : ''
                        }`} 
                        aria-hidden="true"
                      >
                        {openIndex === index ? (
                          <Minus className="h-5 w-5" />
                        ) : (
                          <Plus className="h-5 w-5" />
                        )}
                      </span>
                    </div>
                  </div>
                </button>
              </h3>
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? 'max-h-[1000px] opacity-100 mb-8' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                  <div className="space-y-4">
                    <h4 className="text-xl font-medium text-gray-900 mb-2">Service Overview</h4>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="pt-4">
                      <a 
                        href={service.href}
                        className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        LEARN MORE
                        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </a>
                    </div>
                  </div>
                  <div className="relative h-48 md:h-80 w-full overflow-hidden rounded-xl">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;