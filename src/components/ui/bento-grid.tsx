import { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "../../lib/utils";

interface BentoGridProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
  className?: string;
}

interface BentoCardProps extends ComponentPropsWithoutRef<"div"> {
  title: string;
  description: string;
  icon: ReactNode;
  className?: string;
  href?: string;
  cta?: string;
  background?: ReactNode;
  image?: string;
}

export const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div
      className={cn(
        "grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const BentoCard = ({
  title,
  description,
  icon,
  className,
  href,
  cta = "Learn more",
  background,
  image,
  ...props
}: BentoCardProps) => (
  <div
    className={cn(
      "group relative flex flex-col justify-between overflow-hidden rounded-xl h-[320px] md:h-[360px]",
      // light styles
      "transform-gpu hover:shadow-2xl transition-all duration-500 hover:translate-y-[-8px]",
      // dark styles
      "dark:border dark:border-gray-700",
      className,
    )}
    {...props}
  >
    {/* Background image */}
    {image && (
      <div className="absolute inset-0 z-0">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-black/60 group-hover:opacity-90 transition-opacity duration-300"></div>
      </div>
    )}
    
    {/* Icon and content */}
    <div className="z-10 flex flex-col gap-4 p-6 h-full justify-between relative">
      <div>
        <div className="flex items-center justify-center w-14 h-14 bg-blue-600/80 backdrop-blur-sm p-3 rounded-lg mb-6 text-white shadow-lg shadow-blue-600/20 transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
          {title}
        </h3>
        <p className="text-white/80 text-base leading-relaxed">{description}</p>
      </div>

      {href && (
        <div className="z-10">
          <a 
            href={href} 
            className="text-blue-300 font-medium hover:text-blue-100 inline-flex items-center group"
          >
            <span className="relative">
              {cta}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-300 group-hover:w-full transition-all duration-300"></span>
            </span>
            <svg className="w-4 h-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </a>
        </div>
      )}
    </div>
    
    {/* Glowing border effect */}
    <div className="absolute inset-0 border border-blue-500/0 rounded-xl group-hover:border-blue-500/20 transition-colors duration-500"></div>
    
    {/* Hover effect overlay */}
    <div className="absolute inset-0 z-0 bg-gradient-to-t from-blue-900/60 via-blue-800/30 to-blue-700/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
  </div>
);