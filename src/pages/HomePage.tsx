import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ExternalLink, Search } from 'lucide-react';
import {
  BRANDS,
  getAllIndexLetters,
  getAllPlans,
  getCompletenessScore,
  getFeaturedBrand,
} from '../data/brands';
import { LINE_DOCS } from '../data/lines';
import { CLIENTS } from '../data/clients';
import { AI_TOOLS } from '../data/aiTools';
import { ARTICLES } from '../data/articles';
import { SITE_CONFIG } from '../data/site';
import { BrandLogo } from '../components/BrandLogo';
import { SponsoredBadge, StatusBadge } from '../components/StatusBadge';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [activeLetter, setActiveLetter] = useState<string>('ALL');
  const [planFilter, setPlanFilter] = useState<'all' | 'monthly' | 'annual'>('all');

  const featured = getFeaturedBrand();
  const letters = getAllIndexLetters();
  const allPlans = useMemo(() => getAllPlans(), []);
  const annualPromo = featured.plans.find((p) => p.id === 'edgenova-annual-promo');
  const trialMonthly = featured.plans.find((p) => p.id === 'edgenova-trial-monthly');

  // Keyboard shortcut: "/" or Cmd/Ctrl+K focuses search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === 'Escape') {
        setSearchFocused(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const instantResults = useMemo(() => {
    const kw = query.trim().toLowerCase();
    if (!kw) return [];
    const out: Array<{ type: string; title: string; sub: string; to: string }> = [];
    for (const b of BRANDS) {
      if (`${b.nameZh} ${b.nameEn} ${b.brandId} ${b.aliases.join(' ')}`.toLowerCase().includes(kw)) {
        out.push({ type: '品牌', title: `${b.nameZh} ${b.nameEn}`, sub: b.brandId, to: `/brands/${b.slug}/` });
      }
    }
    for (const l of LINE_DOCS) {
      if (`${l.key} ${l.title} ${l.shortTitle}`.toLowerCase().includes(kw)) {
        out.push({ type: '线路', title: l.shortTitle, sub: l.key, to: `/lines/${l.slug}/` });
      }
    }
    for (const c of CLIENTS) {
      if (`${c.name} ${c.shortName} ${c.platforms.join(' ')}`.toLowerCase().includes(kw)) {
        out.push({ type: '客户端', title: c.name, sub: c.platforms.slice(0, 2).join(' / '), to: `/clients/${c.slug}/` });
      }
    }
    for (const a of ARTICLES) {
      if (`${a.title} ${a.keywords.join(' ')}`.toLowerCase().includes(kw)) {
        out.push({ type: '百科', title: a.title, sub: a.category, to: `/knowledge/${a.slug}/` });
      }
    }
    return out.slice(0, 8);
  }, [query]);

  const directoryBrands = useMemo(() => {
    if (activeLetter === 'ALL') return BRANDS.slice(0, 7);
    return BRANDS.filter((b) => b.indexLetter === activeLetter);
  }, [activeLetter]);

  const filteredPlans = useMemo(() => {
    const priced = allPlans.filter(({ plan }) => plan.verificationStatus !== 'pending');
    if (planFilter === 'all') return priced.slice(0, 8);
    return priced.filter(({ plan }) => plan.billingCycle === planFilter).slice(0, 8);
  }, [allPlans, planFilter]);

  const realUpdates = useMemo(
    () =>
      BRANDS.slice(0, 5).map((b) => ({
        date: b.updates[0]?.date ?? b.updatedAt,
        brand: b.nameZh,
        summary: b.updates[0]?.summary ?? '建立独立品牌档案',
        to: `/brands/${b.slug}/`,
      })),
    []
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    const trimmed = query.trim();
    navigate(trimmed ? `/search/?q=${encodeURIComponent(trimmed)}` : '/brands/');
  };

  const primaryLineNodes = [
    { slug: 'iplc', key: 'IPLC', desc: '点对点跨境私有租用线路' },
    { slug: 'iepl', key: 'IEPL', desc: '国际以太网私有专线' },
    { slug: 'bgp-relay', key: 'BGP 中转', desc: '多运营商国内入口优化' },
    { slug: 'relay', key: '普通中转', desc: '单线机房转发跳板' },
    { slug: 'direct', key: '公网直连', desc: '无国内中转直接连接' },
  ];

  return (
    <div>
      {/* Screen 1: Asymmetric Editorial Hero */}
      <section className="hero-archive">
        <div className="container hero-archive__grid">
          <div className="hero-archive__copy animate-in">
            <span className="eyebrow">JICHANG INDEX / 机场图鉴 V3.0</span>
            <h1 className="display-title">机场品牌资料图鉴</h1>
            <p className="hero-archive__subtitle">
              {SITE_CONFIG.slogan} 从品牌档案到套餐口径，从线路技术到客户端与 AI 工具官方入口，建立清晰、可查询、可追溯的中文机场数字资料库。
            </p>

            <div className="hero-search">
              <form onSubmit={handleSearchSubmit} className="hero-search__bar">
                <Search size={18} color="var(--text-muted)" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="search"
                  className="hero-search__input"
                  value={query}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="搜索机场品牌、英文名、套餐、线路或客户端…"
                  aria-label="即时搜索机场品牌资料"
                />
                <span className="hero-search__kbd" aria-hidden="true">⌘K</span>
                <button type="submit" className="btn btn--primary btn--sm">
                  检索
                </button>
              </form>

              {searchFocused && query.trim() !== '' && (
                <div className="hero-search__dropdown" role="listbox" aria-label="搜索联想结果">
                  {instantResults.length === 0 ? (
                    <div className="hero-search__item" style={{ color: 'var(--text-muted)' }}>
                      未匹配到相关档案，请按回车前往全站搜索。
                    </div>
                  ) : (
                    instantResults.map((item, idx) => (
                      <Link
                        key={`${item.to}-${idx}`}
                        to={item.to}
                        className="hero-search__item"
                        onMouseDown={(e) => e.preventDefault()}
                      >
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.title}</span>
                        <span className="badge badge--neutral">{item.type} · {item.sub}</span>
                      </Link>
                    ))
                  )}
                </div>
              )}
            </div>

            <div className="hero-quick-links">
              <span>快速检索：</span>
              <Link to="/brands/edgenova/" className="tag-chip">边缘节点</Link>
              <Link to="/brands/jilianyun/" className="tag-chip">极连云</Link>
              <Link to="/lines/iplc-vs-iepl/" className="tag-chip">IPLC vs IEPL</Link>
              <Link to="/clients/clash-verge-rev/" className="tag-chip">Clash Verge Rev</Link>
            </div>
          </div>

          {/* Original SVG Archival Directory Graph (no fake live metrics) */}
          <div className="archive-diagram animate-in" aria-label="机场资料索引关系图">
            <div className="archive-diagram__meta">
              <span>ARCHIVE SCHEMA · V2.0</span>
              <span>UPDATED {SITE_CONFIG.lastUpdated}</span>
            </div>
            <svg viewBox="0 0 420 260" width="100%" role="img" aria-label="品牌档案、套餐数据库、线路技术、客户端与知识百科关联结构图">
              <defs>
                <style>{`
                  .dg-line { stroke: var(--border-strong); stroke-width: 1.5; fill: none; stroke-dasharray: 4 3; }
                  .dg-node { fill: var(--bg-canvas); stroke: var(--border-strong); stroke-width: 1.25; }
                  .dg-core { fill: var(--brand-primary); }
                  .dg-text { font-family: var(--font-sans); font-size: 12px; fill: var(--text-primary); font-weight: 600; }
                  .dg-sub { font-family: var(--font-mono); font-size: 9.5px; fill: var(--text-muted); }
                `}</style>
              </defs>
              {/* Connection lines */}
              <path className="dg-line" d="M210 130 L85 55" />
              <path className="dg-line" d="M210 130 L335 55" />
              <path className="dg-line" d="M210 130 L85 205" />
              <path className="dg-line" d="M210 130 L335 205" />
              <path className="dg-line" d="M210 130 L210 228" />

              {/* Outer nodes */}
              <rect className="dg-node" x="18" y="24" width="134" height="58" rx="12" />
              <text className="dg-text" x="34" y="49">品牌目录档案</text>
              <text className="dg-sub" x="34" y="67">/brands/ · {BRANDS.length} records</text>

              <rect className="dg-node" x="268" y="24" width="134" height="58" rx="12" />
              <text className="dg-text" x="284" y="49">套餐口径数据库</text>
              <text className="dg-sub" x="284" y="67">/plans/ · {allPlans.length} entries</text>

              <rect className="dg-node" x="18" y="176" width="134" height="58" rx="12" />
              <text className="dg-text" x="34" y="201">线路技术索引</text>
              <text className="dg-sub" x="34" y="219">/lines/ · {LINE_DOCS.length} docs</text>

              <rect className="dg-node" x="268" y="176" width="134" height="58" rx="12" />
              <text className="dg-text" x="284" y="201">客户端与 AI 索引</text>
              <text className="dg-sub" x="284" y="219">/clients/ · {CLIENTS.length + AI_TOOLS.length} tools</text>

              {/* Center hub */}
              <rect className="dg-core" x="138" y="98" width="144" height="64" rx="14" />
              <text x="210" y="126" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">机场图鉴核心库</text>
              <text x="210" y="145" textAnchor="middle" fill="rgba(255,255,255,0.82)" fontSize="9.5" fontFamily="monospace">Single Source of Truth</text>

              {/* Bottom anchor */}
              <text className="dg-sub" x="210" y="248" textAnchor="middle">核验 · 留痕 · 去重 · 客观披露</text>
            </svg>
          </div>
        </div>
      </section>

      {/* Screen 2: Brand Index Entrance */}
      <section className="section">
        <div className="container dir-split">
          <div className="dir-split__aside">
            <span className="eyebrow">01 / BRAND INDEX</span>
            <h2 className="section-title">品牌目录入口</h2>
            <p className="section-lead" style={{ fontSize: 14 }}>
              全站采用单一品牌数据库管理 {BRANDS.length} 家机场档案。每家品牌均拥有真实 Logo、独立详情页、公开资料来源与核验状态标记。
            </p>
            <div className="letter-grid" aria-label="按首字母筛选">
              <button
                type="button"
                className={`letter-btn ${activeLetter === 'ALL' ? 'letter-btn--active' : ''}`}
                onClick={() => setActiveLetter('ALL')}
              >
                全部
              </button>
              {letters.map((l) => (
                <button
                  key={l}
                  type="button"
                  className={`letter-btn ${activeLetter === l ? 'letter-btn--active' : ''}`}
                  onClick={() => setActiveLetter(l)}
                >
                  {l}
                </button>
              ))}
            </div>
            <Link to="/brands/" className="btn btn--ghost btn--sm" style={{ alignSelf: 'flex-start' }}>
              进入完整 {BRANDS.length} 家品牌目录
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="brand-rows">
            {directoryBrands.map((brand) => {
              const score = getCompletenessScore(brand);
              return (
                <div key={brand.brandId} className="brand-row">
                  <div className="brand-row__identity">
                    <BrandLogo brand={brand} size="md" />
                    <div style={{ minWidth: 0 }}>
                      <Link to={`/brands/${brand.slug}/`} className="brand-row__name">
                        {brand.nameZh}
                      </Link>
                      <div className="brand-row__sub">{brand.nameEn} · {brand.brandId}</div>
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
                    档案
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Screen 3: Featured Brand Dossier (EdgeNova) */}
      <section className="section section--surface">
        <div className="container">
          <div className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow eyebrow--champagne">02 / FEATURED DOSSIER</span>
              <h2 className="section-title">重点品牌档案：{featured.nameZh} {featured.nameEn}</h2>
            </div>
            <SponsoredBadge label="唯一重点商业推广" />
          </div>

          <div className="spotlight-editorial">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <BrandLogo brand={featured} size="lg" />
                <div>
                  <h3 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-primary)' }}>
                    {featured.nameZh}（{featured.nameEn}）
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
                    <span className="badge badge--cobalt">ID: {featured.brandId}</span>
                    <StatusBadge status={featured.verificationStatus} />
                  </div>
                </div>
              </div>
              <p style={{ fontSize: 14.5, lineHeight: 1.75, color: 'var(--text-secondary)' }}>
                {featured.description}
              </p>
              <div className="callout callout--disclosure">
                {featured.sponsorshipDisclosure}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <a
                  href={featured.registerUrl}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  className="btn btn--primary"
                >
                  官方注册入口
                  <ExternalLink size={15} />
                </a>
                <Link to="/brands/edgenova/" className="btn btn--ghost">
                  查看完整品牌档案
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, justifyContent: 'center' }}>
              {annualPromo && (
                <div className="plan-highlight-box plan-highlight-box--accent">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#8A6A31' }}>年付优惠套餐 · 需用优惠券</span>
                    <span className="badge badge--warning">折算月均</span>
                  </div>
                  <div className="plan-highlight-box__price">约 ¥5.9 / 月</div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-primary)' }}>
                    每月流量：{annualPromo.traffic}
                  </div>
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    口径说明：该价格为使用优惠券后的年付总价折算月均价，并非实际月付价格。优惠券条件、有效期与最终付款金额需在官方结算页核实。
                  </p>
                </div>
              )}

              {trialMonthly && (
                <div className="plan-highlight-box">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--brand-primary)' }}>新用户体验入口</span>
                    <span className="badge badge--cobalt">实际月付</span>
                  </div>
                  <div className="plan-highlight-box__price">¥15 / 月</div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-primary)' }}>
                    {trialMonthly.name}
                  </div>
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    适合首次使用先以单月验证本地网络环境与兼容性，另有 120GB 标准版（¥22/月）及 200GB/450GB 不限时包（¥168 / ¥299）。
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Screen 4: Plans Database Preview */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">03 / PLANS DATABASE</span>
              <h2 className="section-title">套餐口径数据库</h2>
              <p className="section-lead">
                严格区分「实际月付价」与「年付折算月均价」，不将未核实的价格填入表格。
              </p>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button type="button" className={`letter-btn ${planFilter === 'all' ? 'letter-btn--active' : ''}`} onClick={() => setPlanFilter('all')}>全部</button>
              <button type="button" className={`letter-btn ${planFilter === 'monthly' ? 'letter-btn--active' : ''}`} onClick={() => setPlanFilter('monthly')}>月付</button>
              <button type="button" className={`letter-btn ${planFilter === 'annual' ? 'letter-btn--active' : ''}`} onClick={() => setPlanFilter('annual')}>年付折算</button>
              <Link to="/plans/" className="btn btn--ghost btn--sm">完整表格 →</Link>
            </div>
          </div>

          <div className="db-table-wrap">
            <table className="db-table">
              <thead>
                <tr>
                  <th>品牌</th>
                  <th>套餐名称</th>
                  <th>价格口径</th>
                  <th>流量</th>
                  <th>周期</th>
                  <th>核验状态</th>
                </tr>
              </thead>
              <tbody>
                {filteredPlans.map(({ brand, plan }) => (
                  <tr key={plan.id} className={brand.isFeatured ? 'is-featured' : ''}>
                    <td>
                      <Link to={`/brands/${brand.slug}/`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600, color: 'var(--text-primary)' }}>
                        <BrandLogo brand={brand} size="sm" />
                        <span>{brand.nameZh}</span>
                      </Link>
                    </td>
                    <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{plan.name}</td>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{plan.priceDisplay}</div>
                      {plan.isAnnualizedEstimate && (
                        <div style={{ fontSize: 11.5, color: 'var(--status-warning-fg)' }}>年付折算值 · 非实际月付</div>
                      )}
                    </td>
                    <td>{plan.traffic}</td>
                    <td>{plan.billingCycle === 'monthly' ? '月付' : plan.billingCycle === 'annual' ? '年付' : '一次性'}</td>
                    <td><StatusBadge status={plan.verificationStatus} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Screen 5: Line Technology Index Topology */}
      <section className="section section--surface">
        <div className="container">
          <div className="section-header">
            <div className="section-header__copy">
              <span className="eyebrow">04 / LINE ARCHITECTURE</span>
              <h2 className="section-title">线路技术索引</h2>
              <p className="section-lead">将传输路径拆解为「国内第一跳接入」与「跨境传输段」，点击任一节点阅读独立技术解析。</p>
            </div>
            <Link to="/lines/" className="btn btn--ghost btn--sm">查看全部 8 篇词条 →</Link>
          </div>

          <div className="topology-card">
            <svg viewBox="0 0 920 110" width="100%" role="img" aria-label="跨境网络两段传输路径示意图">
              <rect x="10" y="25" width="150" height="60" rx="12" fill="var(--bg-canvas)" stroke="var(--border-strong)" />
              <text x="85" y="51" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">用户本地终端</text>
              <text x="85" y="69" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="monospace">Telecom / Unicom / CMCC</text>

              <line x1="160" y1="55" x2="260" y2="55" stroke="var(--brand-primary)" strokeWidth="2" />
              <text x="210" y="45" textAnchor="middle" fill="var(--brand-primary)" fontSize="10" fontWeight="600">第一跳接入</text>

              <rect x="260" y="25" width="170" height="60" rx="12" fill="var(--brand-primary-soft)" stroke="var(--brand-primary)" />
              <text x="345" y="51" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">国内入口 / 中转</text>
              <text x="345" y="69" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="monospace">BGP Multi-line / Relay</text>

              <line x1="430" y1="55" x2="550" y2="55" stroke="var(--brand-accent)" strokeWidth="2" strokeDasharray="6 4" />
              <text x="490" y="45" textAnchor="middle" fill="#9A7B40" fontSize="10" fontWeight="600">跨境传输通道</text>

              <rect x="550" y="25" width="165" height="60" rx="12" fill="var(--brand-accent-soft)" stroke="var(--brand-accent)" />
              <text x="632" y="51" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">跨境专线 / 出口</text>
              <text x="632" y="69" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="monospace">IPLC / IEPL / Public</text>

              <line x1="715" y1="55" x2="775" y2="55" stroke="var(--border-strong)" strokeWidth="2" />

              <rect x="775" y="25" width="135" height="60" rx="12" fill="var(--bg-canvas)" stroke="var(--border-strong)" />
              <text x="842" y="51" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">境外落地节点</text>
              <text x="842" y="69" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="monospace">HK / TW / JP / SG / US</text>
            </svg>

            <div className="topology-list">
              {primaryLineNodes.map((n) => (
                <Link key={n.slug} to={`/lines/${n.slug}/`} className="topology-node">
                  <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--brand-primary)' }}>{n.key}</span>
                  <span style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{n.desc}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Screen 6: Clients & AI Tools */}
      <section className="section">
        <div className="container grid-2" style={{ gap: 28 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="section-header" style={{ marginBottom: 4 }}>
              <div>
                <span className="eyebrow">05 / CLIENTS</span>
                <h2 className="section-title" style={{ marginTop: 6 }}>客户端中心</h2>
              </div>
              <Link to="/clients/" className="prose-link" style={{ fontSize: 13.5 }}>全部客户端 →</Link>
            </div>
            <div className="grid-2" style={{ gap: 12 }}>
              {CLIENTS.slice(0, 4).map((c) => (
                <Link key={c.slug} to={`/clients/${c.slug}/`} className="software-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    {c.logoUrl ? (
                      <span className="brand-logo brand-logo--sm">
                        <img src={c.logoUrl} alt={`${c.name} Logo`} loading="lazy" />
                      </span>
                    ) : (
                      <span className="brand-logo brand-logo--sm brand-logo--fallback">{c.monogram}</span>
                    )}
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)' }}>{c.name}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{c.platforms.slice(0, 2).join(' / ')}</div>
                    </div>
                  </div>
                  <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{c.summary}</p>
                </Link>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="section-header" style={{ marginBottom: 4 }}>
              <div>
                <span className="eyebrow">06 / AI TOOLS</span>
                <h2 className="section-title" style={{ marginTop: 6 }}>AI 工具索引（{AI_TOOLS.length}）</h2>
              </div>
              <Link to="/ai/" className="prose-link" style={{ fontSize: 13.5 }}>全部 {AI_TOOLS.length} 款 →</Link>
            </div>
            <div className="grid-2" style={{ gap: 12 }}>
              {AI_TOOLS.slice(0, 4).map((t) => (
                <Link key={t.slug} to={`/ai/${t.slug}/`} className="software-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="brand-logo brand-logo--sm">
                      <img src={t.logoUrl} alt={`${t.name} Logo`} loading="lazy" />
                    </span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)' }}>{t.name}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{t.company}</div>
                    </div>
                  </div>
                  <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{t.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Screen 7: Knowledge & Updates Center */}
      <section className="section section--surface">
        <div className="container knowledge-updates-grid">
          <div>
            <div className="section-header">
              <div>
                <span className="eyebrow">07 / KNOWLEDGE</span>
                <h2 className="section-title" style={{ marginTop: 6 }}>精选知识百科</h2>
              </div>
              <Link to="/knowledge/" className="prose-link" style={{ fontSize: 13.5 }}>全部 {ARTICLES.length} 篇 →</Link>
            </div>
            <div className="grid-2" style={{ gap: 14 }}>
              {ARTICLES.slice(0, 4).map((a) => (
                <Link key={a.slug} to={`/knowledge/${a.slug}/`} className="card card--interactive card--pad" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <span className="badge badge--cobalt" style={{ alignSelf: 'flex-start' }}>{a.category}</span>
                  <h3 style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.4, color: 'var(--text-primary)' }}>{a.title}</h3>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>{a.directAnswer}</p>
                  <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 'auto' }}>{a.updatedAt} · {a.readingTime}</span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="section-header">
              <div>
                <span className="eyebrow">UPDATES</span>
                <h2 className="section-title" style={{ marginTop: 6 }}>真实更新记录</h2>
              </div>
              <Link to="/updates/" className="prose-link" style={{ fontSize: 13.5 }}>全部 →</Link>
            </div>
            <div className="card card--pad">
              <div className="timeline">
                {realUpdates.map((u, idx) => (
                  <div key={idx} className="timeline__item">
                    <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{u.date} · {u.brand}</span>
                    <Link to={u.to} style={{ fontSize: 13.5, color: 'var(--text-primary)', lineHeight: 1.5 }}>
                      {u.summary}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Screen 8: Methodology & Trust */}
      <section className="section section--tight">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">08 / METHODOLOGY</span>
              <h2 className="section-title" style={{ marginTop: 6 }}>采集与核验标准</h2>
            </div>
            <Link to="/methodology/" className="btn btn--ghost btn--sm">阅读完整说明 →</Link>
          </div>
          <div className="grid-4">
            {[
              { title: '品牌大全 (12)', desc: '真实 WebP Logo、独立数字档案与完整度标注。', to: '/brands/' },
              { title: '品牌资料对照', desc: '任意选择 3 家品牌并排对比口径与架构。', to: '/compare/' },
              { title: '套餐口径数据库', desc: '严格区分实际月付价、年付折算与不限时包。', to: '/plans/' },
              { title: '机场选择指南', desc: '五步理性核验法，拒绝主观无来源榜单。', to: '/selection-guide/' },
              { title: '线路技术百科 (8)', desc: 'IPLC、IEPL、BGP 中转、普通中转与直连解析。', to: '/lines/' },
              { title: '客户端中心 (12)', desc: '真实 Logo 与 GitHub/App Store 官方下载入口。', to: '/clients/' },
              { title: 'AI 工具库 (36)', desc: '真实矢量 SVG 图标矩阵与地区访问提示。', to: '/ai/' },
              { title: '知识与排障 (48)', desc: '6 大主题集群 × 8 篇原创百科与故障排查。', to: '/knowledge/' },
            ].map((m) => (
              <Link key={m.title} to={m.to} className="card card--interactive card--pad" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{m.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{m.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
