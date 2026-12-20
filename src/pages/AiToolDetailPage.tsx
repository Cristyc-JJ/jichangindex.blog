import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { AI_TOOLS, getAiToolBySlug } from '../data/aiTools';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const AiToolDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? getAiToolBySlug(slug) : undefined;

  if (!tool) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <h1 className="page-title">未找到该 AI 工具条目</h1>
        <Link to="/ai/" className="btn btn--primary" style={{ marginTop: 18 }}>
          <ArrowLeft size={15} /> 返回 AI 工具库
        </Link>
      </div>
    );
  }

  return (
    <div className="container section section--tight">
      <Breadcrumbs items={[{ label: '首页', to: '/' }, { label: 'AI 工具', to: '/ai/' }, { label: tool.name }]} />

      <div className="dossier-hero">
        <div className="dossier-hero__top">
          <div className="dossier-hero__id">
            <span className="brand-logo brand-logo--lg">
              <img src={tool.logoUrl} alt={`${tool.name} Logo`} />
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span className="eyebrow">{tool.company} / {tool.category}</span>
              <h1 className="page-title">{tool.name}</h1>
              <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', maxWidth: '64ch' }}>{tool.description}</p>
            </div>
          </div>
          <a href={tool.officialUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
            访问官方网站 <ExternalLink size={15} />
          </a>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <section className="dossier-section">
          <h2 className="dossier-section__title">基础档案</h2>
          <div className="kv-grid">
            <div className="kv-item"><div className="kv-item__label">开发方</div><div className="kv-item__value">{tool.company}</div></div>
            <div className="kv-item"><div className="kv-item__label">工具分类</div><div className="kv-item__value">{tool.category}</div></div>
            <div className="kv-item"><div className="kv-item__label">支持平台</div><div className="kv-item__value">{tool.platforms.join(' / ')}</div></div>
            <div className="kv-item"><div className="kv-item__label">网络访问提示</div><div className="kv-item__value">{tool.needsProxy}</div></div>
          </div>
        </section>

        <section className="dossier-section">
          <h2 className="dossier-section__title">访问与地区说明</h2>
          <p style={{ fontSize: 14.5, lineHeight: 1.75, color: 'var(--text-secondary)' }}>{tool.accessNotes}</p>
        </section>
      </div>

      <section className="card card--pad" style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>同类 AI 工具</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {AI_TOOLS.filter((t) => t.category === tool.category && t.slug !== tool.slug).map((t) => (
            <Link key={t.slug} to={`/ai/${t.slug}/`} className="tag-chip">{t.name}</Link>
          ))}
        </div>
      </section>
    </div>
  );
};
