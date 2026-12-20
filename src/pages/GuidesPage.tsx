import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ARTICLE_CLUSTERS, ARTICLES, getArticleCluster } from '../data/articles';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const GuidesPage: React.FC = () => {
  const [cluster, setCluster] = useState<string>('全部');
  const [keyword, setKeyword] = useState('');

  const clusterCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of ARTICLE_CLUSTERS) map[c] = 0;
    for (const a of ARTICLES) {
      const cl = getArticleCluster(a);
      map[cl] = (map[cl] || 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      if (cluster !== '全部' && getArticleCluster(a) !== cluster) return false;
      if (kw && !`${a.title} ${a.directAnswer} ${a.keywords.join(' ')}`.toLowerCase().includes(kw)) return false;
      return true;
    });
  }, [cluster, keyword]);

  return (
    <div className="container section section--tight">
      <Breadcrumbs items={[{ label: '首页', to: '/' }, { label: '知识百科' }]} />
      <div style={{ marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span className="eyebrow">KNOWLEDGE ARCHIVE · 6 CLUSTERS · {ARTICLES.length} ARTICLES</span>
        <h1 className="page-title">机场知识百科与 6 大主题集群</h1>
        <p className="section-lead">
          完整收录 {ARTICLES.length} 篇原创科普与核验指南，按「推荐与选购、线路技术、套餐与价格、客户端教程、故障排查、品牌与核验」六大主题集群组织（每集群 8 篇），每篇均支持 Sticky 双侧栏与 Scroll-Spy 目录阅读体验。
        </p>
      </div>

      <div className="card card--pad" style={{ marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="dir-controls" style={{ gridTemplateColumns: '1fr auto' }}>
          <input
            type="search"
            className="field-input"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="搜索文章标题或关键词（如 IEPL、TUN、每 GB 成本、域名变更）…"
            aria-label="搜索知识百科"
          />
          <div style={{ fontSize: 13, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
            显示 {filtered.length} / {ARTICLES.length} 篇
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button
            type="button"
            className={`letter-btn ${cluster === '全部' ? 'letter-btn--active' : ''}`}
            onClick={() => setCluster('全部')}
            style={{ padding: '0 14px', height: 34 }}
          >
            全部 ({ARTICLES.length})
          </button>
          {ARTICLE_CLUSTERS.map((c) => (
            <button
              key={c}
              type="button"
              className={`letter-btn ${cluster === c ? 'letter-btn--active' : ''}`}
              onClick={() => setCluster(c)}
              style={{ padding: '0 14px', height: 34 }}
            >
              {c} ({clusterCounts[c] || 0})
            </button>
          ))}
        </div>
      </div>

      <div className="grid-2">
        {filtered.map((a) => (
          <Link
            key={a.slug}
            to={`/knowledge/${a.slug}/`}
            className="card card--interactive card--pad"
            style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span className="badge badge--cobalt">{getArticleCluster(a)}</span>
              <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                {a.updatedAt} · {a.readingTime}
              </span>
            </div>
            <h2 style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.45, color: 'var(--text-primary)' }}>
              {a.title}
            </h2>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              {a.directAnswer}
            </p>
            <span className="prose-link" style={{ marginTop: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5 }}>
              阅读全文 <ArrowRight size={14} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};
