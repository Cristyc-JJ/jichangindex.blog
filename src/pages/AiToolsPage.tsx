import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { AI_CATEGORIES, AI_TOOLS } from '../data/aiTools';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const AiToolsPage: React.FC = () => {
  const [cat, setCat] = useState<string>('全部');
  const [keyword, setKeyword] = useState('');

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return AI_TOOLS.filter((t) => {
      if (cat !== '全部' && t.category !== cat) return false;
      if (kw && !`${t.name} ${t.company} ${t.summary} ${t.category}`.toLowerCase().includes(kw)) return false;
      return true;
    });
  }, [cat, keyword]);

  return (
    <div className="container section section--tight">
      <Breadcrumbs items={[{ label: '首页', to: '/' }, { label: 'AI 工具' }]} />

      <div style={{ marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span className="eyebrow">AI TOOLS MATRIX · {AI_TOOLS.length} TOOLS</span>
        <h1 className="page-title">AI 工具库与真实 Logo 矩阵</h1>
        <p className="section-lead">
          完整收录 {AI_TOOLS.length} 款主流 AI 工具（覆盖通用对话与搜索、AI 编程与 Agent、图像/视频/音频创作三大类），均配备本地真实 SVG 图标、官方入口与地区访问说明。
        </p>
      </div>

      <div className="card card--pad" style={{ marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="dir-controls" style={{ gridTemplateColumns: '1fr auto' }}>
          <input
            type="search"
            className="field-input"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="搜索 AI 工具名、公司或分类（如 ChatGPT、Claude Code、Midjourney）…"
            aria-label="搜索 AI 工具"
          />
          <div style={{ fontSize: 13, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
            显示 {filtered.length} / {AI_TOOLS.length}
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {['全部', ...AI_CATEGORIES].map((c) => (
            <button
              key={c}
              type="button"
              className={`letter-btn ${cat === c ? 'letter-btn--active' : ''}`}
              onClick={() => setCat(c)}
              style={{ padding: '0 14px', height: 34 }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="software-grid">
        {filtered.map((t) => (
          <div key={t.slug} className="software-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span className="brand-logo brand-logo--md">
                <img src={t.logoUrl} alt={`${t.name} Logo`} loading="lazy" />
              </span>
              <div style={{ minWidth: 0 }}>
                <Link to={`/ai/${t.slug}/`} style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--text-primary)' }}>
                  {t.name}
                </Link>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.company}</div>
              </div>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>{t.summary}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              <span className="badge badge--neutral">{t.category}</span>
              <span className={`badge ${t.needsProxy === '国内可直连' ? 'badge--success' : 'badge--warning'}`}>
                {t.needsProxy}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
              <Link to={`/ai/${t.slug}/`} className="prose-link" style={{ fontSize: 12.5, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                访问说明 <ArrowRight size={13} />
              </Link>
              <a href={t.officialUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12.5, color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                官网 <ExternalLink size={12} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
