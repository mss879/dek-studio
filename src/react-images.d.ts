import 'react';

// React 18 forwards the lowercase native fetchpriority attribute to the DOM.
declare module 'react' {
  interface ImgHTMLAttributes<T> extends HTMLAttributes<T> {
    fetchpriority?: 'high' | 'low' | 'auto';
  }
}
