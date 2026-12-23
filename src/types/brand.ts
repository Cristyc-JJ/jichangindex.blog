export type VerificationStatus = 'verified' | 'partial' | 'pending';

export type LineTypeKey = 'IPLC' | 'IEPL' | 'BGP' | 'Relay' | 'Direct';

export type ClientKey =
  | 'Windows'
  | 'macOS'
  | 'Android'
  | 'iOS'
  | 'Clash'
  | 'Mihomo'
  | 'Shadowrocket'
  | 'Stash'
  | 'v2rayN'
  | 'Clash Verge Rev';

export interface BrandPlan {
  id: string;
  name: string;
  priceDisplay: string;
  billingCycle: 'monthly' | 'annual' | 'one_time' | 'other';
  /** Raw monthly billing price in CNY if billed monthly */
  monthlyPrice?: number | null;
  /** Raw annual total price in CNY if billed annually */
  annualTotalPrice?: number | null;
  /** Annualized monthly equivalent in CNY (must be labeled as annualized!) */
  annualizedMonthlyPrice?: number | null;
  isAnnualizedEstimate?: boolean;
  traffic: string;
  resetRule: string;
  multiplier: string;
  unlimitedTime: string;
  deviceLimit: string;
  couponCondition?: string;
  notes?: string;
  featured?: boolean;
  verificationStatus: VerificationStatus;
  verifiedAt: string;
}

export interface BrandSource {
  title: string;
  url: string;
  sourceType: '推广入口（仅作注册跳转）' | '官方主页' | '用户提供资料' | '公开公告' | '帮助文档';
  checkedAt: string;
  note?: string;
}

export interface BrandUpdateLog {
  date: string;
  type: '档案建立' | '套餐更新' | '资料核验' | 'Logo状态' | '政策变更';
  summary: string;
}

export interface BrandFaq {
  question: string;
  answer: string;
}

export interface LineInfo {
  types: LineTypeKey[];
  iplc: string;
  iepl: string;
  bgp: string;
  relay: string;
  direct: string;
  regions: string;
  protocols: string;
}

export interface ServicePolicy {
  support: string;
  refundPolicy: string;
  afterSales: string;
  deviceLimit: string;
  terms: string;
}

export interface BrandRecord {
  brandId: string;
  slug: string;
  indexLetter: string;
  order: number;
  nameZh: string;
  nameEn: string;
  aliases: string[];
  /** Empty string means official logo pending supplement — never fake a logo */
  logoUrl: string;
  logoStatus: 'verified' | 'pending';
  logoNote: string;
  summary: string;
  description: string;
  officialSite: string;
  registerUrl: string;
  /** Optional pool of rotating registration URLs; picks one at random on user interaction */
  registerUrls?: string[];
  isFeatured: boolean;
  isSponsored: boolean;
  sponsorshipDisclosure?: string;
  updatedAt: string;
  verificationStatus: VerificationStatus;
  /** List of field names requiring manual verification against official backend/docs */
  pendingFields: string[];
  plans: BrandPlan[];
  lineInfo: LineInfo;
  clients: Record<ClientKey, string>;
  servicePolicy: ServicePolicy;
  sources: BrandSource[];
  updates: BrandUpdateLog[];
  faqs: BrandFaq[];
  relatedLineSlugs: string[];
  relatedArticleSlugs: string[];
}

export interface LineDoc {
  slug: string;
  key: string;
  title: string;
  shortTitle: string;
  summary: string;
  definition: string;
  scenarios: string[];
  pros: string[];
  cons: string[];
  verificationChecklist: string[];
  comparisonRows?: Array<{
    dimension: string;
    primary: string;
    secondary: string;
    note: string;
  }>;
  faqs: BrandFaq[];
  updatedAt: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  callout?: {
    title: string;
    text: string;
  };
}

export interface ArticleRecord {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category:
    | '品牌核验'
    | '套餐解析'
    | '线路科普'
    | '客户端指南'
    | '档案追踪'
    | '推荐与选购'
    | '线路技术'
    | '套餐与价格'
    | '客户端教程'
    | '故障排查'
    | '品牌与核验';
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  directAnswer: string;
  keywords: string[];
  sections: ArticleSection[];
  faqs: BrandFaq[];
  relatedBrandSlugs: string[];
  relatedLineSlugs: string[];
}
