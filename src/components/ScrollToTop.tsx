import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop component that scrolls the window to the top when the route changes
 * This ensures that each page starts from the top when navigating
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    let cancelled = false;
    let timeoutId: number | undefined;

    const scrollToHashTarget = (attempt: number) => {
      if (cancelled) return;

      const id = hash.startsWith('#') ? hash.substring(1) : hash;
      const element = id ? document.getElementById(id) : null;

      if (element) {
        element.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }

      // When routes are lazy-loaded, the element might not exist yet on the first effect run.
      // Retry briefly until the target is mounted.
      if (attempt < 25) {
        timeoutId = window.setTimeout(() => scrollToHashTarget(attempt + 1), 50);
      }
    };

    // Only scroll to top if there's no hash in the URL
    if (!hash) {
      // Ensure the scroll happens after the DOM updates
      window.requestAnimationFrame(() => {
        if (cancelled) return;
        window.scrollTo({ top: 0, behavior: 'auto' });
      });
    } else {
      window.requestAnimationFrame(() => scrollToHashTarget(0));
    }

    return () => {
      cancelled = true;
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [pathname, hash]); // Re-run when the path or hash changes

  return null; // This component doesn't render anything
};

export default ScrollToTop;