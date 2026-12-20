import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { BRANDS, LINE_TYPE_LABELS, getCompletenessScore } from '../data/brands';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BrandLogo } from '../components/BrandLogo';
import { StatusBadge } from '../components/StatusBadge';

export const ComparePage: React.FC = () => {
  const [selected, setSelected] = useState<string[]>(['edgenova', 'jilianyun', 'guangnianti']);

  const setSlot = (idx: number, slug: string) => {
    setSelected((prev) => {
      const next = [...prev];
      next[idx] = slug;
      return next;
    });
  };

  const comparedBrands = selected.map((slug) => BRANDS.find((b) => b.slug === slug) ?? BRANDS[0]);

  return (
    <div className="container section section--tight">
      <Breadcrumbs items={[{ label: '首页', to: '/' }, { label: '品牌资料对照' }]} />

      <div style={{ marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span className="eyebrow">BRAND COMPARISON MATRIX</span>
        <h1 className="page-title">机场品牌资料横向对照</h1>
        <p className="section-lead">
          选择任意 3 家收录品牌，横向对比基础参数、套餐价格口径、线路类型、节点规模说明与核验状态。所有未核实字段如实保留，绝不生成无来源综合评分。
        </p>
      </div>

      <div className="card card--pad" style={{ marginBottom: 22 }}>
        <div className="grid-3">
          {[0, 1, 2].map((idx) => (
            <label key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12.5, color: 'var(--text-muted)' }}>
              <span>对照对象 #{idx + 1}</span>
              <select
                className="field-select"
                value={selected[idx]}
                onChange={(e) => setSlot(idx, e.target.value)}
                aria-label={`选择对照品牌 ${idx + 1}`}
              >
                {BRANDS.map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {b.nameZh} {b.nameEn}（{b.brandId}）
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      </div>

      <div className="db-table-wrap">
        <table className="db-table">
          <thead>
            <tr>
              <th style={{ width: 160 }}>对照维度</th>
              {comparedBrands.map((b, i) => (
                <th key={`${b.slug}-${i}`} style={{ minWidth: 220 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <BrandLogo brand={b} size="sm" />
                    <div>
                      <div style={{ fontSize: 14, color: 'var(--text-primary)' }}>{b.nameZh}</div>
                      <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-muted)' }}>{b.nameEn} · {b.brandId}</div>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>核验状态</td>
              {comparedBrands.map((b, i) => <td key={i}><StatusBadge status={b.verificationStatus} /></td>)}
            </tr>
            <tr>
              <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>资料完整度</td>
              {comparedBrands.map((b, i) => {
                const s = getCompletenessScore(b);
                return <td key={i} className="mono">{s.filled}/{s.total}（{s.percent}%）</td>;
              })}
            </tr>
            <tr>
              <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>已登记套餐数</td>
              {comparedBrands.map((b, i) => <td key={i}>{b.plans.length} 项</td>)}
            </tr>
            <tr>
              <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>首推/参考价格</td>
              {comparedBrands.map((b, i) => (
                <td key={i}>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{b.plans[0]?.priceDisplay}</div>
                  {b.plans[0]?.isAnnualizedEstimate && (
                    <div style={{ fontSize: 11.5, color: 'var(--status-warning-fg)' }}>年付折算月均 · 非实际月付</div>
                  )}
                </td>
              ))}
            </tr>
            <tr>
              <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>线路架构类型</td>
              {comparedBrands.map((b, i) => (
                <td key={i}>
                  {b.lineInfo.types.length > 0
                    ? b.lineInfo.types.map((t) => LINE_TYPE_LABELS[t]).join(' / ')
                    : '官方资料待核实'}
                </td>
              ))}
            </tr>
            <tr>
              <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>协议说明</td>
              {comparedBrands.map((b, i) => <td key={i}>{b.lineInfo.protocols}</td>)}
            </tr>
            <tr>
              <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>节点规模说明</td>
              {comparedBrands.map((b, i) => <td key={i}>{b.lineInfo.regions}</td>)}
            </tr>
            <tr>
              <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>设备限制</td>
              {comparedBrands.map((b, i) => <td key={i}>{b.servicePolicy.deviceLimit}</td>)}
            </tr>
            <tr>
              <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>退款政策</td>
              {comparedBrands.map((b, i) => <td key={i}>{b.servicePolicy.refundPolicy}</td>)}
            </tr>
            <tr>
              <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>操作入口</td>
              {comparedBrands.map((b, i) => (
                <td key={i}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }}>
                    <Link to={`/brands/${b.slug}/`} className="btn btn--ghost btn--sm">查看档案</Link>
                    <a href={b.registerUrl} target="_blank" rel={b.isSponsored ? 'nofollow sponsored noopener noreferrer' : 'nofollow noopener noreferrer'} className="prose-link" style={{ fontSize: 12.5, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      注册入口 <ExternalLink size={12} />
                    </a>
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
