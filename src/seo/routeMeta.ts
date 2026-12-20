import { BRANDS, getBrandBySlug } from '../data/brands';
import { LINE_DOCS, getLineBySlug } from '../data/lines';
import { CLIENTS, getClientBySlug } from '../data/clients';
import { AI_TOOLS, getAiToolBySlug } from '../data/aiTools';
import { ARTICLES, getArticleBySlug } from '../data/articles';
import { SITE_CONFIG } from '../data/site';

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
  canonical: string;
  ogType: 'website' | 'article';
  lastmod: string;
  priority: string;
  jsonLd: Array<Record<string, unknown>>;
}

function abs(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_CONFIG.domain}${normalized}`;
}

function breadcrumb(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function getAllStaticRoutes(): string[] {
  return [
    '/',
    '/brands/',
    '/plans/',
    '/lines/',
    '/clients/',
    '/ai/',
    '/knowledge/',
    '/compare/',
    '/selection-guide/',
    '/glossary/',
    '/updates/',
    '/faq/',
    '/methodology/',
    '/search/',
    ...BRANDS.map((b) => `/brands/${b.slug}/`),
    ...BRANDS.map((b) => `/plans/${b.slug}/`),
    ...LINE_DOCS.map((l) => `/lines/${l.slug}/`),
    ...CLIENTS.map((c) => `/clients/${c.slug}/`),
    ...AI_TOOLS.map((t) => `/ai/${t.slug}/`),
    ...ARTICLES.map((a) => `/knowledge/${a.slug}/`),
  ];
}

export function getRouteSeo(rawPath: string): RouteSeo {
  const path = rawPath === '/' ? '/' : rawPath.endsWith('/') ? rawPath : `${rawPath}/`;

  if (path === '/') {
    return {
      path,
      title: '机场图鉴 JICHANG INDEX｜中文机场品牌资料索引与数字档案馆',
      description:
        '机场图鉴（jichangindex.blog）收录 12 家机场品牌独立档案，提供套餐口径数据库、线路技术索引、客户端中心、AI 工具官方入口与核验记录。边缘节点为唯一重点商业推广品牌。',
      canonical: abs('/'),
      ogType: 'website',
      lastmod: SITE_CONFIG.lastUpdated,
      priority: '1.0',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: `${SITE_CONFIG.nameZh} ${SITE_CONFIG.nameEn}`,
          url: abs('/'),
          description: SITE_CONFIG.tagline,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: SITE_CONFIG.nameZh,
          alternateName: SITE_CONFIG.nameEn,
          url: abs('/'),
          potentialAction: {
            '@type': 'SearchAction',
            target: `${abs('/search/')}?q={search_term_string}`,
            'query-input': 'required name=search_term_string',
          },
        },
      ],
    };
  }

  if (path === '/brands/') {
    return {
      path,
      title: '机场品牌大全与资料索引｜机场图鉴',
      description: `收录 ${BRANDS.length} 家机场品牌独立数字档案，支持 A-Z 索引、线路筛选与资料完整度查看。`,
      canonical: abs('/brands/'),
      ogType: 'website',
      lastmod: SITE_CONFIG.lastUpdated,
      priority: '0.9',
      jsonLd: [
        breadcrumb([{ name: '首页', path: '/' }, { name: '品牌目录', path: '/brands/' }]),
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: '机场品牌档案目录',
          numberOfItems: BRANDS.length,
          itemListElement: BRANDS.map((b, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: `${b.nameZh} ${b.nameEn}`,
            url: abs(`/brands/${b.slug}/`),
          })),
        },
      ],
    };
  }

  if (path === '/plans/') {
    return {
      path,
      title: '机场套餐数据库与价格口径查询｜机场图鉴',
      description: '汇总 12 家机场品牌的套餐价格、流量额度、计费周期与核验状态，严格区分实际月付价与年付折算月均价。',
      canonical: abs('/plans/'),
      ogType: 'website',
      lastmod: SITE_CONFIG.lastUpdated,
      priority: '0.85',
      jsonLd: [breadcrumb([{ name: '首页', path: '/' }, { name: '套餐数据库', path: '/plans/' }])],
    };
  }

  if (path === '/lines/') {
    return {
      path,
      title: '机场线路技术索引：IPLC/IEPL/BGP/中转/直连｜机场图鉴',
      description: `收录 ${LINE_DOCS.length} 篇线路架构解析与核验指南，厘清国内第一跳接入与跨境传输段边界。`,
      canonical: abs('/lines/'),
      ogType: 'website',
      lastmod: SITE_CONFIG.lastUpdated,
      priority: '0.85',
      jsonLd: [breadcrumb([{ name: '首页', path: '/' }, { name: '线路技术', path: '/lines/' }])],
    };
  }

  if (path === '/clients/') {
    return {
      path,
      title: '客户端中心：Clash Verge Rev、Mihomo、Shadowrocket 等官方索引｜机场图鉴',
      description: `整理 ${CLIENTS.length} 款常见代理客户端与内核的官方项目入口、支持平台、协议兼容性与使用步骤。`,
      canonical: abs('/clients/'),
      ogType: 'website',
      lastmod: SITE_CONFIG.lastUpdated,
      priority: '0.8',
      jsonLd: [breadcrumb([{ name: '首页', path: '/' }, { name: '客户端中心', path: '/clients/' }])],
    };
  }

  if (path === '/ai/') {
    return {
      path,
      title: 'AI 工具官方入口索引：ChatGPT、Claude、Gemini、DeepSeek｜机场图鉴',
      description: '整理主流 AI 工具官方网站、支持平台与网络区域访问说明，避免误入非官方镜像。',
      canonical: abs('/ai/'),
      ogType: 'website',
      lastmod: SITE_CONFIG.lastUpdated,
      priority: '0.75',
      jsonLd: [breadcrumb([{ name: '首页', path: '/' }, { name: 'AI 工具', path: '/ai/' }])],
    };
  }

  if (path === '/knowledge/' || path === '/guides/') {
    return {
      path: '/knowledge/',
      title: '机场知识百科与核验指南（10 篇原创教程）｜机场图鉴',
      description: '聚焦机场官网核验、档案建立、套餐字段解析、流量重置规则、IPLC/IEPL 区别与客户端兼容性。',
      canonical: abs('/knowledge/'),
      ogType: 'website',
      lastmod: SITE_CONFIG.lastUpdated,
      priority: '0.8',
      jsonLd: [breadcrumb([{ name: '首页', path: '/' }, { name: '知识百科', path: '/knowledge/' }])],
    };
  }

  if (path === '/compare/') {
    return {
      path,
      title: '机场品牌资料横向对照（参数 / 口径 / 核验状态）｜机场图鉴',
      description: '选择任意 3 家收录品牌横向对比套餐价格口径、线路类型、协议、设备限制与资料完整度。',
      canonical: abs('/compare/'),
      ogType: 'website',
      lastmod: SITE_CONFIG.lastUpdated,
      priority: '0.8',
      jsonLd: [breadcrumb([{ name: '首页', path: '/' }, { name: '资料对照', path: '/compare/' }])],
    };
  }

  if (path === '/selection-guide/') {
    return {
      path,
      title: '机场选择指南：五步理性核验法｜机场图鉴',
      description: '按流量需求、实际月付/年付折算口径、线路架构、客户端兼容与风险控制五步理性选择机场服务。',
      canonical: abs('/selection-guide/'),
      ogType: 'article',
      lastmod: SITE_CONFIG.lastUpdated,
      priority: '0.8',
      jsonLd: [breadcrumb([{ name: '首页', path: '/' }, { name: '选择指南', path: '/selection-guide/' }])],
    };
  }

  if (path === '/glossary/') {
    return {
      path,
      title: '机场档案与网络术语词典｜机场图鉴',
      description: '统一解释 IPLC、IEPL、BGP 中转、流量倍率、折算月均价、Mihomo 与核验状态等常见术语。',
      canonical: abs('/glossary/'),
      ogType: 'website',
      lastmod: SITE_CONFIG.lastUpdated,
      priority: '0.65',
      jsonLd: [breadcrumb([{ name: '首页', path: '/' }, { name: '术语词典', path: '/glossary/' }])],
    };
  }

  if (path === '/updates/') {
    return {
      path,
      title: '全站品牌档案更新记录｜机场图鉴',
      description: '汇总机场图鉴 12 家品牌档案的真实资料建立、Logo 校验、套餐与核验变更记录。',
      canonical: abs('/updates/'),
      ogType: 'website',
      lastmod: SITE_CONFIG.lastUpdated,
      priority: '0.65',
      jsonLd: [breadcrumb([{ name: '首页', path: '/' }, { name: '更新档案', path: '/updates/' }])],
    };
  }

  if (path === '/faq/') {
    return {
      path,
      title: '机场图鉴常见问题（FAQ）｜机场图鉴',
      description: '解答机场图鉴定位、边缘节点年付折算口径、待核实状态含义与商业推广披露规则。',
      canonical: abs('/faq/'),
      ogType: 'website',
      lastmod: SITE_CONFIG.lastUpdated,
      priority: '0.65',
      jsonLd: [breadcrumb([{ name: '首页', path: '/' }, { name: '常见问题', path: '/faq/' }])],
    };
  }

  if (path === '/methodology/' || path === '/about/') {
    return {
      path: '/methodology/',
      title: '核验方法论与商业推广披露｜机场图鉴',
      description: '说明机场图鉴的资料采集来源分级、核验状态定义、更新原则与边缘节点商业合作披露。',
      canonical: abs('/methodology/'),
      ogType: 'website',
      lastmod: SITE_CONFIG.lastUpdated,
      priority: '0.6',
      jsonLd: [breadcrumb([{ name: '首页', path: '/' }, { name: '核验方法论', path: '/methodology/' }])],
    };
  }

  if (path === '/search/') {
    return {
      path,
      title: '全站资料检索｜机场图鉴',
      description: '使用全文搜索检索 12 家机场品牌档案、套餐口径、线路技术、客户端、AI 工具与知识百科。',
      canonical: abs('/search/'),
      ogType: 'website',
      lastmod: SITE_CONFIG.lastUpdated,
      priority: '0.4',
      jsonLd: [breadcrumb([{ name: '首页', path: '/' }, { name: '全站搜索', path: '/search/' }])],
    };
  }

  const brandMatch = path.match(/^\/brands\/([^/]+)\/$/);
  if (brandMatch) {
    const b = getBrandBySlug(brandMatch[1]);
    if (b) {
      return {
        path,
        title: `${b.nameZh} ${b.nameEn} 品牌档案、套餐与资料核验｜机场图鉴`,
        description: `${b.nameZh}（${b.brandId}）：${b.summary}`,
        canonical: abs(`/brands/${b.slug}/`),
        ogType: 'article',
        lastmod: b.updatedAt,
        priority: b.isFeatured ? '0.95' : '0.8',
        jsonLd: [
          breadcrumb([{ name: '首页', path: '/' }, { name: '品牌目录', path: '/brands/' }, { name: b.nameZh, path: `/brands/${b.slug}/` }]),
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: `${b.nameZh} ${b.nameEn} 品牌档案`,
            datePublished: b.updatedAt,
            dateModified: b.updatedAt,
            author: { '@type': 'Organization', name: SITE_CONFIG.nameZh },
            publisher: { '@type': 'Organization', name: SITE_CONFIG.nameZh, url: abs('/') },
            mainEntityOfPage: abs(`/brands/${b.slug}/`),
            description: b.summary,
          },
        ],
      };
    }
  }

  const planMatch = path.match(/^\/plans\/([^/]+)\/$/);
  if (planMatch) {
    const b = getBrandBySlug(planMatch[1]);
    if (b) {
      return {
        path,
        title: `${b.nameZh} ${b.nameEn} 套餐价格与口径明细｜机场图鉴`,
        description: `整理 ${b.nameZh}（${b.brandId}）已登记的 ${b.plans.length} 条套餐价格、流量额度、计费周期与核验状态。`,
        canonical: abs(`/plans/${b.slug}/`),
        ogType: 'article',
        lastmod: b.updatedAt,
        priority: '0.7',
        jsonLd: [
          breadcrumb([
            { name: '首页', path: '/' },
            { name: '套餐数据库', path: '/plans/' },
            { name: b.nameZh, path: `/plans/${b.slug}/` },
          ]),
        ],
      };
    }
  }

  const lineMatch = path.match(/^\/lines\/([^/]+)\/$/);
  if (lineMatch) {
    const l = getLineBySlug(lineMatch[1]);
    if (l) {
      return {
        path,
        title: `${l.title}｜机场图鉴`,
        description: l.summary,
        canonical: abs(`/lines/${l.slug}/`),
        ogType: 'article',
        lastmod: l.updatedAt,
        priority: '0.75',
        jsonLd: [
          breadcrumb([{ name: '首页', path: '/' }, { name: '线路技术', path: '/lines/' }, { name: l.shortTitle, path: `/lines/${l.slug}/` }]),
          {
            '@context': 'https://schema.org',
            '@type': 'TechArticle',
            headline: l.title,
            datePublished: l.updatedAt,
            dateModified: l.updatedAt,
            author: { '@type': 'Organization', name: SITE_CONFIG.nameZh },
            publisher: { '@type': 'Organization', name: SITE_CONFIG.nameZh, url: abs('/') },
            mainEntityOfPage: abs(`/lines/${l.slug}/`),
            description: l.summary,
          },
        ],
      };
    }
  }

  const clientMatch = path.match(/^\/clients\/([^/]+)\/$/);
  if (clientMatch) {
    const c = getClientBySlug(clientMatch[1]);
    if (c) {
      return {
        path,
        title: `${c.name} 官方下载入口、平台支持与使用说明｜机场图鉴`,
        description: c.summary,
        canonical: abs(`/clients/${c.slug}/`),
        ogType: 'article',
        lastmod: c.updatedAt,
        priority: '0.7',
        jsonLd: [
          breadcrumb([{ name: '首页', path: '/' }, { name: '客户端中心', path: '/clients/' }, { name: c.name, path: `/clients/${c.slug}/` }]),
          {
            '@context': 'https://schema.org',
            '@type': 'TechArticle',
            headline: `${c.name} 使用与兼容性说明`,
            datePublished: c.updatedAt,
            dateModified: c.updatedAt,
            author: { '@type': 'Organization', name: SITE_CONFIG.nameZh },
            mainEntityOfPage: abs(`/clients/${c.slug}/`),
          },
        ],
      };
    }
  }

  const aiMatch = path.match(/^\/ai\/([^/]+)\/$/);
  if (aiMatch) {
    const t = getAiToolBySlug(aiMatch[1]);
    if (t) {
      return {
        path,
        title: `${t.name}（${t.company}）官方入口与访问说明｜机场图鉴`,
        description: t.summary,
        canonical: abs(`/ai/${t.slug}/`),
        ogType: 'article',
        lastmod: t.updatedAt,
        priority: '0.68',
        jsonLd: [
          breadcrumb([{ name: '首页', path: '/' }, { name: 'AI 工具', path: '/ai/' }, { name: t.name, path: `/ai/${t.slug}/` }]),
        ],
      };
    }
  }

  const artMatch = path.match(/^\/(?:knowledge|guides)\/([^/]+)\/$/);
  if (artMatch) {
    const a = getArticleBySlug(artMatch[1]);
    if (a) {
      return {
        path: `/knowledge/${a.slug}/`,
        title: a.metaTitle,
        description: a.description,
        canonical: abs(`/knowledge/${a.slug}/`),
        ogType: 'article',
        lastmod: a.updatedAt,
        priority: '0.75',
        jsonLd: [
          breadcrumb([{ name: '首页', path: '/' }, { name: '知识百科', path: '/knowledge/' }, { name: a.title, path: `/knowledge/${a.slug}/` }]),
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: a.title,
            datePublished: a.publishedAt,
            dateModified: a.updatedAt,
            keywords: a.keywords.join(', '),
            author: { '@type': 'Organization', name: SITE_CONFIG.nameZh },
            publisher: { '@type': 'Organization', name: SITE_CONFIG.nameZh, url: abs('/') },
            mainEntityOfPage: abs(`/knowledge/${a.slug}/`),
            description: a.description,
          },
        ],
      };
    }
  }

  return {
    path,
    title: '页面未找到｜机场图鉴 JICHANG INDEX',
    description: '您访问的页面不存在，请返回机场图鉴首页。',
    canonical: abs('/'),
    ogType: 'website',
    lastmod: SITE_CONFIG.lastUpdated,
    priority: '0.1',
    jsonLd: [],
  };
}
