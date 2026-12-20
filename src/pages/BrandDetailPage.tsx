import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { BRANDS, CLIENT_KEYS, getBrandBySlug, getCompletenessScore } from '../data/brands';
import { LINE_DOCS } from '../data/lines';
import { ARTICLES } from '../data/articles';
import { BrandLogo } from '../components/BrandLogo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SponsoredBadge, StatusBadge } from '../components/StatusBadge';

export const BrandDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const brand = slug ? getBrandBySlug(slug) : undefined;

  if (!brand) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <h1 className="page-title">未找到该品牌档案</h1>
        <p style={{ margin: '14px 0 22px', color: 'var(--text-secondary)' }}>请返回品牌目录浏览全部收录档案。</p>
        <Link to="/brands/" className="btn btn--primary">
          <ArrowLeft size={15} /> 返回品牌目录
        </Link>
      </div>
    );
  }

  const score = getCompletenessScore(brand);
  const relatedBrands = BRANDS.filter((b) => b.slug !== brand.slug).slice(0, 4);
  const relatedLines = LINE_DOCS.filter((l) => brand.relatedLineSlugs.includes(l.slug));
  const relatedArticles = ARTICLES.filter((a) => brand.relatedArticleSlugs.includes(a.slug));

  return (
    <div className="container section section--tight">
      <Breadcrumbs
        items={[
          { label: '首页', to: '/' },
          { label: '品牌目录', to: '/brands/' },
          { label: brand.nameZh },
        ]}
      />

      {/* Dossier Identity Header */}
      <header className="dossier-hero">
        <div className="dossier-hero__top">
          <div className="dossier-hero__id">
            <BrandLogo brand={brand} size="lg" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                <span className="eyebrow">{brand.brandId} / BRAND DOSSIER</span>
                {brand.isSponsored && <SponsoredBadge label="唯一重点商业推广" />}
                <StatusBadge status={brand.verificationStatus} />
              </div>
              <h1 className="page-title">
                {brand.nameZh}
                {brand.nameEn && brand.nameEn !== brand.nameZh && (
                  <span style={{ fontWeight: 500, color: 'var(--text-muted)', marginLeft: 10, fontSize: '0.72em' }}>
                    {brand.nameEn}
                  </span>
                )}
              </h1>
              <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '66ch' }}>
                {brand.summary}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 180 }}>
            <a
              href={brand.registerUrl}
              target="_blank"
              rel={brand.isSponsored ? 'nofollow sponsored noopener noreferrer' : 'nofollow noopener noreferrer'}
              className={brand.isSponsored ? 'btn btn--primary' : 'btn btn--dark'}
            >
              官方注册入口 <ExternalLink size={15} />
            </a>
            <Link to={`/plans/${brand.slug}/`} className="btn btn--ghost btn--sm">
              查看独立套餐页
            </Link>
          </div>
        </div>

        {brand.isSponsored && brand.sponsorshipDisclosure && (
          <div className="callout callout--disclosure" style={{ marginTop: 18 }}>
            {brand.sponsorshipDisclosure}
          </div>
        )}
      </header>

      {/* Main 2-Column Digital Brand Dossier */}
      <div className="dossier-layout">
        <div className="dossier-main">
          <section id="intro" className="dossier-section">
            <h2 className="dossier-section__title">01 品牌介绍与档案定位</h2>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: 'var(--text-secondary)' }}>{brand.description}</p>
          </section>

          <section id="basic" className="dossier-section">
            <h2 className="dossier-section__title">02 基础档案参数</h2>
            <div className="kv-grid">
              {[
                { label: '品牌编号', value: brand.brandId },
                { label: '中文名称', value: brand.nameZh },
                { label: '英文名称', value: brand.nameEn || '官方资料待核实' },
                { label: '官方网站', value: brand.officialSite },
                { label: '索引首字母', value: brand.indexLetter },
                { label: 'Logo 状态', value: brand.logoStatus === 'verified' ? '已获取真实 Logo' : '待补充' },
                { label: '资料完整度', value: `${score.filled} / ${score.total}（${score.percent}%）` },
                { label: '最后更新日期', value: brand.updatedAt },
              ].map((item) => (
                <div key={item.label} className="kv-item">
                  <div className="kv-item__label">{item.label}</div>
                  <div className="kv-item__value">{item.value}</div>
                </div>
              ))}
            </div>
          </section>

          <section id="plans" className="dossier-section">
            <div className="dossier-section__title">
              <span>03 套餐价格数据库</span>
              <Link to={`/plans/${brand.slug}/`} className="prose-link" style={{ fontSize: 13 }}>独立套餐页 →</Link>
            </div>
            <div className="db-table-wrap">
              <table className="db-table">
                <thead>
                  <tr>
                    <th>套餐名称</th>
                    <th>价格口径</th>
                    <th>流量</th>
                    <th>周期</th>
                    <th>核验</th>
                  </tr>
                </thead>
                <tbody>
                  {brand.plans.map((p) => (
                    <tr key={p.id} className={p.featured ? 'is-featured' : ''}>
                      <td style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                        {p.name}
                        {p.notes && <div style={{ fontSize: 12, fontWeight: 400, color: 'var(--text-muted)', marginTop: 4 }}>{p.notes}</div>}
                      </td>
                      <td>
                        <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{p.priceDisplay}</div>
                        {p.isAnnualizedEstimate && (
                          <div style={{ fontSize: 11.5, color: 'var(--status-warning-fg)' }}>年付折算值，非实际月付</div>
                        )}
                      </td>
                      <td>{p.traffic}</td>
                      <td>{p.billingCycle === 'monthly' ? '月付' : p.billingCycle === 'annual' ? '年付' : p.billingCycle === 'one_time' ? '一次性' : '待核实'}</td>
                      <td><StatusBadge status={p.verificationStatus} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="lines" className="dossier-section">
            <div className="dossier-section__title">
              <span>04 线路与协议技术参数</span>
              <Link to="/lines/" className="prose-link" style={{ fontSize: 13 }}>线路百科 →</Link>
            </div>
            <div className="kv-grid">
              <div className="kv-item"><div className="kv-item__label">IPLC 专线</div><div className="kv-item__value">{brand.lineInfo.iplc}</div></div>
              <div className="kv-item"><div className="kv-item__label">IEPL 专线</div><div className="kv-item__value">{brand.lineInfo.iepl}</div></div>
              <div className="kv-item"><div className="kv-item__label">BGP 中转</div><div className="kv-item__value">{brand.lineInfo.bgp}</div></div>
              <div className="kv-item"><div className="kv-item__label">普通中转</div><div className="kv-item__value">{brand.lineInfo.relay}</div></div>
              <div className="kv-item"><div className="kv-item__label">节点覆盖地区</div><div className="kv-item__value">{brand.lineInfo.regions}</div></div>
              <div className="kv-item"><div className="kv-item__label">协议类型</div><div className="kv-item__value">{brand.lineInfo.protocols}</div></div>
            </div>
          </section>

          <section id="clients" className="dossier-section">
            <div className="dossier-section__title">
              <span>05 客户端兼容性记录</span>
              <Link to="/clients/" className="prose-link" style={{ fontSize: 13 }}>客户端中心 →</Link>
            </div>
            <div className="grid-2" style={{ gap: 10 }}>
              {CLIENT_KEYS.map((key) => (
                <div key={key} className="kv-item">
                  <div className="kv-item__label">{key}</div>
                  <div className="kv-item__value" style={{ fontSize: 12.5 }}>{brand.clients[key]}</div>
                </div>
              ))}
            </div>
          </section>

          <section id="policy" className="dossier-section">
            <h2 className="dossier-section__title">06 设备限制与售后政策</h2>
            <div className="kv-grid">
              <div className="kv-item"><div className="kv-item__label">同时在线设备限制</div><div className="kv-item__value">{brand.servicePolicy.deviceLimit}</div></div>
              <div className="kv-item"><div className="kv-item__label">客服支持方式</div><div className="kv-item__value">{brand.servicePolicy.support}</div></div>
              <div className="kv-item"><div className="kv-item__label">退款政策</div><div className="kv-item__value">{brand.servicePolicy.refundPolicy}</div></div>
              <div className="kv-item"><div className="kv-item__label">服务条款</div><div className="kv-item__value">{brand.servicePolicy.terms}</div></div>
            </div>
          </section>

          <section id="faq" className="dossier-section">
            <h2 className="dossier-section__title">07 常见问题</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {brand.faqs.map((f, i) => (
                <div key={i} style={{ paddingBottom: 14, borderBottom: i === brand.faqs.length - 1 ? 0 : '1px solid var(--border-subtle)' }}>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6 }}>{f.question}</h3>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{f.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="updates" className="dossier-section">
            <h2 className="dossier-section__title">08 品牌历史更新记录</h2>
            <div className="timeline">
              {brand.updates.map((u, i) => (
                <div key={i} className="timeline__item">
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{u.date}</span>
                    <span className="badge badge--neutral">{u.type}</span>
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{u.summary}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky Right Dossier Rail */}
        <aside className="dossier-side">
          <div className="card card--pad">
            <h2 style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: 10 }}>档案导航</h2>
            <nav className="dossier-nav" aria-label="档案章节导航">
              <a href="#intro">01 品牌介绍</a>
              <a href="#basic">02 基础档案参数</a>
              <a href="#plans">03 套餐价格数据库</a>
              <a href="#lines">04 线路与协议技术</a>
              <a href="#clients">05 客户端兼容性</a>
              <a href="#policy">06 设备与售后政策</a>
              <a href="#faq">07 常见问题</a>
              <a href="#updates">08 历史更新记录</a>
            </nav>
          </div>

          <div className="card card--pad" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h2 style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-muted)' }}>资料来源</h2>
            {brand.sources.map((s, i) => (
              <div key={i} style={{ fontSize: 12.5, paddingBottom: 10, borderBottom: i === brand.sources.length - 1 ? 0 : '1px solid var(--border-subtle)' }}>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{s.title}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{s.sourceType} · {s.checkedAt}</div>
              </div>
            ))}
          </div>

          <div className="callout callout--disclosure">
            <strong style={{ display: 'block', marginBottom: 6 }}>待人工核验字段（{brand.pendingFields.length} 项）</strong>
            <ul style={{ listStyle: 'disc', paddingLeft: 16, fontSize: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
              {brand.pendingFields.map((pf) => <li key={pf}>{pf}</li>)}
            </ul>
          </div>
        </aside>
      </div>

      {/* Bottom Related Section */}
      <section className="grid-2" style={{ marginTop: 32 }}>
        <div className="card card--pad">
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>相关线路与知识百科</h2>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: 9, fontSize: 14 }}>
            {relatedLines.map((l) => (
              <li key={l.slug}><Link to={`/lines/${l.slug}/`} className="prose-link">[线路] {l.shortTitle}</Link></li>
            ))}
            {relatedArticles.map((a) => (
              <li key={a.slug}><Link to={`/knowledge/${a.slug}/`} className="prose-link">[百科] {a.title}</Link></li>
            ))}
          </ul>
        </div>
        <div className="card card--pad">
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>其他收录品牌档案</h2>
          <div className="grid-2" style={{ gap: 10 }}>
            {relatedBrands.map((b) => (
              <Link key={b.slug} to={`/brands/${b.slug}/`} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 10, borderRadius: 10, border: '1px solid var(--border-subtle)', background: 'var(--bg-canvas)' }}>
                <BrandLogo brand={b} size="sm" />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text-primary)' }}>{b.nameZh}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{b.brandId}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
