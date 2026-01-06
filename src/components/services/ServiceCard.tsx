import React, { ReactNode, useRef, useEffect } from 'react';
import { Check } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  services: string[];
  image: string;
  imagePosition: 'left' | 'right';
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  icon,
  services,
  image,
  imagePosition
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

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

    if (contentRef.current) observer.observe(contentRef.current);
    if (imageRef.current) observer.observe(imageRef.current);

    return () => observer.disconnect();
  }, []);

  const contentOrder = imagePosition === 'left' 
    ? 'lg:order-2' 
    : '';
  
  const imageOrder = imagePosition === 'left' 
    ? 'lg:order-1' 
    : '';

  return (
    <div ref={cardRef} className="flex flex-col lg:flex-row gap-16 items-center py-6">
      <div 
        ref={contentRef} 
        className={`w-full lg:w-1/2 ${contentOrder} opacity-0 translate-y-10 transition-all duration-1000`}
      >
        <div className="flex items-center mb-8">
          <div className="flex items-center justify-center w-16 h-16 bg-blue-600 p-4 rounded-2xl text-white mr-4 shadow-lg shadow-blue-600/30 transform transition-transform duration-300 hover:scale-110 hover:rotate-3">
            {icon}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">{title}</h2>
        </div>
        
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          {description}
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="flex items-start p-3 rounded-lg transition-all duration-300 hover:bg-blue-50 group"
            >
              <div className="flex items-center justify-center mt-1 mr-3 flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 group-hover:bg-blue-200 transition-colors duration-300">
                <Check className="h-4 w-4 text-blue-600" />
              </div>
              <p className="text-gray-700 group-hover:text-gray-900 transition-colors duration-300">{service}</p>
            </div>
          ))}
        </div>
      </div>
      
      <div 
        ref={imageRef} 
        className={`w-full lg:w-1/2 ${imageOrder} opacity-0 translate-y-10 transition-all duration-1000 delay-300`}
      >
        <div className="relative">
          <img 
            src={image} 
            alt={title} 
            className="relative z-10 rounded-2xl shadow-xl w-full h-auto transform transition-all duration-700 hover:scale-[1.02]"
            loading="lazy"
            decoding="async"
            fetchpriority="low"
            width="600"
            height="400"
          />
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;