import React, { useEffect, useRef } from 'react';

const ServicesIntro: React.FC = () => {
  const textRef = useRef<HTMLDivElement>(null);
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

    if (textRef.current) observer.observe(textRef.current);
    if (imageRef.current) observer.observe(imageRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute -top-24 right-0 w-64 h-64 bg-blue-50 rounded-full opacity-70"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-50 rounded-full opacity-70"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div 
            ref={textRef} 
            className="w-full lg:w-1/2 opacity-0 translate-y-10 transition-all duration-1000"
          >
            <div className="inline-block mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-12 h-0.5 bg-blue-600"></div>
                <span className="text-blue-600 font-medium text-sm uppercase tracking-wider">Our Approach</span>
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Engineering Excellence
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At DEK Studio, we provide integrated design and build MEP services rooted in global standards and multidisciplinary expertise. Our experienced team delivers world-class solutions across mechanical, electrical, plumbing, fire protection, and specialized engineering disciplines.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              With a focus on quality, innovation, and sustainability, we work closely with clients to understand their requirements and deliver solutions that exceed expectations. Our comprehensive approach ensures functionality, efficiency, and reliability in every project.
            </p>
            
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-6 shadow-sm">
              <div className="flex items-center mb-4">
                <div className="bg-blue-600 p-2 rounded-lg text-white mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="16" x2="12" y2="12"></line>
                    <line x1="12" y1="8" x2="12.01" y2="8"></line>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Why Choose Us?</h3>
              </div>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span className="text-gray-700">Global standards and multidisciplinary expertise</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span className="text-gray-700">Focus on functionality, efficiency, and reliability</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-600 mr-2">✓</span>
                  <span className="text-gray-700">Client-focused approach with tailored solutions</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div 
            ref={imageRef} 
            className="w-full lg:w-1/2 opacity-0 translate-y-10 transition-all duration-1000 delay-300"
          >
            <div className="relative">
              <div className="w-full h-full bg-blue-200 rounded-2xl absolute top-6 left-6 z-0"></div>
              <div className="relative z-10 overflow-hidden rounded-2xl shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1581092335397-9583eb92d232?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" 
                  alt="MEP Services" 
                  className="w-full rounded-2xl shadow-xl transition-transform duration-700 hover:scale-105"
                  loading="eager"
                  decoding="async"
                  fetchpriority="high"
                  width="600"
                  height="400"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-blue-600 rounded-lg p-6 shadow-xl max-w-xs z-20">
                <p className="text-white font-medium">
                  "Our integrated approach ensures seamless coordination across all engineering disciplines."
                </p>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -bottom-4 right-1/2 w-8 h-8 bg-blue-400 rounded-full opacity-70 z-0"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesIntro;