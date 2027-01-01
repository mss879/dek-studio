import React from 'react';
import { Building2, Mail, Phone, MapPin } from 'lucide-react';
import PreloadLink from './PreloadLink';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Building2 className="h-6 w-6 text-blue-400" />
              <span className="font-bold text-xl">DEK Studio</span>
            </div>
            <p className="text-gray-400 mb-6">
              A client-oriented contracting company specializing in integrated Mechanical, Electrical, and Plumbing (MEP) services across Maldives, Seychelles, Kenya, and Sri Lanka.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/profile.php?id=100063909611478" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-gray-400 hover:text-blue-400">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="https://www.linkedin.com/company/dek-studio-pvt-ltd/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-400 hover:text-blue-400">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-blue-400">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><PreloadLink to="/" className="text-gray-400 hover:text-blue-400 transition-colors">Home</PreloadLink></li>
              <li><PreloadLink to="/about" className="text-gray-400 hover:text-blue-400 transition-colors">About Us</PreloadLink></li>
              <li><PreloadLink to="/services" className="text-gray-400 hover:text-blue-400 transition-colors">Services</PreloadLink></li>
              <li><PreloadLink to="/projects" className="text-gray-400 hover:text-blue-400 transition-colors">Projects</PreloadLink></li>
              <li><PreloadLink to="/careers" className="text-gray-400 hover:text-blue-400 transition-colors">Careers</PreloadLink></li>
              <li><PreloadLink to="/contact" className="text-gray-400 hover:text-blue-400 transition-colors">Contact</PreloadLink></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li><PreloadLink to="/services#mechanical" className="text-gray-400 hover:text-blue-400 transition-colors">Mechanical Services</PreloadLink></li>
              <li><PreloadLink to="/services#electrical" className="text-gray-400 hover:text-blue-400 transition-colors">Electrical Services</PreloadLink></li>
              <li><PreloadLink to="/services#plumbing" className="text-gray-400 hover:text-blue-400 transition-colors">Plumbing Services</PreloadLink></li>
              <li><PreloadLink to="/services#fire-protection" className="text-gray-400 hover:text-blue-400 transition-colors">Fire Protection Services</PreloadLink></li>
              <li><PreloadLink to="/services#specialized" className="text-gray-400 hover:text-blue-400 transition-colors">Specialized Engineering Services</PreloadLink></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-blue-400 mr-3 mt-1" />
                <span className="text-gray-400">No 10, Albert Crescent, Colombo 07, Sri Lanka</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-400">+94 112 166 300</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-blue-400 mr-3" />
                <a href="mailto:info@dek-studio.com" className="text-gray-400 hover:text-blue-400 transition-colors">info@dek-studio.com</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left order-2 md:order-1">
              <p className="text-gray-400 text-sm">© {new Date().getFullYear()} DEK Studio (Pvt) Ltd. All rights reserved.</p>
            </div>
            
            <div className="order-1 md:order-2">
              <p className="text-gray-400 text-sm flex items-center justify-center gap-2">
                Powered by
                <a
                  href="https://www.arcai.agency/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-80 flex items-center"
                >
                  <img src="/arcfooterlogo.png" alt="ARC AI" className="h-9 w-auto mt-1.5" />
                </a>
              </p>
            </div>

            <div className="mt-4 md:mt-0 order-3 text-center md:text-right">
              <ul className="flex justify-center md:justify-end space-x-6">
                <li><a href="/privacy-policy" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Privacy Policy</a></li>
                <li><a href="/terms-of-service" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;