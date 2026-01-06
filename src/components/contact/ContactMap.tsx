import React from 'react';
import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react';

const ContactMap: React.FC = () => {
  // DEK Studio precise coordinates (corrected)
  const latitude = 6.9091361;
  const longitude = 79.8616757;

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
            Visit Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Location</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Visit our head office in Colombo, Sri Lanka.
          </p>
        </div>
        
        <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[600px] border border-gray-200">
          {/* Interactive Google Map with exact location and red pin */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4848.282455136205!2d79.85920833846032!3d6.909507311222911!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2591629c20487%3A0x21f3bc0ab2d57113!2sDEK%20Studio%20(Pvt)%20Ltd!5e0!3m2!1sen!2slk!4v1746507804348!5m2!1sen!2slk"
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="DEK Studio Office Location"
            className="absolute inset-0"
          ></iframe>
          
          <div className="absolute left-4 top-4 z-10 flex flex-col gap-4">
            <div className="bg-white p-6 rounded-2xl shadow-xl max-w-sm border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-lg text-blue-600 mr-4">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">DEK Studio (Pvt) Ltd</h3>
                  <p className="text-gray-600 text-sm">Head Office</p>
                </div>
              </div>
              <p className="text-gray-700 mb-4">
                No 10, Albert Crescent, Colombo 07, Sri Lanka
              </p>
              <div className="space-y-2 mb-4">
                <div className="flex items-center">
                  <Phone className="h-4 w-4 text-blue-600 mr-2" />
                  <a href="tel:+94112166300" className="text-gray-700 hover:text-blue-600 transition-colors">
                    +94 112 166 300
                  </a>
                </div>
                <div className="flex items-center">
                  <Mail className="h-4 w-4 text-blue-600 mr-2" />
                  <a href="mailto:info@dek-studio.com" className="text-gray-700 hover:text-blue-600 transition-colors">
                    info@dek-studio.com
                  </a>
                </div>
              </div>
              <a 
                href="https://maps.app.goo.gl/t3ZZ7kYmBoYRqFjZ7"
                target="_blank"
                rel="noopener noreferrer" 
                className="flex items-center justify-center w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mt-2"
              >
                Get directions
                <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </div>
          </div>
          
          {/* Map overlay gradient */}
          <div className="absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-white/20 to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

export default ContactMap;