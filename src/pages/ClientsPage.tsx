import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { CLIENTS } from '../data/clients';
import { Breadcrumbs } from '../components/Breadcrumbs';

const PLATFORMS = ['全部', 'Windows', 'macOS', 'Android', 'iOS', 'Linux'] as const;

export const ClientsPage: React.FC = () => {
  const [platform, setPlatform] = useState<string>('全部');

  const filtered = useMemo(() => {
    if (platform === '全部') return CLIENTS;
    return CLIENTS.filter((c) => c.platforms.some((p) => p.toLowerCase().includes(platform.toLowerCase())));
  }, [platform]);

  return (
    <div className="container section section--tight">
      <Breadcrumbs items={[{ label: '首页', to: '/' }, { label: '客户端中心' }]} />
      <div style={{ marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span className="eyebrow">PROXY CLIENTS & TOOLS · {CLIENTS.length} CLIENTS</span>
        <h1 className="page-title">代理工具与客户端官方下载索引</h1>
        <p className="section-lead">
          完整整理 {CLIENTS.length} 款主流代理客户端与开源核心（Clash Verge Rev、小火箭 Shadowrocket、v2rayN、v2rayNG、FlClash、Karing、Hiddify、sing-box 等），配备本地真实 Logo 与官方 GitHub Releases / App Store 下载入口。
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
        {PLATFORMS.map((p) => (
          <button
            key={p}
            type="button"
            className={`letter-btn ${platform === p ? 'letter-btn--active' : ''}`}
            onClick={() => setPlatform(p)}
            style={{ padding: '0 14px', height: 34 }}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="software-grid">
        {filtered.map((c) => (
          <div key={c.slug} className="software-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {c.logoUrl ? (
                <span className="brand-logo brand-logo--md">
                  <img src={c.logoUrl} alt={`${c.name} Logo`} loading="lazy" />
                </span>
              ) : (
                <span className="brand-logo brand-logo--md brand-logo--fallback">{c.monogram}</span>
              )}
              <div style={{ minWidth: 0 }}>
                <Link to={`/clients/${c.slug}/`} style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--text-primary)' }}>
                  {c.name}
                </Link>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{c.platforms.join(' · ')}</div>
              </div>
            </div>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>{c.summary}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {c.protocols.slice(0, 4).map((p) => <span key={p} className="badge badge--neutral">{p}</span>)}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
              <Link to={`/clients/${c.slug}/`} className="prose-link" style={{ fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                使用说明 <ArrowRight size={13} />
              </Link>
              <a href={c.downloadUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12.5, color: 'var(--brand-primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                官方下载 <ExternalLink size={12} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
