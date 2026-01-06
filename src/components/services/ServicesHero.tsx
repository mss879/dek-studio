import React from 'react';

const ServicesHero: React.FC = () => {
  return (
    <section className="relative pt-36 pb-24 bg-gradient-to-b from-gray-900 to-blue-900 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581092160607-ee22621dd758?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80')] bg-cover bg-center opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/95 to-blue-900/70"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply blur-3xl opacity-20"></div>
      <div className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply blur-3xl opacity-10"></div>
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5 bg-repeat"></div>

      <div className="container mx-auto px-6 relative">
        <div className="max-w-3xl relative">
          <div className="inline-block mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-12 h-0.5 bg-blue-400"></div>
              <span className="text-blue-400 font-medium text-sm uppercase tracking-wider">What We Do</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-500">Services</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
            Comprehensive MEP solutions tailored to meet the unique requirements of your project, delivered with precision and expertise.
          </p>
          
          {/* Decorative element */}
          <div className="absolute -right-16 lg:right-[-25rem] -top-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </section>
  );
};

export default ServicesHero;