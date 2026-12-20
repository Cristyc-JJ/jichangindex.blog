import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, BookMarked, ChevronRight, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/site';
import { getRouteSeo } from '../seo/routeMeta';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('jc-theme');
      if (saved === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        setDark(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    const seo = getRouteSeo(pathname);
    document.title = seo.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', seo.description);
    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) canonEl.setAttribute('href', seo.canonical);
  }, [pathname]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    if (next) {
      document.documentElement.setAttribute('data-theme', 'dark');
      try { localStorage.setItem('jc-theme', 'dark'); } catch { /* ignore */ }
    } else {
      document.documentElement.removeAttribute('data-theme');
      try { localStorage.setItem('jc-theme', 'light'); } catch { /* ignore */ }
    }
  };

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    if (to === '/knowledge/' && pathname.startsWith('/guides/')) return true;
    return pathname.startsWith(to);
  };

  return (
    <div className="archive-shell">
      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="brand-mark">
            <span className="brand-mark__icon" aria-hidden="true">
              <BookMarked size={18} />
            </span>
            <span>
              <span className="brand-mark__zh" style={{ display: 'block' }}>{SITE_CONFIG.nameZh}</span>
              <span className="brand-mark__en" style={{ display: 'block' }}>{SITE_CONFIG.nameEn}</span>
            </span>
          </Link>

          <nav aria-label="主导航" className="desktop-nav">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`desktop-nav__link ${isActive(link.to) ? 'desktop-nav__link--active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link to="/search/" className="icon-btn" aria-label="全站搜索" title="全站搜索">
              <Search size={16} />
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              className="icon-btn"
              aria-label={dark ? '切换浅色模式' : '切换深色模式'}
              title={dark ? '切换浅色模式' : '切换深色模式'}
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link to="/brands/" className="btn btn--primary btn--sm" style={{ display: 'inline-flex' }}>
              目录
            </Link>
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <nav aria-label="移动端菜单" className="mobile-drawer">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`mobile-drawer__link ${isActive(link.to) ? 'mobile-drawer__link--active' : ''}`}
            >
              <span>{link.label}</span>
              <ChevronRight size={16} aria-hidden="true" />
            </Link>
          ))}
          <Link to="/glossary/" className="mobile-drawer__link">
            <span>术语表</span>
            <ChevronRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/methodology/" className="mobile-drawer__link">
            <span>核验方法论与披露</span>
            <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      )}

      <main className="archive-main" data-pagefind-body>
        {children}
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="site-footer__grid">
            <div>
              <div className="brand-mark" style={{ marginBottom: 12 }}>
                <span className="brand-mark__icon" aria-hidden="true">
                  <BookMarked size={18} />
                </span>
                <span>
                  <span className="brand-mark__zh" style={{ display: 'block' }}>{SITE_CONFIG.nameZh}</span>
                  <span className="brand-mark__en" style={{ display: 'block' }}>{SITE_CONFIG.nameEn}</span>
                </span>
              </div>
              <p style={{ fontSize: 13.5, lineHeight: 1.7, maxWidth: 460 }}>
                {SITE_CONFIG.description}
              </p>
              <div className="site-footer__disclosure">{SITE_CONFIG.disclosureText}</div>
            </div>

            <div>
              <h3 className="site-footer__col-title">核心档案</h3>
              <ul className="site-footer__links">
                <li><Link to="/brands/">品牌大全（12 家）</Link></li>
                <li><Link to="/plans/">套餐数据库</Link></li>
                <li><Link to="/compare/">品牌资料对照</Link></li>
                <li><Link to="/selection-guide/">机场选择指南</Link></li>
                <li><Link to="/lines/">线路技术百科</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="site-footer__col-title">工具与百科</h3>
              <ul className="site-footer__links">
                <li><Link to="/clients/">客户端中心</Link></li>
                <li><Link to="/ai/">AI 工具索引</Link></li>
                <li><Link to="/knowledge/">知识百科</Link></li>
                <li><Link to="/glossary/">术语词典</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="site-footer__col-title">透明与索引</h3>
              <ul className="site-footer__links">
                <li><Link to="/updates/">更新档案</Link></li>
                <li><Link to="/faq/">常见问题</Link></li>
                <li><Link to="/methodology/">核验方法论</Link></li>
                <li><a href="/sitemap.xml">Sitemap</a></li>
                <li><a href="/llms.txt">llms.txt</a></li>
              </ul>
            </div>
          </div>

          <div className="site-footer__bottom">
            <span>© {new Date().getFullYear()} {SITE_CONFIG.nameZh} · {SITE_CONFIG.domain} · 最后核验 {SITE_CONFIG.lastUpdated}</span>
            <span>Premium Digital Archive V2.0</span>
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          className="back-to-top"
          aria-label="回到顶部"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
};
