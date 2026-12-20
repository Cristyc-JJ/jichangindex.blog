import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { LINE_DOCS, getLineBySlug } from '../data/lines';
import { ARTICLES } from '../data/articles';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const LineDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const line = slug ? getLineBySlug(slug) : undefined;

  if (!line) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <h1 className="page-title">未找到该线路技术词条</h1>
        <Link to="/lines/" className="btn btn--primary" style={{ marginTop: 18 }}>
          <ArrowLeft size={15} /> 返回线路技术索引
        </Link>
      </div>
    );
  }

  const others = LINE_DOCS.filter((l) => l.slug !== line.slug);
  const relatedArticles = ARTICLES.filter((a) => a.relatedLineSlugs.includes(line.slug));

  return (
    <div className="container section section--tight">
      <Breadcrumbs items={[{ label: '首页', to: '/' }, { label: '线路技术', to: '/lines/' }, { label: line.shortTitle }]} />

      <div className="article-layout">
        <aside className="article-rail article-rail--left">
          <div className="card card--pad">
            <h2 style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 10 }}>词条索引</h2>
            <nav className="dossier-nav">
              {LINE_DOCS.map((l) => (
                <Link key={l.slug} to={`/lines/${l.slug}/`} style={l.slug === line.slug ? { color: 'var(--brand-primary)', fontWeight: 600 } : undefined}>
                  {l.shortTitle}
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        <article className="article-body">
          <header className="article-header">
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span className="badge badge--cobalt">{line.key}</span>
              <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>更新 {line.updatedAt}</span>
            </div>
            <h1 className="page-title">{line.title}</h1>
            <div className="callout callout--answer">
              <strong>核心定义：</strong>{line.definition}
            </div>
          </header>

          {line.comparisonRows && (
            <section className="article-section">
              <h2>技术维度对照表</h2>
              <div className="db-table-wrap">
                <table className="db-table">
                  <thead>
                    <tr><th>维度</th><th>专线</th><th>中转 / 直连</th><th>备注</th></tr>
                  </thead>
                  <tbody>
                    {line.comparisonRows.map((r) => (
                      <tr key={r.dimension}>
                        <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{r.dimension}</td>
                        <td>{r.primary}</td>
                        <td>{r.secondary}</td>
                        <td>{r.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          <section className="article-section">
            <h2>主要优势与局限</h2>
            <div className="grid-2">
              <div className="kv-item">
                <div className="kv-item__label">主要优势</div>
                <ul style={{ marginTop: 8 }}>{line.pros.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
              <div className="kv-item">
                <div className="kv-item__label">局限与注意事项</div>
                <ul style={{ marginTop: 8 }}>{line.cons.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            </div>
          </section>

          <section className="article-section">
            <h2>适用场景</h2>
            <ul>{line.scenarios.map((s) => <li key={s}>{s}</li>)}</ul>
          </section>

          <section className="article-section">
            <h2>公开信息核验清单</h2>
            <ul>{line.verificationChecklist.map((v) => <li key={v}>{v}</li>)}</ul>
          </section>

          {line.faqs.length > 0 && (
            <section className="article-section">
              <h2>常见问题</h2>
              {line.faqs.map((f, i) => (
                <div key={i}>
                  <h3 style={{ fontSize: 15.5, fontWeight: 700, marginBottom: 4 }}>{f.question}</h3>
                  <p>{f.answer}</p>
                </div>
              ))}
            </section>
          )}
        </article>

        <aside className="article-rail">
          <div className="card card--pad">
            <h2 style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 10 }}>相关百科文章</h2>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13.5 }}>
              {relatedArticles.map((a) => (
                <li key={a.slug}><Link to={`/knowledge/${a.slug}/`} className="prose-link">{a.title}</Link></li>
              ))}
            </ul>
          </div>
          <div className="card card--pad">
            <h2 style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 10 }}>其他词条</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {others.map((o) => <Link key={o.slug} to={`/lines/${o.slug}/`} className="tag-chip">{o.shortTitle}</Link>)}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
