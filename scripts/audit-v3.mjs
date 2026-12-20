import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const serverEntryPath = path.join(root, 'dist-server', 'entry-server.js');

function countEffectiveChars(text) {
  if (!text) return 0;
  // Exclude URLs, markdown symbols, whitespace
  const cleaned = String(text)
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[`*_#>\[\]()|~]/g, '')
    .replace(/\s+/g, '');
  return cleaned.length;
}

function countArticleBodyChars(article) {
  let total = 0;
  total += countEffectiveChars(article.directAnswer);
  for (const sec of article.sections || []) {
    total += countEffectiveChars(sec.heading);
    for (const p of sec.paragraphs || []) total += countEffectiveChars(p);
    for (const b of sec.bullets || []) total += countEffectiveChars(b);
    if (sec.table) {
      for (const h of sec.table.headers || []) total += countEffectiveChars(h);
      for (const row of sec.table.rows || []) {
        for (const cell of row) total += countEffectiveChars(cell);
      }
    }
    if (sec.callout) {
      total += countEffectiveChars(sec.callout.title);
      total += countEffectiveChars(sec.callout.text);
    }
  }
  for (const f of article.faqs || []) {
    total += countEffectiveChars(f.question);
    total += countEffectiveChars(f.answer);
  }
  return total;
}

async function main() {
  if (!fs.existsSync(serverEntryPath)) {
    console.error('dist-server/entry-server.js not found. Run npm run build:server first.');
    process.exit(1);
  }
  const mod = await import(pathToFileURL(serverEntryPath).href);
  const { ARTICLES, BRANDS, LINE_DOCS, CLIENTS, AI_TOOLS, getAllStaticRoutes } = mod;

  const articleStats = ARTICLES.map((a) => {
    const chars = countArticleBodyChars(a);
    return { slug: a.slug, title: a.title, chars, meets4000: chars >= 4000 };
  });

  const meets4000Count = articleStats.filter((s) => s.meets4000).length;
  const below4000Count = articleStats.length - meets4000Count;

  // Brand logo check
  const brandLogoStats = BRANDS.map((b) => ({
    brandId: b.brandId,
    slug: b.slug,
    name: b.nameZh,
    logoVerified: Boolean(b.logoUrl) && fs.existsSync(path.join(root, 'public', b.logoUrl.replace(/^\//, ''))),
    planCount: b.plans.length,
    verificationStatus: b.verificationStatus,
  }));

  const aiLogoVerified = (AI_TOOLS || []).filter(
    (t) => Boolean(t.logoUrl) && fs.existsSync(path.join(root, 'public', t.logoUrl.replace(/^\//, '')))
  ).length;
  const clientLogoVerified = (CLIENTS || []).filter(
    (c) => Boolean(c.logoUrl) && fs.existsSync(path.join(root, 'public', c.logoUrl.replace(/^\//, '')))
  ).length;

  console.log(
    JSON.stringify(
      {
        totalRoutes: getAllStaticRoutes().length,
        brands: BRANDS.length,
        brandLogosVerified: brandLogoStats.filter((b) => b.logoVerified).length,
        aiTools: (AI_TOOLS || []).length,
        aiLogosVerified: aiLogoVerified,
        clients: (CLIENTS || []).length,
        clientLogosVerified: clientLogoVerified,
        lineDocs: LINE_DOCS.length,
        articles: articleStats.length,
        articlesMeeting4000: meets4000Count,
        articlesBelow4000: below4000Count,
        articleStats,
        brandLogoStats,
      },
      null,
      2
    )
  );
}

main();
