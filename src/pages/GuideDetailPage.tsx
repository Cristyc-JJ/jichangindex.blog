import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { ARTICLES, getArticleBySlug } from '../data/articles';
import { getFeaturedBrand } from '../data/brands';
import { LINE_DOCS } from '../data/lines';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BrandLogo } from '../components/BrandLogo';

export const GuideDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;
  const [activeId, setActiveId] = useState<string>('');
  const featured = getFeaturedBrand();

  useEffect(() => {
    if (!article) return;
    const ids = [...article.sections.map((s) => s.id), ...(article.faqs.length > 0 ? ['faq'] : [])];
    if (ids.length > 0) setActiveId(ids[0]);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-88px 0px -65% 0px', threshold: 0.01 }
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [article]);

  if (!article) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <h1 className="page-title">未找到该知识文章</h1>
        <Link to="/knowledge/" className="btn btn--primary" style={{ marginTop: 18 }}>
          <ArrowLeft size={15} /> 返回知识百科
        </Link>
      </div>
    );
  }

  const relatedLines = LINE_DOCS.filter((l) => article.relatedLineSlugs.includes(l.slug));
  const sameCategory = ARTICLES.filter((a) => a.slug !== article.slug && a.category === article.category).slice(0, 4);
  const moreArticles = sameCategory.length >= 3 ? sameCategory : ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 4);

  return (
    <div className="container section section--tight">
      <Breadcrumbs items={[{ label: '首页', to: '/' }, { label: '知识百科', to: '/knowledge/' }, { label: article.title }]} />

      {/* Mobile collapsible TOC */}
      <details className="article-mobile-toc">
        <summary>展开文章目录（{article.sections.length} 节）</summary>
        <nav className="dossier-nav" style={{ marginTop: 10 }} aria-label="移动端文章目录">
          {article.sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}>{s.heading}</a>
          ))}
          {article.faqs.length > 0 && <a href="#faq">常见问题（FAQ）</a>}
        </nav>
      </details>

      <div className="article-layout">
        {/* Left Sticky TOC Rail with Scroll-Spy Active Highlight */}
        <aside className="article-rail article-rail--left">
          <div className="card card--pad">
            <h2 style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 10 }}>
              文章目录
            </h2>
            <nav className="dossier-nav" aria-label="文章章节目录">
              {article.sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={activeId === s.id ? 'is-active' : undefined}
                >
                  {s.heading}
                </a>
              ))}
              {article.faqs.length > 0 && (
                <a href="#faq" className={activeId === 'faq' ? 'is-active' : undefined}>
                  常见问题（FAQ）
                </a>
              )}
            </nav>
          </div>
        </aside>

        {/* Center Editorial Prose (adaptive up to 880px-920px) */}
        <article className="article-body">
          <header className="article-header">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <span className="badge badge--cobalt">{article.category}</span>
              <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>发布 {article.publishedAt}</span>
              <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>更新 {article.updatedAt}</span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{article.readingTime}</span>
            </div>
            <h1 className="page-title">{article.title}</h1>
            <div className="callout callout--answer">
              <strong>核心结论：</strong>{article.directAnswer}
            </div>
          </header>

          {article.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="article-section">
              <h2>{sec.heading}</h2>
              {sec.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
              {sec.bullets && <ul>{sec.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              {sec.table && (
                <div className="db-table-wrap">
                  <table className="db-table">
                    <thead>
                      <tr>{sec.table.headers.map((h) => <th key={h}>{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((row, ri) => (
                        <tr key={ri}>
                          {row.map((cell, ci) => (
                            <td key={ci} style={ci === 0 ? { fontWeight: 600, color: 'var(--text-primary)' } : undefined}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {sec.callout && (
                <div className="callout callout--disclosure">
                  <strong style={{ display: 'block', marginBottom: 4 }}>{sec.callout.title}</strong>
                  {sec.callout.text}
                </div>
              )}
            </section>
          ))}

          {article.faqs.length > 0 && (
            <section id="faq" className="article-section">
              <h2>常见问题（FAQ）</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {article.faqs.map((faq, i) => (
                  <details
                    key={i}
                    open={i === 0}
                    style={{
                      borderRadius: 'var(--radius-md)',
                      padding: '14px 18px',
                      background: 'var(--bg-canvas)',
                    }}
                  >
                    <summary style={{ fontSize: 15, fontWeight: 700, cursor: 'pointer', color: 'var(--text-primary)' }}>
                      {faq.question}
                    </summary>
                    <p style={{ marginTop: 8, fontSize: 14.5 }}>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Right Sticky Related Data Rail — Brand block features EdgeNova only */}
        <aside className="article-rail">
          <div className="card card--pad" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <span className="badge badge--champagne">重点推荐 · 商业推广</span>
            </div>
            <Link
              to={`/brands/${featured.slug}/`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: 10,
                borderRadius: 12,
                background: 'var(--bg-canvas)',
              }}
            >
              <BrandLogo brand={featured} size="sm" />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 13.5 }}>{featured.nameZh} {featured.nameEn}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{featured.brandId} · 5 档方案</div>
              </div>
            </Link>
            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              年付用券折算约 ¥5.9/月（45GB/月，非实际月付价）；限时体验月付 ¥15/月。
            </div>
            <div style={{ display: 'flex', gap: 8, paddingTop: 2, flexWrap: 'wrap' }}>
              <Link to={`/brands/${featured.slug}/`} className="tag-chip">完整档案</Link>
              <a
                href={featured.registerUrl}
                target="_blank"
                rel="nofollow sponsored noopener noreferrer"
                className="tag-chip"
                style={{ color: 'var(--brand-primary)', fontWeight: 600 }}
              >
                官方入口 <ExternalLink size={11} style={{ marginLeft: 3 }} />
              </a>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, paddingTop: 6 }}>
              <Link to="/plans/" className="tag-chip">套餐数据库</Link>
              <Link to="/compare/" className="tag-chip">品牌对照</Link>
              {relatedLines.map((l) => (
                <Link key={l.slug} to={`/lines/${l.slug}/`} className="tag-chip">{l.shortTitle}</Link>
              ))}
            </div>
          </div>

          <div className="card card--pad">
            <h2 style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 10 }}>
              同专题延伸阅读
            </h2>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
              {moreArticles.map((a) => (
                <li key={a.slug}>
                  <Link to={`/knowledge/${a.slug}/`} className="prose-link">{a.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};
