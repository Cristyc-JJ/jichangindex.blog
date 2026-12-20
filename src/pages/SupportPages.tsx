import React from 'react';
import { Link } from 'react-router-dom';
import { GLOSSARY } from '../data/glossary';
import { BRANDS } from '../data/brands';
import { SITE_CONFIG } from '../data/site';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const GlossaryPage: React.FC = () => (
  <div className="container section section--tight">
    <Breadcrumbs items={[{ label: '首页', to: '/' }, { label: '术语词典' }]} />
    <div style={{ marginBottom: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <span className="eyebrow">GLOSSARY</span>
      <h1 className="page-title">机场档案与网络术语词典</h1>
      <p className="section-lead">统一机场图鉴站内使用的线路架构、套餐计费、客户端内核与资料核验术语定义。</p>
    </div>
    <div className="grid-2">
      {GLOSSARY.map((g) => (
        <div key={g.term} className="card card--pad" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <h2 style={{ fontSize: 17, fontWeight: 700 }}>{g.term}</h2>
            <span className="badge badge--neutral">{g.category}</span>
          </div>
          {g.en && <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>{g.en}</span>}
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65 }}>{g.definition}</p>
        </div>
      ))}
    </div>
  </div>
);

export const UpdatesPage: React.FC = () => {
  const logs = BRANDS.flatMap((b) =>
    b.updates.map((u) => ({ ...u, brand: b.nameZh, brandId: b.brandId, slug: b.slug }))
  );

  return (
    <div className="container section section--tight">
      <Breadcrumbs items={[{ label: '首页', to: '/' }, { label: '更新档案' }]} />
      <div style={{ marginBottom: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span className="eyebrow">CHANGELOG</span>
        <h1 className="page-title">全站品牌档案更新记录</h1>
        <p className="section-lead">汇总来自单一品牌数据库的真实变更日志（共 {logs.length} 条），不虚构历史动态。</p>
      </div>
      <div className="card card--pad-lg">
        <div className="timeline">
          {logs.map((l, i) => (
            <div key={i} className="timeline__item">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>{l.date}</span>
                <span className="badge badge--cobalt">{l.type}</span>
                <Link to={`/brands/${l.slug}/`} style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text-primary)' }}>
                  {l.brand}（{l.brandId}）
                </Link>
              </div>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{l.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const FaqPage: React.FC = () => {
  const faqs = [
    {
      q: '机场图鉴（JICHANG INDEX）与普通机场推荐博客有什么区别？',
      a: '本站定位为中文机场品牌数字档案馆，强调单一数据源、独立品牌档案、套餐价格口径透明、来源标注与核验状态留痕，不生成无来源综合评分或虚构测速排名。',
    },
    {
      q: '边缘节点（EdgeNova）的 ¥5.9/月可以直接单月付款吗？',
      a: '不能。¥5.9/月是「年付优惠套餐（45GB/月）」使用优惠券后的年付总价折算月均参考值，并非实际月付价格。实际月付体验入口为「限时体验月付」（¥15/月）。',
    },
    {
      q: '为什么部分字段仍然标注为「官方资料待核实」？',
      a: '多数品牌的推广注册链接是线路检测 SPA 跳转页，未在公开静态页面披露完整的流量重置规则、倍率、退款条款与客户端教程。本站坚持不凭经验编造参数。',
    },
    {
      q: '本站的商业推广披露原则是什么？',
      a: SITE_CONFIG.disclosureText,
    },
  ];

  return (
    <div className="container section section--tight">
      <Breadcrumbs items={[{ label: '首页', to: '/' }, { label: '常见问题' }]} />
      <div style={{ marginBottom: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span className="eyebrow">FAQ</span>
        <h1 className="page-title">机场图鉴常见问题</h1>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 860 }}>
        {faqs.map((f) => (
          <div key={f.q} className="card card--pad">
            <h2 style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 8 }}>{f.q}</h2>
            <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const MethodologyPage: React.FC = () => (
  <div className="container section section--tight">
    <Breadcrumbs items={[{ label: '首页', to: '/' }, { label: '核验方法论与披露' }]} />
    <div style={{ maxWidth: 860, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span className="eyebrow">METHODOLOGY & DISCLOSURE</span>
        <h1 className="page-title">资料采集方法、核验标准与商业披露</h1>
      </div>
      <section className="card card--pad-lg">
        <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>一、核验状态定义</h2>
        <ul style={{ listStyle: 'disc', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          <li><strong>已核实：</strong>通过独立官方主页、帮助文档或正式结算页面确认的参数。</li>
          <li><strong>部分已核实：</strong>已录入用户明确提供的信息或第三方公开参考资料，其余细项仍待核实。</li>
          <li><strong>官方资料待核实：</strong>仅登记注册入口，尚未获取可核验的公开字段。</li>
        </ul>
      </section>
      <section className="card card--pad-lg callout--disclosure">
        <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10 }}>二、商业推广披露</h2>
        <p style={{ fontSize: 14.5, lineHeight: 1.75 }}>{SITE_CONFIG.disclosureText}</p>
      </section>
    </div>
  </div>
);
