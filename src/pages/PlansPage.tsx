import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { BRANDS, getAllPlans, getBrandBySlug } from '../data/brands';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BrandLogo } from '../components/BrandLogo';
import { SponsoredBadge, StatusBadge } from '../components/StatusBadge';

export const PlansPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const singleBrand = slug ? getBrandBySlug(slug) : undefined;
  const allPlans = useMemo(() => getAllPlans(), []);
  const [keyword, setKeyword] = useState('');
  const [cycle, setCycle] = useState<'all' | 'monthly' | 'annual' | 'one_time'>('all');
  const [brandFilter, setBrandFilter] = useState<string>(singleBrand?.slug ?? 'all');

  const activeBrandSlug = singleBrand ? singleBrand.slug : brandFilter;

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return allPlans.filter(({ brand, plan }) => {
      if (activeBrandSlug !== 'all' && brand.slug !== activeBrandSlug) return false;
      if (cycle !== 'all' && plan.billingCycle !== cycle) return false;
      if (kw && !`${brand.nameZh} ${brand.nameEn} ${plan.name} ${plan.traffic}`.toLowerCase().includes(kw)) return false;
      return true;
    });
  }, [allPlans, activeBrandSlug, cycle, keyword]);

  return (
    <div className="container section section--tight">
      <Breadcrumbs
        items={
          singleBrand
            ? [
                { label: '首页', to: '/' },
                { label: '套餐数据库', to: '/plans/' },
                { label: singleBrand.nameZh },
              ]
            : [{ label: '首页', to: '/' }, { label: '套餐数据库' }]
        }
      />

      <div style={{ marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span className="eyebrow">PLANS DATABASE</span>
        <h1 className="page-title">
          {singleBrand ? `${singleBrand.nameZh} 套餐资料与口径明细` : '机场套餐数据库'}
        </h1>
        <p className="section-lead">
          {singleBrand
            ? `展示 ${singleBrand.nameZh}（${singleBrand.nameEn}）已登记的 ${singleBrand.plans.length} 条套餐记录，严格区分实际月付价格与年付折算月均价。`
            : `汇总 ${allPlans.length} 条套餐记录。支持按品牌、计费周期与关键词筛选；所有年付折算月均价均单独标注。`}
        </p>
      </div>

      {singleBrand && (
        <div className="card card--pad" style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <BrandLogo brand={singleBrand} size="md" />
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{singleBrand.nameZh} {singleBrand.nameEn}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>ID: {singleBrand.brandId} · 更新 {singleBrand.updatedAt}</div>
            </div>
            {singleBrand.isSponsored && <SponsoredBadge label="商业推广" />}
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link to={`/brands/${singleBrand.slug}/`} className="btn btn--ghost btn--sm">品牌完整档案</Link>
            <a href={singleBrand.registerUrl} target="_blank" rel={singleBrand.isSponsored ? 'nofollow sponsored noopener noreferrer' : 'nofollow noopener noreferrer'} className="btn btn--primary btn--sm">
              官方注册入口 <ExternalLink size={14} />
            </a>
          </div>
        </div>
      )}

      {!singleBrand && (
        <div className="card card--pad" style={{ marginBottom: 20 }}>
          <div className="dir-controls">
            <input
              type="search"
              className="field-input"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="搜索品牌或套餐名称…"
              aria-label="搜索套餐"
            />
            <select className="field-select" value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)} aria-label="按品牌筛选">
              <option value="all">品牌：全部 ({BRANDS.length})</option>
              {BRANDS.map((b) => (
                <option key={b.slug} value={b.slug}>{b.nameZh}</option>
              ))}
            </select>
            <select className="field-select" value={cycle} onChange={(e) => setCycle(e.target.value as typeof cycle)} aria-label="按计费周期筛选">
              <option value="all">周期：全部</option>
              <option value="monthly">月付套餐</option>
              <option value="annual">年付套餐（含折算说明）</option>
              <option value="one_time">不限时 / 一次性</option>
            </select>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
              共 {filtered.length} 条
            </div>
          </div>
        </div>
      )}

      <div className="db-table-wrap">
        <table className="db-table">
          <thead>
            <tr>
              <th>品牌</th>
              <th>套餐名称</th>
              <th>价格口径</th>
              <th>流量</th>
              <th>周期</th>
              <th>重置规则</th>
              <th>核验状态</th>
              <th>核验日期</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(({ brand, plan }) => (
              <tr key={plan.id} className={brand.isFeatured ? 'is-featured' : ''}>
                <td>
                  <Link to={`/brands/${brand.slug}/`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600, color: 'var(--text-primary)' }}>
                    <BrandLogo brand={brand} size="sm" />
                    <span>{brand.nameZh}</span>
                  </Link>
                </td>
                <td style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{plan.name}</td>
                <td>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{plan.priceDisplay}</div>
                  {plan.isAnnualizedEstimate && (
                    <div style={{ fontSize: 11.5, color: 'var(--status-warning-fg)' }}>年付折算月均价 · 非实际月付</div>
                  )}
                  {plan.couponCondition && (
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>{plan.couponCondition}</div>
                  )}
                </td>
                <td>{plan.traffic}</td>
                <td>{plan.billingCycle === 'monthly' ? '月付' : plan.billingCycle === 'annual' ? '年付' : plan.billingCycle === 'one_time' ? '一次性' : '待核实'}</td>
                <td>{plan.resetRule}</td>
                <td><StatusBadge status={plan.verificationStatus} /></td>
                <td className="mono" style={{ fontSize: 12 }}>{plan.verifiedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
