import React, { useRef, useEffect } from 'react';
import { ShimmerButton } from '../ui/shimmer-button';
import { ArrowRight, FileCheck, Lightbulb, Wrench, Briefcase } from 'lucide-react';

const Capabilities: React.FC = () => {
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (titleRef.current) observer.observe(titleRef.current);
    if (cardsRef.current) observer.observe(cardsRef.current);
    if (buttonRef.current) observer.observe(buttonRef.current);

    return () => observer.disconnect();
  }, []);

  const capabilities = [
    {
      icon: <Briefcase className="h-6 w-6" />,
      title: "Project Management",
      description: "Comprehensive project oversight with meticulous planning, scheduling, and quality control to ensure timely, within-budget delivery."
    },
    {
      icon: <FileCheck className="h-6 w-6" />,
      title: "Design Review & Engineering",
      description: "Thorough analysis of design documents to ensure compliance with standards and optimization of systems for peak performance."
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Value Engineering",
      description: "Identifying cost-effective alternatives without compromising quality or performance to maximize project value."
    },
    {
      icon: <Wrench className="h-6 w-6" />,
      title: "Installation & Commissioning",
      description: "Expert installation and thorough commissioning to ensure systems operate at peak efficiency throughout their lifecycle."
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-blue-950"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-white to-transparent opacity-5"></div>
      <div className="absolute -top-24 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-700/10 rounded-full blur-3xl"></div>
      
      {/* Dot pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff33_1px,transparent_1px)] [background-size:20px_20px] opacity-20"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div 
          ref={titleRef}
          className="text-center mb-20 opacity-0 translate-y-10 transition-all duration-1000"
        >
          <div className="inline-block p-3 rounded-full bg-white/5 backdrop-blur-sm mb-6">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-blue-400">
              <path d="M21 16V8.00002C20.9996 7.6493 20.9071 7.30483 20.7315 7.00119C20.556 6.69754 20.3037 6.44539 20 6.27002L13 2.27002C12.696 2.09449 12.3511 2.00208 12 2.00208C11.6489 2.00208 11.304 2.09449 11 2.27002L4 6.27002C3.69626 6.44539 3.44398 6.69754 3.26846 7.00119C3.09294 7.30483 3.00036 7.6493 3 8.00002V16C3.00036 16.3508 3.09294 16.6952 3.26846 16.9989C3.44398 17.3025 3.69626 17.5547 4 17.73L11 21.73C11.304 21.9056 11.6489 21.998 12 21.998C12.3511 21.998 12.696 21.9056 13 21.73L20 17.73C20.3037 17.5547 20.556 17.3025 20.7315 16.9989C20.9071 16.6952 20.9996 16.3508 21 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
              <path d="M3.27002 7L12 12L20.73 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
              <path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">Our Capabilities</h2>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
            From schematic drawings to operation and maintenance, we manage every phase of your project with expertise in design review, value engineering, and project management.
          </p>
          <div className="w-24 h-1 bg-blue-600/50 mx-auto mt-8"></div>
        </div>
        
        <div 
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 opacity-0 translate-y-10 transition-all duration-1000 delay-300"
        >
          {capabilities.map((capability, index) => (
            <div 
              key={index} 
              className="group hover-float rounded-xl overflow-hidden"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Glass card effect */}
              <div className="relative p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden h-full transform transition-transform duration-300 hover:-translate-y-2">
                {/* Gradient glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="bg-blue-600/90 w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-blue-600/20 transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    {capability.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3">{capability.title}</h3>
                  <p className="text-blue-100 leading-relaxed">{capability.description}</p>
                </div>
                
                {/* Border shine effect */}
                <div className="absolute inset-0 border border-white/10 rounded-xl overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1500"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div 
          ref={buttonRef}
          className="text-center opacity-0 translate-y-10 transition-all duration-1000 delay-500"
        >
          <ShimmerButton 
            background="rgba(37, 99, 235, 1)" 
            shimmerColor="#ffffff" 
            className="font-medium relative overflow-hidden group"
            onClick={() => window.location.href = '/contact'}
          >
            <span className="whitespace-pre-wrap text-center text-base font-medium leading-none tracking-tight text-white flex items-center relative z-10">
              Discuss Your Project
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </ShimmerButton>
        </div>
      </div>
      
      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-0">
        <svg className="relative block w-full h-[70px] text-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.17C57.1,105.37,136.27,111.81,214,107.57Z" className="fill-current"></path>
        </svg>
      </div>
    </section>
  );
};

export default Capabilities;