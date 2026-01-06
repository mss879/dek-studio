import React, { useEffect, useRef, useState } from 'react';
import { ShimmerButton } from './ui/shimmer-button';
import PreloadLink from './PreloadLink';
import { Award, Users, Clock, ArrowRight } from 'lucide-react';

// Animated counter hook
const useCounter = (end: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null); // Changed HTMLElement to HTMLDivElement

  useEffect(() => {
    // Ensure we are in a browser environment and the element exists
    if (typeof window === 'undefined' || !elementRef.current) {
      return;
    }

    let startTimestamp: number | null = null;
    let animationFrameId: number;
    const observedElement = elementRef.current; // Capture for use in observer and cleanup
    let observer: IntersectionObserver | undefined;

    const step = (timestamp: number) => {
      if (!startTimestamp) {
        startTimestamp = timestamp;
      }
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    observer = new IntersectionObserver(
      (entries, obsInstance) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setCount(0); // Reset count to 0 before starting
            startTimestamp = null; // Reset start timestamp
            animationFrameId = window.requestAnimationFrame(step);
            obsInstance.unobserve(entry.target); // Stop observing this element once animation starts
          }
        });
      },
      { threshold: 0.1 } // Trigger when 10% of the element is visible
    );

    observer.observe(observedElement);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      if (observer) {
        // observedElement was valid at the time of observe if observer is defined
        observer.unobserve(observedElement);
        observer.disconnect();
      }
    };
  }, [end, duration]); // elementRef is stable, so not needed in deps.

  return { count, countRef: elementRef }; // Return the ref to be attached to the StatItem root
};

interface StatItemProps {
  icon: React.ReactNode;
  value: number;
  label: string;
  delay?: string;
  className?: string;
}

const StatItem: React.FC<StatItemProps> = ({ icon, value, label, delay, className = "" }) => {
  const { count, countRef } = useCounter(value);
  
  return (
    <div 
      ref={countRef}
      className={`relative group overflow-hidden rounded-2xl p-6 md:p-8 
        bg-white/5 backdrop-blur-md border border-white/10 shadow-lg
        hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:-translate-y-1
        transition-all duration-500 h-full flex flex-col justify-between ${className}`}
      style={{ transitionDelay: delay }}
    >
      {/* Glass shine effect */}
      <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent z-0 pointer-events-none"></div>

      {/* Background Gradient Blob */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl group-hover:bg-blue-500/30 transition-all duration-500"></div>

      <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left h-full">
        <div className="w-14 h-14 mb-4 rounded-2xl bg-gradient-to-br from-blue-600/20 to-blue-900/20 border border-blue-500/30 flex items-center justify-center group-hover:scale-110 group-hover:border-blue-500/50 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-500">
          <div className="text-blue-400 group-hover:text-blue-300 transition-colors duration-500">
            {React.cloneElement(icon as React.ReactElement, { className: "w-7 h-7" })}
          </div>
        </div>
        
        <div className="flex-1 flex flex-col justify-end w-full">
          <div className="flex items-center justify-center md:justify-start mb-1">
            <span className="text-4xl md:text-5xl font-bold text-white tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
              {count}
            </span>
            <span className="text-2xl md:text-3xl font-bold text-blue-400 ml-1">+</span>
          </div>
          <h3 className="text-sm md:text-base font-medium text-gray-300 uppercase tracking-wide">{label}</h3>
        </div>
      </div>
    </div>
  );
};

const StatsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Create an intersection observer to trigger animations when elements come into view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add animation classes when section comes into view
            if (cardsRef.current) cardsRef.current.classList.add('animate-in');
            
            // Disconnect after animation is triggered
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const stats = [
    { icon: <Award className="h-5 w-5 text-white" />, value: 28, label: "Successful Projects" },
    { icon: <Users className="h-5 w-5 text-white" />, value: 40, label: "Team Members" },
    { icon: <Clock className="h-5 w-5 text-white" />, value: 21, label: "Years of Experience" },
  ];

  return (
    <section ref={sectionRef} className="py-16 bg-gray-950 text-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80')] bg-cover bg-center opacity-5"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-gray-950/95 to-gray-950"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-transparent to-gray-950/10"></div>
      <div className="absolute -top-24 right-1/4 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl"></div>
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-blue-900/10 rounded-full blur-3xl"></div>
      
      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 bg-blue-900/50 backdrop-blur-sm text-blue-300 rounded-full text-sm font-medium mb-3">
            By the Numbers
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Impact & Expertise</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            With over two decades of experience, our accomplished team has successfully 
            delivered countless MEP solutions across multiple countries.
          </p>
        </div>
        
        <div ref={cardsRef} className="opacity-0 translate-y-10">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 mb-12">
            {/* First two stat cards will be in the first row on mobile */}
            <StatItem 
              key={0}
              icon={stats[0].icon} 
              value={stats[0].value} 
              label={stats[0].label} 
              delay="0ms"
              className=""
            />
            <StatItem 
              key={1}
              icon={stats[1].icon} 
              value={stats[1].value} 
              label={stats[1].label} 
              delay="100ms"
              className=""
            />
            
            {/* Third stat card will be centered in the second row on mobile */}
            <div className="col-span-2 md:col-span-1">
              <StatItem 
                key={2}
                icon={stats[2].icon} 
                value={stats[2].value} 
                label={stats[2].label} 
                delay="200ms"
                className=""
              />
            </div>
          </div>
          
          <div className="relative overflow-hidden bg-white/5 backdrop-blur-md p-6 md:p-10 rounded-3xl border border-white/10 shadow-2xl group hover:border-white/20 transition-all duration-500">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-500/20 transition-all duration-700"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 group-hover:bg-cyan-500/20 transition-all duration-700"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="w-full md:w-3/4">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
                  Modern technology with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">simplified solutions</span>
                </h3>
                <p className="text-gray-300 leading-relaxed text-lg">
                  Our MEP solutions blend cutting-edge technology with practical design principles, creating systems that 
                  are both sophisticated and easy to maintain. We focus on delivering excellence through thoughtful 
                  engineering and quality craftsmanship.
                </p>
              </div>
              
              <div className="w-full md:w-1/4 flex items-center md:justify-end">
                <div className="flex flex-col gap-4 w-full md:w-auto">
                  <PreloadLink to="/contact">
                    <ShimmerButton 
                      background="rgba(37, 99, 235, 1)" 
                      shimmerColor="#ffffff" 
                      className="whitespace-nowrap font-medium relative overflow-hidden group py-3 px-6 text-base"
                    >
                      <span className="flex items-center justify-center relative z-10">
                        Get in touch
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </ShimmerButton>
                  </PreloadLink>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Accent line */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent mt-16 opacity-30"></div>
      </div>
    </section>
  );
};

export default StatsSection;