import type { ArticleRecord } from '../types/brand';
import { article01 } from './articles/01-official-site';
import { article02 } from './articles/02-brand-archive';
import { article03 } from './articles/03-plan-fields';
import { article04 } from './articles/04-traffic-reset';
import { article05 } from './articles/05-iplc-vs-iepl';
import { article06 } from './articles/06-bgp-relay';
import { article07 } from './articles/07-node-regions';
import { article08 } from './articles/08-missing-plan-info';
import { article09 } from './articles/09-client-compat';
import { article10 } from './articles/10-plan-history';
import { clusterAArticles } from './articles/cluster-a-buying';
import { clusterBArticles } from './articles/cluster-b-lines';
import { clusterCArticles } from './articles/cluster-c-plans';
import { clusterDArticles } from './articles/cluster-d-clients';
import { clusterEArticles } from './articles/cluster-e-troubleshoot';
import { clusterFArticles } from './articles/cluster-f-verify';

export const ARTICLE_CLUSTERS = [
  '推荐与选购',
  '线路技术',
  '套餐与价格',
  '客户端教程',
  '故障排查',
  '品牌与核验',
] as const;

export const ARTICLES: ArticleRecord[] = [
  // Existing 10 core deep articles (preserved URLs!)
  article01,
  article02,
  article03,
  article04,
  article05,
  article06,
  article07,
  article08,
  article09,
  article10,
  // 38 new articles completing 6 clusters x 8 articles = 48 total!
  ...clusterAArticles,
  ...clusterBArticles,
  ...clusterCArticles,
  ...clusterDArticles,
  ...clusterEArticles,
  ...clusterFArticles,
];

export function getArticleCluster(article: ArticleRecord): (typeof ARTICLE_CLUSTERS)[number] {
  switch (article.category) {
    case '推荐与选购':
      return '推荐与选购';
    case '线路科普':
    case '线路技术':
      return '线路技术';
    case '套餐解析':
    case '套餐与价格':
      return '套餐与价格';
    case '客户端指南':
    case '客户端教程':
      return '客户端教程';
    case '故障排查':
      return '故障排查';
    case '品牌核验':
    case '档案追踪':
    case '品牌与核验':
    default:
      return '品牌与核验';
  }
}

export function getArticleBySlug(slug: string): ArticleRecord | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
