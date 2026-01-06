import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.tsx';
import './index.css';
import { initAnimations } from './lib/animationObserver.ts';

// Initialize animation observers after first paint/idle time
const scheduleInitAnimations = () => {
  if (typeof window === 'undefined') return;

  const run = () => {
    // Run after initial paint to keep first render fast
    requestAnimationFrame(() => initAnimations());
  };

  if ('requestIdleCallback' in window) {
    (window as unknown as { requestIdleCallback: (cb: () => void) => number }).requestIdleCallback(run);
  } else {
    setTimeout(run, 1);
  }
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>
);

scheduleInitAnimations();