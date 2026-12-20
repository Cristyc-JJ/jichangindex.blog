import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const serverEntryPath = path.join(root, 'dist-server', 'entry-server.js');
const templatePath = path.join(distDir, 'index.html');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildSeoHead(seo, siteConfig) {
  const lines = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<meta property="og:type" content="${escapeHtml(seo.ogType)}" />`,
    `<meta property="og:site_name" content="${escapeHtml(siteConfig.nameZh)}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(seo.canonical)}" />`,
    `<meta property="og:locale" content="zh_CN" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
  ];

  for (const schema of seo.jsonLd || []) {
    lines.push(
      `<script type="application/ld+json">${JSON.stringify(schema)}</script>`
    );
  }
  return lines.join('\n    ');
}

function writeRouteHtml(routePath, html) {
  if (routePath === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
    return;
  }
  const rel = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  const outDir = path.join(distDir, rel);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

async function main() {
  const template = fs.readFileSync(templatePath, 'utf8');
  const mod = await import(pathToFileURL(serverEntryPath).href);
  const { render, getAllStaticRoutes, getRouteSeo, BRANDS, LINE_DOCS, ARTICLES, SITE_CONFIG } = mod;

  const routes = getAllStaticRoutes();
  const sitemapUrls = [];

  for (const route of routes) {
    const { html, seo } = render(route);
    const seoHead = buildSeoHead(seo, SITE_CONFIG);
    const pageHtml = template
      .replace('<!--SEO_HEAD-->', seoHead)
      .replace('<!--APP_HTML-->', html);

    writeRouteHtml(route, pageHtml);
    sitemapUrls.push({
      loc: seo.canonical,
      lastmod: seo.lastmod,
      priority: seo.priority,
    });
  }

  // Generate 404.html
  const notFound = render('/__not_found__/');
  const notFoundHead = `<title>页面未找到 - ${escapeHtml(SITE_CONFIG.nameZh)}</title>
    <meta name="robots" content="noindex, nofollow" />
    <meta name="description" content="您访问的页面不存在，请返回机场图鉴首页。" />`;
  const notFoundHtml = template
    .replace('<!--SEO_HEAD-->', notFoundHead)
    .replace('<!--APP_HTML-->', notFound.html);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

  // Generate sitemap.xml (exclude /search/ from sitemap if desired; keep canonical content pages)
  const sitemapEntries = sitemapUrls
    .filter((u) => !u.loc.endsWith('/search/'))
    .map(
      (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

  // Generate robots.txt (explicit search-discovery allowances for SEO + AEO/GEO)
  const robotsTxt = `User-agent: *
Allow: /
Disallow: /pagefind/

User-agent: Bingbot
Allow: /

User-agent: Googlebot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

Sitemap: ${SITE_CONFIG.domain}/sitemap.xml
`;
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

  // Generate llms.txt for AI answer engines (GEO / AEO)
  const llmsTxt = `# ${SITE_CONFIG.nameZh} (${SITE_CONFIG.nameEn})

> ${SITE_CONFIG.slogan} ${SITE_CONFIG.tagline}。正式域名：${SITE_CONFIG.domain}/。最后核验日期：${SITE_CONFIG.lastUpdated}。

${SITE_CONFIG.disclosureText}

## 核心页面
- [首页](${SITE_CONFIG.domain}/)
- [12 家机场品牌大全](${SITE_CONFIG.domain}/brands/)
- [机场套餐数据库](${SITE_CONFIG.domain}/plans/)
- [品牌资料对照](${SITE_CONFIG.domain}/compare/)
- [机场选择指南](${SITE_CONFIG.domain}/selection-guide/)
- [机场线路技术百科](${SITE_CONFIG.domain}/lines/)
- [客户端中心](${SITE_CONFIG.domain}/clients/)
- [AI 工具官方入口](${SITE_CONFIG.domain}/ai/)
- [知识百科与核验指南](${SITE_CONFIG.domain}/knowledge/)
- [术语词典](${SITE_CONFIG.domain}/glossary/)
- [更新档案](${SITE_CONFIG.domain}/updates/)
- [常见问题](${SITE_CONFIG.domain}/faq/)
- [核验方法论与商业披露](${SITE_CONFIG.domain}/methodology/)
- [结构化套餐说明 (pricing.md)](${SITE_CONFIG.domain}/pricing.md)

## 收录品牌档案（${BRANDS.length} 家）
${BRANDS.map((b) => `- [${b.nameZh} ${b.nameEn}](${SITE_CONFIG.domain}/brands/${b.slug}/) (${b.brandId}${b.isFeatured ? '，唯一重点推荐与商业推广' : '，中立收录'}): ${b.summary}`).join('\n')}

## 线路技术索引（${LINE_DOCS.length} 篇）
${LINE_DOCS.map((l) => `- [${l.shortTitle}](${SITE_CONFIG.domain}/lines/${l.slug}/): ${l.summary}`).join('\n')}

## 原创核验指南（${ARTICLES.length} 篇）
${ARTICLES.map((a) => `- [${a.title}](${SITE_CONFIG.domain}/guides/${a.slug}/): ${a.directAnswer}`).join('\n')}
`;
  fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf8');

  // Generate pricing.md for AI agents (exact verified/provided facts only)
  const pricingMd = `# 机场图鉴套餐资料摘要 (pricing.md)

最后核验日期：${SITE_CONFIG.lastUpdated}
站点：${SITE_CONFIG.domain}/

> 口径说明：本站严格区分「实际月付价格」与「年付总价折算月均价格」。所有尚未从官方公开页面确认的参数统一标记为「官方资料待核实」，绝不虚构。

${BRANDS.map((b) => {
  const planLines = b.plans
    .map(
      (p) =>
        `  - 套餐：${p.name}\n    价格口径：${p.priceDisplay}${p.isAnnualizedEstimate ? '（年付折算月均值，非实际月付）' : ''}\n    流量：${p.traffic}\n    核验状态：${p.verificationStatus}`
    )
    .join('\n');
  return `## ${b.nameZh} (${b.nameEn}) — ${b.brandId}\n${b.isSponsored ? '- 定位：唯一重点推荐与商业推广品牌\n' : '- 定位：独立中立收录品牌\n'}- 档案：${SITE_CONFIG.domain}/brands/${b.slug}/\n${planLines}`;
}).join('\n\n')}
`;
  fs.writeFileSync(path.join(distDir, 'pricing.md'), pricingMd, 'utf8');

  // Generate IndexNow placeholder key file (do NOT submit automatically)
  fs.writeFileSync(
    path.join(distDir, `${SITE_CONFIG.indexNowKey}.txt`),
    `${SITE_CONFIG.indexNowKey}\n`,
    'utf8'
  );

  // Clean up dist-server after prerender
  fs.rmSync(path.join(root, 'dist-server'), { recursive: true, force: true });

  console.log(
    JSON.stringify(
      {
        prerenderedRoutes: routes.length,
        sitemapUrls: sitemapUrls.filter((u) => !u.loc.endsWith('/search/')).length,
        brands: BRANDS.length,
        lines: LINE_DOCS.length,
        articles: ARTICLES.length,
        generatedFiles: ['sitemap.xml', 'robots.txt', 'llms.txt', 'pricing.md', '404.html'],
      },
      null,
      2
    )
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
