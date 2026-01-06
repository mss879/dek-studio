import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop component that scrolls the window to the top when the route changes
 * This ensures that each page starts from the top when navigating
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Only scroll to top if there's no hash in the URL
    if (!hash) {
      // Use requestAnimationFrame to ensure the scroll happens after the DOM updates
      window.requestAnimationFrame(() => {
        window.scrollTo({
          top: 0,
          behavior: 'instant' // Use 'instant' instead of 'smooth' to prevent animation triggers
        });
      });
    } else {
      // If there is a hash, scroll to that element
      const element = document.getElementById(hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'instant' });
      }
    }
  }, [pathname, hash]); // Re-run when the path or hash changes

  return null; // This component doesn't render anything
};

export default ScrollToTop;