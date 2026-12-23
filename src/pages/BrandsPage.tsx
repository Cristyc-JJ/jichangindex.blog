import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, RotateCcw } from 'lucide-react';
import {
  BRANDS,
  LINE_TYPE_LABELS,
  getAllIndexLetters,
  getCompletenessScore,
  getFeaturedBrand,
} from '../data/brands';
import type { LineTypeKey } from '../types/brand';
import { BrandLogo } from '../components/BrandLogo';
import { RegisterLink } from '../components/RegisterLink';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SponsoredBadge, StatusBadge } from '../components/StatusBadge';

const LINE_KEYS: LineTypeKey[] = ['IPLC', 'IEPL', 'BGP', 'Relay', 'Direct'];

export const BrandsPage: React.FC = () => {
  const [keyword, setKeyword] = useState('');
  const [letter, setLetter] = useState('ALL');
  const [lineFilter, setLineFilter] = useState('ALL');

  const letters = getAllIndexLetters();
  const featured = getFeaturedBrand();

  const neutralBrands = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return BRANDS.filter((b) => {
      if (b.isFeatured && letter === 'ALL' && lineFilter === 'ALL' && !kw) return false;
      if (letter !== 'ALL' && b.indexLetter !== letter) return false;
      if (lineFilter !== 'ALL' && !b.lineInfo.types.includes(lineFilter as LineTypeKey)) return false;
      if (kw && !`${b.brandId} ${b.nameZh} ${b.nameEn} ${b.aliases.join(' ')} ${b.summary}`.toLowerCase().includes(kw)) {
        return false;
      }
      return true;
    });
  }, [keyword, letter, lineFilter]);

  const reset = () => {
    setKeyword('');
    setLetter('ALL');
    setLineFilter('ALL');
  };

  return (
    <div className="container section section--tight">
      <Breadcrumbs items={[{ label: '首页', to: '/' }, { label: '品牌目录' }]} />

      <div style={{ marginBottom: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span className="eyebrow">BRAND DIRECTORY</span>
        <h1 className="page-title">机场品牌大全与资料索引</h1>
        <p className="section-lead">
          完整收录 {BRANDS.length} 家机场品牌独立数字档案。顶部单独展示重点商业合作品牌「边缘节点」，下方以统一目录行展示其余收录品牌。
        </p>
      </div>

      {/* Mode 1: Featured brand editorial card */}
      <section className="spotlight-editorial" style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <BrandLogo brand={featured} size="lg" />
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                <h2 style={{ fontSize: 20, fontWeight: 700 }}>{featured.nameZh} {featured.nameEn}</h2>
                <SponsoredBadge label="唯一重点商业推广" />
                <StatusBadge status={featured.verificationStatus} />
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4 }}>
                ID: {featured.brandId} · 更新 {featured.updatedAt}
              </div>
            </div>
          </div>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
            {featured.summary}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, justifyContent: 'center' }}>
          <div style={{ fontSize: 13.5, color: 'var(--text-primary)' }}>
            <strong>年付用券最低折算：</strong>约 ¥5.9/月（45GB/月，非实际月付价）
          </div>
          <div style={{ fontSize: 13.5, color: 'var(--text-primary)' }}>
            <strong>限时体验月付：</strong>¥15/月（新用户体验入口）
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 4 }}>
            <RegisterLink brand={featured} className="btn btn--primary btn--sm">
              官方注册入口 <ExternalLink size={14} />
            </RegisterLink>
            <Link to={`/brands/${featured.slug}/`} className="btn btn--ghost btn--sm">
              查看完整档案 <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Filter Controls */}
      <div className="card card--pad" style={{ marginBottom: 20, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="dir-controls">
          <input
            type="search"
            className="field-input"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="筛选品牌中文名、英文名或 ID…"
            aria-label="筛选品牌名称"
          />
          <select className="field-select" value={lineFilter} onChange={(e) => setLineFilter(e.target.value)} aria-label="按线路筛选">
            <option value="ALL">线路类型：全部</option>
            {LINE_KEYS.map((k) => (
              <option key={k} value={k}>{LINE_TYPE_LABELS[k]}</option>
            ))}
          </select>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            当前列表：{neutralBrands.length} 家品牌
          </div>
          <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>
            <RotateCcw size={14} /> 重置
          </button>
        </div>

        <div className="letter-grid">
          <button type="button" className={`letter-btn ${letter === 'ALL' ? 'letter-btn--active' : ''}`} onClick={() => setLetter('ALL')}>
            全部
          </button>
          {letters.map((l) => (
            <button key={l} type="button" className={`letter-btn ${letter === l ? 'letter-btn--active' : ''}`} onClick={() => setLetter(l)}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Mode 2: Standard Archival Directory Rows */}
      <div className="brand-rows">
        {neutralBrands.length === 0 ? (
          <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)', fontSize: 14 }}>
            没有符合条件的品牌档案。
          </div>
        ) : (
          neutralBrands.map((brand) => {
            const score = getCompletenessScore(brand);
            return (
              <div key={brand.brandId} className="brand-row">
                <div className="brand-row__identity">
                  <BrandLogo brand={brand} size="md" />
                  <div style={{ minWidth: 0 }}>
                    <Link to={`/brands/${brand.slug}/`} className="brand-row__name">
                      {brand.nameZh}
                    </Link>
                    <div className="brand-row__sub">
                      {brand.nameEn} · {brand.brandId}
                    </div>
                  </div>
                </div>
                <p className="brand-row__summary">{brand.summary}</p>
                <div className="brand-row__meta">
                  <StatusBadge status={brand.verificationStatus} />
                </div>
                <div className="brand-row__meta" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  <span className="mono">{brand.updatedAt}</span>
                  <div className="completeness-track" title={`资料完整度 ${score.percent}%`}>
                    <div className="completeness-fill" style={{ width: `${score.percent}%` }} />
                  </div>
                </div>
                <Link to={`/brands/${brand.slug}/`} className="btn btn--ghost btn--sm">
                  查看档案
                </Link>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
