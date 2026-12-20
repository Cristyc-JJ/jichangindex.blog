import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';

import './styles/tokens.css';
import './styles/reset.css';
import './styles/typography.css';
import './styles/layout.css';
import './styles/navigation.css';
import './styles/components.css';
import './styles/homepage.css';
import './styles/brand-directory.css';
import './styles/brand-detail.css';
import './styles/database.css';
import './styles/article.css';
import './styles/motion.css';
import './styles/responsive.css';

const container = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

if (container.hasChildNodes() && !container.innerHTML.includes('<!--APP_HTML-->')) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
