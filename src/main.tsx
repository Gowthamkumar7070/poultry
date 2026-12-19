import '@fontsource/noto-sans-telugu/telugu-400.css';
import '@fontsource/noto-sans-telugu/telugu-700.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/fraunces/standard.css';
import '@fontsource-variable/fraunces/standard-italic.css';
import '@fontsource/caveat/latin-600.css';
import '@/styles/globals.css';
import '@/styles/sections.css';
import '@/styles/motion.css';
import '@/styles/basket.css';
import '@/styles/shop.css';
import '@/styles/scene.css';
import '@/styles/films.css';
import '@/styles/experience.css';
import '@/styles/scale.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js').catch(() => {
      // The connected storefront remains available if installation is disabled.
    });
  });
}
