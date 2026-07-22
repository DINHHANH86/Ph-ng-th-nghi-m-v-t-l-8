// Safe patch for window.fetch in environment where window.fetch only has a getter
try {
  const target = window;
  const desc = Object.getOwnPropertyDescriptor(target, 'fetch') ||
               (Object.getPrototypeOf(target) ? Object.getOwnPropertyDescriptor(Object.getPrototypeOf(target), 'fetch') : null);
  if (desc && !desc.set) {
    let _fetch = desc.get ? desc.get.call(window) : window.fetch;
    Object.defineProperty(window, 'fetch', {
      get: () => _fetch,
      set: (v) => { _fetch = v; },
      configurable: true,
      enumerable: true
    });
  }
} catch (e) {
  console.warn('Fetch property patch in main.tsx:', e);
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
