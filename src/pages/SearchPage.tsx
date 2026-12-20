import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { BRANDS } from '../data/brands';
import { LINE_DOCS } from '../data/lines';
import { CLIENTS } from '../data/clients';
import { AI_TOOLS } from '../data/aiTools';
import { ARTICLES } from '../data/articles';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BrandLogo } from '../components/BrandLogo';

export const SearchPage: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');
  const kw = query.trim().toLowerCase();

  const results = useMemo(() => {
    const match = (text: string) => (!kw ? true : text.toLowerCase().includes(kw));
    return {
      brands: BRANDS.filter((b) => match(`${b.brandId} ${b.nameZh} ${b.nameEn} ${b.aliases.join(' ')} ${b.summary}`)),
      lines: LINE_DOCS.filter((l) => match(`${l.key} ${l.title} ${l.shortTitle} ${l.summary}`)),
      clients: CLIENTS.filter((c) => match(`${c.name} ${c.shortName} ${c.summary} ${c.platforms.join(' ')}`)),
      ai: AI_TOOLS.filter((t) => match(`${t.name} ${t.company} ${t.summary}`)),
      articles: ARTICLES.filter((a) => match(`${a.title} ${a.directAnswer} ${a.category} ${a.keywords.join(' ')}`)),
    };
  }, [kw]);

  const total = results.brands.length + results.lines.length + results.clients.length + results.ai.length + results.articles.length;

  return (
    <div className="container section section--tight">
      <Breadcrumbs items={[{ label: '首页', to: '/' }, { label: '全站搜索' }]} />
      <div style={{ marginBottom: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span className="eyebrow">ARCHIVE SEARCH</span>
        <h1 className="page-title">全站资料检索</h1>
        <p className="section-lead">检索 12 家品牌档案、线路词条、客户端、AI 工具与知识百科（生产构建同步生成 Pagefind 索引）。</p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setParams(query.trim() ? { q: query.trim() } : {});
        }}
        className="hero-search__bar"
        style={{ maxWidth: 680, marginBottom: 18 }}
      >
        <Search size={18} color="var(--text-muted)" />
        <input
          type="search"
          className="hero-search__input"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setParams(e.target.value.trim() ? { q: e.target.value.trim() } : {}, { replace: true });
          }}
          placeholder="输入品牌、套餐、线路、客户端或关键词…"
          aria-label="全站搜索"
        />
        <button type="submit" className="btn btn--primary btn--sm">搜索</button>
      </form>

      <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 24 }}>
        当前共匹配 <strong style={{ color: 'var(--text-primary)' }}>{total}</strong> 条资料记录。
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        {results.brands.length > 0 && (
          <section>
            <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>品牌档案（{results.brands.length}）</h2>
            <div className="grid-2" style={{ gap: 12 }}>
              {results.brands.map((b) => (
                <Link key={b.slug} to={`/brands/${b.slug}/`} className="card card--interactive card--pad" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <BrandLogo brand={b} size="md" />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700 }}>{b.nameZh} {b.nameEn}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{b.brandId} · 更新 {b.updatedAt}</div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {results.clients.length > 0 && (
          <section>
            <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>客户端（{results.clients.length}）</h2>
            <div className="grid-3" style={{ gap: 12 }}>
              {results.clients.map((c) => (
                <Link key={c.slug} to={`/clients/${c.slug}/`} className="software-card">
                  <div style={{ fontWeight: 700 }}>{c.name}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{c.platforms.join(' / ')}</div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {results.ai.length > 0 && (
          <section>
            <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>AI 工具（{results.ai.length}）</h2>
            <div className="grid-4" style={{ gap: 12 }}>
              {results.ai.map((t) => (
                <Link key={t.slug} to={`/ai/${t.slug}/`} className="software-card">
                  <div style={{ fontWeight: 700 }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.company}</div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {results.lines.length > 0 && (
          <section>
            <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>线路技术（{results.lines.length}）</h2>
            <div className="grid-2" style={{ gap: 12 }}>
              {results.lines.map((l) => (
                <Link key={l.slug} to={`/lines/${l.slug}/`} className="card card--interactive card--pad">
                  <div style={{ fontWeight: 700 }}>{l.title}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>{l.summary}</div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {results.articles.length > 0 && (
          <section>
            <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>知识百科（{results.articles.length}）</h2>
            <div className="grid-2" style={{ gap: 12 }}>
              {results.articles.map((a) => (
                <Link key={a.slug} to={`/knowledge/${a.slug}/`} className="card card--interactive card--pad">
                  <div style={{ fontWeight: 700 }}>{a.title}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>{a.directAnswer}</div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
