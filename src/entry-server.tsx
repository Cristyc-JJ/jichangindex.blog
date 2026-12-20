import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { App } from './App';
import { getAllStaticRoutes, getRouteSeo } from './seo/routeMeta';
import { BRANDS } from './data/brands';
import { LINE_DOCS } from './data/lines';
import { CLIENTS } from './data/clients';
import { AI_TOOLS } from './data/aiTools';
import { ARTICLES } from './data/articles';
import { SITE_CONFIG } from './data/site';

export function render(url: string) {
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
  const seo = getRouteSeo(url);
  return { html, seo };
}

export { getAllStaticRoutes, getRouteSeo, BRANDS, LINE_DOCS, CLIENTS, AI_TOOLS, ARTICLES, SITE_CONFIG };
