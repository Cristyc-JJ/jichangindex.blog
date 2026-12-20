export const SITE_CONFIG = {
  domain: 'https://jichangindex.blog',
  nameZh: '机场图鉴',
  nameEn: 'JICHANG INDEX',
  slogan: '让机场信息更透明，让每一次选择都有依据。',
  tagline: '中文机场品牌资料索引与信息查询平台',
  description:
    '机场图鉴（JICHANG INDEX）— 让机场信息更透明，让每一次选择都有依据。采用数字档案馆模式收录 12 家机场品牌独立档案、套餐口径数据库、线路技术百科、客户端与 AI 工具官方入口。边缘节点为唯一重点商业推广品牌，其余品牌保持中立收录。',
  lastUpdated: '2026-12-20',
  featuredBrandSlug: 'edgenova',
  indexNowKey: 'jichangindex-indexnow-key-placeholder',
  disclosureText:
    '商业披露：边缘节点（EdgeNova）为机场图鉴唯一重点推荐与商业推广合作方，相关推广入口已明确标注。本站不提供无来源综合评分、测速排名或虚假用户评价；其余 11 家品牌作为独立资料对象收录，第三方公开参考信息与待核实字段均分开标注。',
} as const;

export const NAV_LINKS = [
  { label: '首页', to: '/' },
  { label: '品牌大全', to: '/brands/' },
  { label: '套餐库', to: '/plans/' },
  { label: '线路百科', to: '/lines/' },
  { label: '资料对照', to: '/compare/' },
  { label: '客户端', to: '/clients/' },
  { label: 'AI 工具', to: '/ai/' },
  { label: '知识百科', to: '/knowledge/' },
] as const;
