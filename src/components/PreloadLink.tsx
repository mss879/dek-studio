import React, { useState } from 'react';
import { Link, LinkProps, useNavigate } from 'react-router-dom';
import { prefetchRoute } from '../lib/routePrefetch';

interface PreloadLinkProps extends LinkProps {
  preloadDelay?: number;
}

const PreloadLink: React.FC<PreloadLinkProps> = ({ 
  to, 
  children, 
  preloadDelay = 200, 
  onClick,
  ...props 
}) => {
  const [prefetched, setPrefetched] = useState(false);
  const navigate = useNavigate();
  
  const handlePrefetch = () => {
    if (prefetched) return;

    if (typeof to === 'string') {
      prefetchRoute(to);
    }
    
    setPrefetched(true);
  };

  // Custom click handler to ensure scroll position is reset before navigation
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (onClick) {
      onClick(e);
    }
    
    // If it's not prevented by another handler and it's a string path
    if (!e.defaultPrevented && typeof to === 'string') {
      e.preventDefault();
      
      // First scroll to top instantly
      window.scrollTo({
        top: 0,
        behavior: 'instant'
      });
      
      // Then navigate after a very short delay to ensure scroll completes first
      setTimeout(() => {
        navigate(to);
      }, 10);
    }
  };
  
  return (
    <Link 
      to={to} 
      onMouseEnter={() => {
        // Start preloading after a short delay when hovering
        setTimeout(handlePrefetch, preloadDelay);
      }}
      onTouchStart={handlePrefetch}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Link>
  );
};

export default PreloadLink;