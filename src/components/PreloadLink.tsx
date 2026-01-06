import React, { useState } from 'react';
import { Link, LinkProps, useNavigate } from 'react-router-dom';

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
    
    // Create a hidden iframe to preload the route
    const iframe = document.createElement('iframe');
    iframe.src = typeof to === 'string' ? to : '';
    iframe.style.position = 'absolute';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = 'none';
    iframe.style.visibility = 'hidden';
    
    document.body.appendChild(iframe);
    
    // Remove the iframe after it has loaded
    iframe.onload = () => {
      setTimeout(() => {
        document.body.removeChild(iframe);
      }, 100);
    };
    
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