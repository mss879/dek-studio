import React, { useEffect, useState } from "react";
import { ShimmerButton } from "../components/ui/shimmer-button";
import PreloadLink from "./PreloadLink";
import { ArrowRight } from "lucide-react";

// Slideshow images
const slideImages = [
  "/hero slide 1.jpg",
  "/hero slide 2.jpg",
  "/hero slide 3.jpg",
  "/hero slide 4.jpg"
];

interface HeroSectionProps {
  onLoaded?: () => void;
}

const preloadImage = (src: string): Promise<void> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
};

const HeroSection: React.FC<HeroSectionProps> = ({ onLoaded }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [outgoingSlide, setOutgoingSlide] = useState<number | null>(null);
  const [transitionOn, setTransitionOn] = useState(false);

  // Signal when the hero has something ready to render
  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      // Make sure at least the first slide is loaded before we remove the loader.
      await preloadImage(slideImages[0]);
      if (!cancelled) {
        onLoaded?.();
      }

      // Warm the rest of the slides in the background.
      slideImages.slice(1).forEach((src) => {
        preloadImage(src);
      });
    };

    run();

    return () => {
      cancelled = true;
    };
  }, [onLoaded]);
  
  // Function to switch to next slide
  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);

    setOutgoingSlide(currentSlide);
    setTransitionOn(false);
    setCurrentSlide((prev) => (prev === slideImages.length - 1 ? 0 : prev + 1));

    // Start the opacity transition on the next frame
    requestAnimationFrame(() => setTransitionOn(true));

    // End transition
    setTimeout(() => {
      setOutgoingSlide(null);
      setTransitionOn(false);
      setIsAnimating(false);
    }, 1100);
  };
  
  // Auto slideshow timer
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    
    return () => clearInterval(timer);
  }, []);
  
  return (
    <div className="relative h-screen w-full overflow-hidden bg-black rounded-b-[2rem] md:rounded-b-[3rem] z-20 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.8)]">
      {/* Slideshow container */}
      <div className="absolute inset-0 w-full h-full">
        {outgoingSlide !== null && (
          <div
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              transitionOn ? 'opacity-0 z-0' : 'opacity-100 z-10'
            }`}
          >
            <img
              src={slideImages[outgoingSlide]}
              alt={`Hero background ${outgoingSlide + 1}`}
              className="absolute inset-0 w-full h-full object-cover"
              decoding="async"
              loading="eager"
              width={1920}
              height={1080}
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent sm:from-black/80 sm:via-black/50"></div>
          </div>
        )}

        <div
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            outgoingSlide !== null && !transitionOn ? 'opacity-0 z-0' : 'opacity-100 z-10'
          }`}
        >
          <img
            key={currentSlide}
            src={slideImages[currentSlide]}
            alt={`Hero background ${currentSlide + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[8000ms] ease-linear ${
              outgoingSlide === null ? 'scale-110' : transitionOn ? 'scale-110' : 'scale-100'
            }`}
            decoding="async"
            loading="eager"
            fetchPriority={currentSlide === 0 ? 'high' : 'auto'}
            width={1920}
            height={1080}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent sm:from-black/80 sm:via-black/50"></div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 right-4 sm:bottom-12 sm:right-8 md:right-16 z-30 flex space-x-2 sm:space-x-3">
        {slideImages.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (isAnimating || index === currentSlide) return;
              setIsAnimating(true);
              setOutgoingSlide(currentSlide);
              setTransitionOn(false);
              setCurrentSlide(index);

              requestAnimationFrame(() => setTransitionOn(true));

              setTimeout(() => {
                setOutgoingSlide(null);
                setTransitionOn(false);
                setIsAnimating(false);
              }, 1100);
            }}
            className={`h-1.5 transition-all duration-500 rounded-full cursor-pointer ${
              index === currentSlide 
                ? "bg-blue-500 w-8 sm:w-12" 
                : "bg-white/30 w-4 sm:w-6 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      
      {/* Content */}
      <div className="relative h-full flex items-center z-20">
        <div className="container mx-auto px-4 sm:px-6 md:px-4 pt-20 sm:pt-24">
          <div className="w-full md:w-fit max-w-4xl bg-black/40 backdrop-blur-md rounded-2xl md:rounded-3xl p-6 sm:p-8 md:py-12 md:pr-12 md:pl-10 border border-white/10 shadow-2xl mt-8 sm:mt-0">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 md:mb-8 tracking-tighter">
              Leading Electro-Mechanical
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white">
                Construction Service Provider
              </span>
            </h1>
            
            <div className="h-1 bg-blue-500 mb-6 md:mb-8 transition-all duration-700 delay-500 w-16 md:w-24 opacity-100"></div>

            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 mb-8 md:mb-10 max-w-xl md:max-w-2xl font-light leading-relaxed transition-all duration-700 delay-500 opacity-100 translate-y-0">
              DEK Studio (Pvt) Ltd delivers end-to-end MEP solutions with a focus on quality, innovation, and client satisfaction globally.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 transition-all duration-700 delay-700 opacity-100 translate-y-0">
              <ShimmerButton 
                 background="rgba(37, 99, 235, 1)" 
                 shimmerColor="#ffffff" 
                 className="py-3 px-6 sm:px-8 w-full sm:w-auto"
                 onClick={() => window.location.href = "/projects"}
              >
                <span className="text-white font-medium flex items-center justify-center text-base sm:text-lg relative z-10">
                  Our Projects
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                </span>
              </ShimmerButton>
              
              <PreloadLink to="/contact" className="w-full sm:w-auto">
                <button 
                  className="px-6 sm:px-8 py-3 sm:py-3.5 rounded-full border border-white/30 text-white font-medium hover:bg-white/10 hover:border-white transition-all duration-300 backdrop-blur-sm flex items-center justify-center text-base sm:text-lg w-full group"
                >
                  Contact Us
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 ml-2">→</span>
                </button>
              </PreloadLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
