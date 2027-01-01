import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { ShimmerButton } from './ui/shimmer-button';
import PreloadLink from './PreloadLink';
import { useLocation } from 'react-router-dom';

interface MobileNavLinkProps {
  to: string;
  label: string;
  onClick: () => void;
}

const MobileNavLink: React.FC<MobileNavLinkProps> = ({ to, label, onClick }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <PreloadLink 
      to={to} 
      className={`text-lg font-medium transition-colors ${isActive ? 'text-blue-400' : 'text-white hover:text-blue-600'}`}
      onClick={onClick}
    >
      {label}
    </PreloadLink>
  );
};

// Navigation Links Component
interface NavLinksProps {
  textColor?: string;
}

const NavLinks: React.FC<NavLinksProps> = ({ textColor = "text-black" }) => {
  const location = useLocation();
  
  return (
    <>
      <PreloadLink 
        to="/" 
        className={`font-medium transition-colors relative group ${textColor} text-sm lg:text-base ${location.pathname === '/' ? 'text-blue-600' : ''}`}
      >
        <span>Home</span>
        <span className={`absolute -bottom-1 left-0 h-0.5 bg-blue-600 transition-all duration-300 ${location.pathname === '/' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
      </PreloadLink>
      <PreloadLink 
        to="/about" 
        className={`font-medium transition-colors relative group ${textColor} text-sm lg:text-base ${location.pathname === '/about' ? 'text-blue-600' : ''}`}
      >
        <span>About Us</span>
        <span className={`absolute -bottom-1 left-0 h-0.5 bg-blue-600 transition-all duration-300 ${location.pathname === '/about' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
      </PreloadLink>
      <PreloadLink 
        to="/services" 
        className={`font-medium transition-colors relative group ${textColor} text-sm lg:text-base ${location.pathname === '/services' ? 'text-blue-600' : ''}`}
      >
        <span>Our Services</span>
        <span className={`absolute -bottom-1 left-0 h-0.5 bg-blue-600 transition-all duration-300 ${location.pathname === '/services' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
      </PreloadLink>
      <PreloadLink 
        to="/projects" 
        className={`font-medium transition-colors relative group ${textColor} text-sm lg:text-base ${location.pathname === '/projects' ? 'text-blue-600' : ''}`}
      >
        <span>Projects</span>
        <span className={`absolute -bottom-1 left-0 h-0.5 bg-blue-600 transition-all duration-300 ${location.pathname === '/projects' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
      </PreloadLink>
      <PreloadLink 
        to="/gallery" 
        className={`font-medium transition-colors relative group ${textColor} text-sm lg:text-base ${location.pathname === '/gallery' ? 'text-blue-600' : ''}`}
      >
        <span>Gallery</span>
        <span className={`absolute -bottom-1 left-0 h-0.5 bg-blue-600 transition-all duration-300 ${location.pathname === '/gallery' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
      </PreloadLink>
      <PreloadLink
        to="/careers"
        className={`font-medium transition-colors relative group ${textColor} text-sm lg:text-base ${location.pathname === '/careers' ? 'text-blue-600' : ''}`}
      >
        <span>Careers</span>
        <span className={`absolute -bottom-1 left-0 h-0.5 bg-blue-600 transition-all duration-300 ${location.pathname === '/careers' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
      </PreloadLink>
    </>
  );
};

// Social Links Component
interface SocialLinksProps {
  linkClassName?: string;
}

const SocialLinks: React.FC<SocialLinksProps> = ({ linkClassName = "text-white" }) => {
  return (
    <>
      <a 
        href="https://www.facebook.com/profile.php?id=100063909611478" 
        target="_blank" 
        rel="noopener noreferrer" 
        aria-label="Facebook" 
        className={`transition-colors hover:text-blue-400 ${linkClassName}`}
      >
        <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
        </svg>
      </a>
      <a 
        href="#" 
        aria-label="Instagram" 
        className={`transition-colors hover:text-pink-400 ${linkClassName}`}
      >
        <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
        </svg>
      </a>
      <a 
        href="https://www.linkedin.com/company/dek-studio-pvt-ltd/" 
        target="_blank" 
        rel="noopener noreferrer" 
        aria-label="LinkedIn" 
        className={`transition-colors hover:text-blue-400 ${linkClassName}`}
      >
        <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      </a>
    </>
  );
};

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Handle mobile menu ESC key and body scroll
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    
    window.addEventListener('keydown', handleEsc);
    
    // Prevent body scroll when menu is open
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  // Handle mobile menu backdrop click
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      <div className="fixed top-0 left-0 w-full z-40 px-2 sm:px-3 md:px-4 py-3 transition-all duration-300">
        <div className="container mx-auto bg-white/90 backdrop-blur-xl rounded-2xl border border-white/50 shadow-sm transform transition-all duration-300">
          <div className="flex justify-between items-center p-3 sm:p-3 md:p-4">
            <div className="flex items-center">
              <PreloadLink to="/">
                <img 
                  src="/LOGO dek1.png" 
                  alt="DEK Studio Logo" 
                  className="h-[45px] w-auto sm:h-[40px] md:h-[45px] lg:h-[50px] object-contain transition-all duration-300"
                  width="180" 
                  height="50" 
                  loading="eager" 
                  fetchpriority="high"
                />
              </PreloadLink>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-4 xl:space-x-8">
              <NavLinks textColor="text-black" />
            </div>
            
            <div className="flex items-center">
              {/* Desktop Social Links & CTA */}
              <div className="hidden lg:flex items-center space-x-3 lg:space-x-6">
                <div className="hidden lg:flex items-center space-x-3 lg:space-x-4">
                  <SocialLinks linkClassName="text-black" />
                </div>
                
                <div className="hidden lg:block">
                  <ShimmerButton 
                    background="rgba(37, 99, 235, 1)" 
                    shimmerColor="#ffffff" 
                    className="font-medium text-xs sm:text-sm py-1.5 sm:py-2 px-3 sm:px-4 shadow-lg hover:shadow-blue-500/20 transition-all duration-300 transform hover:scale-105"
                    borderRadius="9999px"
                    onClick={() => window.location.href = '/contact'}
                  >
                    <span className="whitespace-pre-wrap text-center text-xs sm:text-sm font-medium leading-none tracking-tight text-white flex items-center">
                      Get in touch
                      <svg className="w-3 h-3 ml-1 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                      </svg>
                    </span>
                  </ShimmerButton>
                </div>
              </div>
              
              {/* Mobile menu button */}
              <button 
                className="lg:hidden p-1.5 sm:p-2 rounded-full bg-blue-600 backdrop-blur-md text-white hover:bg-blue-700 transition-colors shadow-md"
                onClick={() => setIsMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      <div 
        className={`fixed inset-0 z-50 bg-black/70 backdrop-blur-md transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100' : 'invisible opacity-0 pointer-events-none'
        }`}
        onClick={handleBackdropClick}
      >
        <div 
          className={`absolute top-0 right-0 h-full w-[85vw] max-w-sm bg-gradient-to-br from-blue-900/90 to-gray-900/90 backdrop-blur-md shadow-xl transform transition-transform duration-300 ease-in-out ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-6 h-full overflow-y-auto flex flex-col">
            <div className="flex justify-between items-center mb-8">
              <PreloadLink to="/" onClick={() => setIsMenuOpen(false)}>
                <img 
                  src="/LOGO dek1.png" 
                  alt="DEK Studio Logo" 
                  className="h-[40px] w-auto object-contain" 
                  width="160"
                  height="45"
                  loading="eager"
                />
              </PreloadLink>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <nav className="flex flex-col space-y-6 mb-8">
              <MobileNavLink to="/" label="Home" onClick={() => setIsMenuOpen(false)} />
              <MobileNavLink to="/about" label="About Us" onClick={() => setIsMenuOpen(false)} />
              <MobileNavLink to="/services" label="Our Services" onClick={() => setIsMenuOpen(false)} />
              <MobileNavLink to="/projects" label="Projects" onClick={() => setIsMenuOpen(false)} />
              <MobileNavLink to="/gallery" label="Gallery" onClick={() => setIsMenuOpen(false)} />
              <MobileNavLink to="/careers" label="Careers" onClick={() => setIsMenuOpen(false)} />
            </nav>
            
            <div className="flex items-center justify-center space-x-6 mb-8">
              <SocialLinks />
            </div>
            
            <div className="mt-auto">
              <ShimmerButton 
                background="rgba(37, 99, 235, 1)" 
                shimmerColor="#ffffff" 
                className="w-full font-medium text-sm py-3 px-4 shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
                borderRadius="9999px"
                onClick={() => {
                  window.location.href = '/contact';
                  setIsMenuOpen(false);
                }}
              >
                <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white flex items-center justify-center">
                  Get in touch
                  <svg className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </span>
              </ShimmerButton>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;