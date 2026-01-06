/**
 * Preloads a page by creating a hidden iframe
 * @param url The URL to preload
 */
export const preloadPage = (url: string): void => {
  // Create a hidden iframe to preload the route
  const iframe = document.createElement('iframe');
  iframe.src = url;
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
};

/**
 * Preloads multiple pages
 * @param urls Array of URLs to preload
 */
export const preloadPages = (urls: string[]): void => {
  urls.forEach(url => {
    setTimeout(() => {
      preloadPage(url);
    }, 100); // Stagger the preloads slightly
  });
};