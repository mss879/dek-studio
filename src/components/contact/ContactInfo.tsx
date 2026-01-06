import React from 'react';
import { Building2, Phone, Mail, MapPin } from 'lucide-react';

const ContactInfo: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Contact details side */}
          <div className="w-full lg:w-1/2">
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Get In Touch</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We're here to answer any questions you may have about our MEP services. Reach out to us and we'll respond as soon as we can. Feel free to contact us by phone, email, or using the form below.
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="transform transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-xl text-blue-600 mr-4 shadow-md">
                      <Building2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">Company Name</h3>
                      <p className="text-gray-600">DEK Studio (Pvt) Ltd</p>
                    </div>
                  </div>
                </div>
                
                <div className="transform transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-xl text-blue-600 mr-4 shadow-md">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">Head Office</h3>
                      <p className="text-gray-600">No 10, Albert Crescent, Colombo 07, Sri Lanka</p>
                    </div>
                  </div>
                </div>
                
                <div className="transform transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-xl text-blue-600 mr-4 shadow-md">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">Telephone</h3>
                      <p className="text-gray-600">
                        <a href="tel:+94112166300" className="hover:text-blue-600 transition-colors">+94 112 166 300</a>
                      </p>
                      
                    </div>
                  </div>
                </div>
                
                <div className="transform transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-xl text-blue-600 mr-4 shadow-md">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">Email</h3>
                      <a href="mailto:info@dek-studio.com" className="text-blue-600 hover:text-blue-800 transition-colors">info@dek-studio.com</a>
                    </div>
                  </div>
                </div>
                
                
              </div>
            </div>
          </div>
          
          {/* Image side */}
          <div className="w-full lg:w-1/2">
            <div className="sticky top-24">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl blur-lg opacity-20 animate-pulse"></div>
                <img 
                  src="Get in TOuch.jpg" 
                  alt="Office interior" 
                  className="rounded-xl shadow-2xl w-full relative z-10"
                />
              </div>
              
              <div className="bg-white rounded-xl shadow-xl p-6 max-w-md mx-auto -mt-16 relative z-20 border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Need Quick Assistance?</h3>
                <p className="text-gray-600 mb-4">Our team is ready to address your queries about our MEP solutions.</p>
                <div className="flex items-center justify-between">
                  <a 
                    href="tel:+94112166300" 
                    className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now
                  </a>
                  <a 
                    href="mailto:info@dek-studio.com" 
                    className="inline-flex items-center justify-center px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Email Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;