import React from 'react';

const ContactHero: React.FC = () => {
  return (
    <section className="relative pt-36 pb-24 bg-gradient-to-b from-gray-900 to-blue-900 overflow-hidden">
      {/* Background with animated particles effect */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1174&q=80')] bg-cover bg-center opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/95 to-blue-900/70"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply blur-3xl opacity-20"></div>
      <div className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply blur-3xl opacity-10"></div>
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5 bg-repeat"></div>

      <div className="container mx-auto px-6 relative">
        <div className="max-w-3xl relative z-10">
          <div className="inline-block mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-12 h-0.5 bg-blue-400"></div>
              <span className="text-blue-400 font-medium text-sm uppercase tracking-wider">Get In Touch</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Let's Start <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-500">A Conversation</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
            Reach out to our team and discover how DEK Studio's expertise in MEP solutions can bring your vision to life.
          </p>
          
          {/* Contact quick links */}
          <div className="flex flex-wrap gap-4 mt-8">
            <a href="tel:+94112166341" className="inline-flex items-center bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white hover:bg-white/20 transition-colors">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
              </svg>
              +94 112 166 300
            </a>
            <a href="mailto:info@dek-studio.com" className="inline-flex items-center bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white hover:bg-white/20 transition-colors">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
              info@dek-studio.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;