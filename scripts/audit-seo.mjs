import fs from 'node:fs';
import path from 'node:path';

const distDir = path.join(process.cwd(), 'dist');
const domain = 'https://jichangindex.blog';

function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === 'assets') continue;
      results.push(...walkHtml(full));
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const htmlFiles = walkHtml(distDir);
const titles = new Map();
const descriptions = new Map();
const issues = [];
const knownPaths = new Set();

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  if (rel === '404.html') continue;
  const route = rel === 'index.html' ? '/' : `/${rel.replace(/\/index\.html$/, '/')}`;
  knownPaths.add(route);
}

let jsonLdCount = 0;
let imgCount = 0;

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  if (rel === '404.html') continue;
  const route = rel === 'index.html' ? '/' : `/${rel.replace(/\/index\.html$/, '/')}`;
  const html = fs.readFileSync(file, 'utf8');

  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() || '';
  const desc = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i)?.[1]?.trim() || '';
  const canon = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i)?.[1]?.trim() || '';
  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];

  if (!title) issues.push({ route, type: 'MISSING_TITLE' });
  else {
    if (titles.has(title)) issues.push({ route, type: 'DUPLICATE_TITLE', with: titles.get(title), title });
    else titles.set(title, route);
  }

  if (!desc) issues.push({ route, type: 'MISSING_DESCRIPTION' });
  else {
    if (descriptions.has(desc)) issues.push({ route, type: 'DUPLICATE_DESCRIPTION', with: descriptions.get(desc) });
    else descriptions.set(desc, route);
  }

  const expectedCanon = `${domain}${route}`;
  if (canon !== expectedCanon) issues.push({ route, type: 'CANONICAL_MISMATCH', canon, expectedCanon });

  if (h1Matches.length === 0) issues.push({ route, type: 'MISSING_H1' });
  if (h1Matches.length > 1) issues.push({ route, type: 'MULTIPLE_H1', count: h1Matches.length });

  const bodyMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const bodyText = (bodyMatch ? bodyMatch[1] : '').replace(/<[^>]+>/g, '').trim();
  if (bodyText.length < 100) issues.push({ route, type: 'THIN_CONTENT', chars: bodyText.length });

  // JSON-LD check
  const ldScripts = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const m of ldScripts) {
    jsonLdCount++;
    try {
      JSON.parse(m[1]);
    } catch (e) {
      issues.push({ route, type: 'INVALID_JSONLD', error: e.message });
    }
  }

  // Image alt check
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)];
  for (const im of imgs) {
    imgCount++;
    const hasAlt = /\balt=["'][^"']+["']/i.test(im[0]);
    if (!hasAlt) issues.push({ route, type: 'MISSING_IMG_ALT', tag: im[0] });
  }

  // Internal link check
  const hrefs = [...html.matchAll(/href=["'](\/[^"'#?]*)(?:[#?][^"']*)?["']/gi)].map((m) => m[1]);
  for (const href of hrefs) {
    if (
      href.startsWith('/assets/') ||
      href.startsWith('/pagefind/') ||
      href === '/favicon.svg' ||
      href === '/sitemap.xml' ||
      href === '/llms.txt' ||
      href === '/pricing.md' ||
      href === '/robots.txt'
    ) {
      continue;
    }
    const normalized = href === '/' ? '/' : href.endsWith('/') ? href : `${href}/`;
    if (!knownPaths.has(normalized)) {
      issues.push({ route, type: 'BROKEN_INTERNAL_LINK', href });
    }
  }
}

// Sitemap check
const sitemapPath = path.join(distDir, 'sitemap.xml');
let sitemapCount = 0;
if (!fs.existsSync(sitemapPath)) {
  issues.push({ route: '/sitemap.xml', type: 'MISSING_SITEMAP' });
} else {
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  sitemapCount = locs.length;
  for (const loc of locs) {
    if (!loc.startsWith(domain)) issues.push({ route: '/sitemap.xml', type: 'BAD_SITEMAP_DOMAIN', loc });
    const p = loc.replace(domain, '');
    if (!knownPaths.has(p)) issues.push({ route: '/sitemap.xml', type: 'SITEMAP_ORPHAN_URL', loc });
  }
}

const report = {
  checkedPages: knownPaths.size,
  sitemapCount,
  jsonLdBlocks: jsonLdCount,
  imagesChecked: imgCount,
  issueCount: issues.length,
  issues,
};

console.log(JSON.stringify(report, null, 2));
if (issues.length > 0) {
  process.exit(1);
}
