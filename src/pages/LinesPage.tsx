import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LINE_DOCS } from '../data/lines';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const LinesPage: React.FC = () => (
  <div className="container section section--tight">
    <Breadcrumbs items={[{ label: '首页', to: '/' }, { label: '线路技术' }]} />
    <div style={{ marginBottom: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <span className="eyebrow">LINE ARCHITECTURE</span>
      <h1 className="page-title">机场线路技术索引</h1>
      <p className="section-lead">
        系统解析 IPLC 专线、IEPL 专线、BGP 中转、普通中转与公网直连等 {LINE_DOCS.length} 个核心技术概念与核验方法。
      </p>
    </div>

    <div className="grid-3">
      {LINE_DOCS.map((line) => (
        <Link key={line.slug} to={`/lines/${line.slug}/`} className="card card--interactive card--pad" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="badge badge--cobalt">{line.key}</span>
            <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{line.updatedAt}</span>
          </div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>{line.shortTitle}</h2>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{line.summary}</p>
          <span className="prose-link" style={{ marginTop: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5 }}>
            阅读词条 <ArrowRight size={14} />
          </span>
        </Link>
      ))}
    </div>
  </div>
);
