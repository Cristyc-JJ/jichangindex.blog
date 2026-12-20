import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { CLIENTS, getClientBySlug } from '../data/clients';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const ClientDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const client = slug ? getClientBySlug(slug) : undefined;

  if (!client) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <h1 className="page-title">未找到该客户端条目</h1>
        <Link to="/clients/" className="btn btn--primary" style={{ marginTop: 18 }}>
          <ArrowLeft size={15} /> 返回客户端中心
        </Link>
      </div>
    );
  }

  return (
    <div className="container section section--tight">
      <Breadcrumbs items={[{ label: '首页', to: '/' }, { label: '客户端中心', to: '/clients/' }, { label: client.name }]} />

      <div className="dossier-hero">
        <div className="dossier-hero__top">
          <div className="dossier-hero__id">
            {client.logoUrl ? (
              <span className="brand-logo brand-logo--lg">
                <img src={client.logoUrl} alt={`${client.name} Logo`} />
              </span>
            ) : (
              <span className="brand-logo brand-logo--lg brand-logo--fallback" style={{ fontSize: 22 }}>{client.monogram}</span>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span className="eyebrow">CLIENT SOFTWARE</span>
              <h1 className="page-title">{client.name}</h1>
              <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', maxWidth: '64ch' }}>{client.description}</p>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 180 }}>
            <a href={client.downloadUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
              官方下载入口 <ExternalLink size={15} />
            </a>
            <a href={client.officialUrl} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm">
              官方网站 / 仓库
            </a>
          </div>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <section className="dossier-section">
          <h2 className="dossier-section__title">基础支持信息</h2>
          <div className="kv-grid">
            <div className="kv-item"><div className="kv-item__label">支持平台</div><div className="kv-item__value">{client.platforms.join(' / ')}</div></div>
            <div className="kv-item"><div className="kv-item__label">更新日期</div><div className="kv-item__value mono">{client.updatedAt}</div></div>
            <div className="kv-item" style={{ gridColumn: '1 / -1' }}>
              <div className="kv-item__label">常见适用协议</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                {client.protocols.map((p) => <span key={p} className="badge badge--cobalt">{p}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="dossier-section">
          <h2 className="dossier-section__title">基础使用步骤</h2>
          <ol style={{ listStyle: 'decimal', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            {client.usageSteps.map((s) => <li key={s}>{s}</li>)}
          </ol>
        </section>
      </div>

      <section className="card card--pad" style={{ marginTop: 24 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>其他客户端条目</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {CLIENTS.filter((c) => c.slug !== client.slug).map((c) => (
            <Link key={c.slug} to={`/clients/${c.slug}/`} className="tag-chip">{c.name}</Link>
          ))}
        </div>
      </section>
    </div>
  );
};
