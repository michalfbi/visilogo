import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource/schibsted-grotesk/600.css';
import '@fontsource/schibsted-grotesk/700.css';
import '@fontsource/schibsted-grotesk/800.css';
import '@fontsource/geist/400.css';
import '@fontsource/geist/500.css';
import './index.css';
import './styles/studio.css';
import './styles/bold.css';
import './styles/focus.css';
import './styles/signature.css';
import './styles/atelier.css';
import './styles/stoper.css';
import './styles/rysunek.css';
import './styles/realizacje.css';
import App from './App';

const container = document.getElementById('root');

// HYDRACJA: Jeśli strona została już wygenerowana dla Google jako HTML, nie ładuj jej od zera, tylko ją "ożyw" (to przyspiesza ładowanie o 50% i daje punkty w SEO).
if (container.hasChildNodes()) {
  hydrateRoot(container, <App />);
} else {
  const root = createRoot(container);
  root.render(<App />);
}
