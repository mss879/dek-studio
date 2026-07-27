import React from 'react';

const JourneySection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 relative inline-block">
              Our Journey
              <div className="absolute -bottom-2 left-0 w-20 h-1 bg-blue-600 rounded-full"></div>
            </h2>
            <p className="text-lg text-gray-600 mb-6 text-justify">
              DEK Studio (Pvt) Ltd, as it is widely known in the Mechanical and Electrical Construction Sector, provides complete, Collaborative, End-to-End solutions, infusing life into new buildings and sustaining life in existing ones.
            </p>
            <p className="text-lg text-gray-600 mb-6 text-justify">
              Our History was made as the company ventured through different arenas of Electrical and Mechanical Engineering such as Mechanical Ventilation, Air Conditioning Systems, Extra Low voltage systems, Building Management system implementations.
            </p>
            <p className="text-lg text-gray-600 mb-6 text-justify">
              With our scope of Electrical and Mechanical Engineering growing steadily, the vision of the management to diversify into other allied engineering services was strongly welcomed and supported by our clients. At DEK Studio, over the years, quality was well defined by investing in precision planning, Quality Engineering and Timely delivered projects.
            </p>
            <p className="text-lg text-gray-600 mb-6 text-justify">
              Backed by strong financial support, project monitoring disciplines, budgeting system in place and with the strong support from our clients, it was only a question of setting the right Engineering team at the right place!
            </p>
            <p className="text-lg text-gray-600 mb-6 text-justify">
              DEK Studio's success is due to its employee's dedication to excellent work, customer service that exceeds expectations and a safety program that has led to millions of accident-free hours. Honesty and open communication have empowered DEK Studio's workforce since day one and it shows in our work.
            </p>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">DEK Studio Today!!</h3>
            <p className="text-lg text-gray-600 mb-6 text-justify">
              With projects spanning across the Maldives, Seychelles, Myanmar, Sri Lanka, and Kenya, DEK has established itself as one of the largest MEP service contractors in the region. Our in-house capabilities encompass the entire project lifecycle, from design and build to construction, commissioning, and ongoing service. Additionally, we now offer specialized engineering services, providing custom solutions for aluminum and steel fabrication to meet diverse architectural and structural requirements. At DEK, we work every day to provide innovative solutions and exceptional service to meet your ever-changing needs, ensuring quality and sustainability in every project we undertake.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-8 w-fit">
              <div className="flex items-center justify-center bg-blue-600 px-5 py-3 rounded-full shadow-md hover:shadow-blue-600/20 transition-transform hover:-translate-y-1 duration-300">
                <span className="text-white text-xl font-bold mr-2">21+</span>
                <p className="text-white text-sm font-medium whitespace-nowrap">Years of Experience</p>
              </div>
              <div className="flex items-center justify-center bg-blue-600 px-5 py-3 rounded-full shadow-md hover:shadow-blue-600/20 transition-transform hover:-translate-y-1 duration-300">
                <span className="text-white text-xl font-bold mr-2">5</span>
                <p className="text-white text-sm font-medium whitespace-nowrap">Countries</p>
              </div>
              {/* Accident Hours section removed as requested */}
            </div>
          </div>
          <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
            <div className="h-64 overflow-hidden rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <img 
                src="/j2.jpg" 
                alt="HVAC system" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="h-64 overflow-hidden rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <img 
                src="/j3.jpg" 
                alt="Electrical installation" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="h-64 overflow-hidden rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <img 
                src="/journey 2.jpg" 
                alt="Construction site" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="h-64 overflow-hidden rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <img 
                src="/journey 3.jpg" 
                alt="Plumbing installation" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneySection;