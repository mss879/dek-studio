/**
 * Sets up intersection observers for elements with the 'animate-on-scroll' class
 * This allows for triggering animations only when elements are in the viewport
 */
export const setupAnimationObservers = (): void => {
  // Create an intersection observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // Add 'visible' class when element is in view
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        
        // Once the animation has played, we can stop observing this element
        // This prevents animations from replaying when scrolling back up
        observer.unobserve(entry.target);
      }
    });
  }, {
    // Start animation when element is 10% visible
    threshold: 0.1,
    // Start animation slightly before element enters viewport
    rootMargin: '0px 0px -50px 0px'
  });

  // Find all elements with the animate-on-scroll class
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  
  // Observe each element
  animatedElements.forEach(element => {
    observer.observe(element);
  });
};

/**
 * Initializes animation observers when the DOM is loaded
 */
export const initAnimations = (): void => {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupAnimationObservers);
  } else {
    setupAnimationObservers();
  }
};