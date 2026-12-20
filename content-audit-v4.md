# jichangindex.blog｜机场图鉴 V4.0 内容资产审计基线 (`content-audit-v4.md`)

- **审计时间**：2026-12-20
- **现有独立预渲染页面**：104 页（含 12 家品牌档案、12 家独立套餐页、8 篇线路词条、12 款客户端、36 款 AI 工具、10 篇百科文章及核心工具页）
- **现有 `sitemap.xml` URL**：103 条
- **现有 SEO 审计状态**：0 重复 Title / 0 重复 Description / 0 断链 / 297 处图片全部含 `alt`

## 一、V3.1 现有 10 篇文章盘点

| URL | 标题 | 分类 | V3.1 实测有效字数 | 是否满 4000 | 重复风险 | V4.0 处置 |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- |
| `/knowledge/how-to-verify-airport-official-site/` | 如何查询机场品牌的官方网站？ | 品牌与核验 | 4,494 | ✅ | 无 | 保留归入板块 F |
| `/knowledge/how-to-build-airport-brand-archive/` | 如何建立完整的机场品牌档案？ | 品牌与核验 | 4,227 | ✅ | 无 | 保留归入板块 F |
| `/knowledge/airport-plan-verification-fields/` | 机场套餐信息应该核验哪些字段？ | 套餐与价格 | 3,292 | ⏳ | 无 | 保留归入板块 C |
| `/knowledge/airport-traffic-reset-rules/` | 机场流量重置规则如何识别？ | 套餐与价格 | 2,347 | ⏳ | 无 | 保留归入板块 C |
| `/knowledge/iplc-vs-iepl-technical-differences/` | IPLC 与 IEPL 的技术区别 | 线路技术 | 2,301 | ⏳ | 无 | 保留归入板块 B |
| `/knowledge/airport-client-compatibility-check/` | 机场客户端兼容性应该如何核对？ | 客户端教程 | 2,078 | ⏳ | 无 | 保留归入板块 D |
| `/knowledge/bgp-relay-principles/` | BGP 中转的基本原理 | 线路技术 | 1,759 | ⏳ | 无 | 保留归入板块 B |
| `/knowledge/how-to-read-airport-node-regions/` | 机场节点地区资料应该如何查看？ | 品牌与核验 | 1,459 | ⏳ | 无 | 保留归入板块 F |
| `/knowledge/track-airport-plan-history/` | 如何追踪机场品牌的套餐历史变化？ | 品牌与核验 | 1,442 | ⏳ | 无 | 保留归入板块 F |
| `/knowledge/how-to-spot-missing-plan-info/` | 如何识别机场套餐宣传中的信息缺失？ | 套餐与价格 | 1,403 | ⏳ | 无 | 保留归入板块 C |

## 二、V4.0 缺口与扩容规划

1. **缺失主题集群**：推荐与选购（板块 A）、故障排查（板块 E）此前没有成体系的专题文章。
2. **文章总量缺口**：现有 10 篇，需新增 **38 篇**原创科普文章至 **48 篇**（6 大板块 × 每板块 8 篇，确保每篇具有独立搜索意图，不互抢关键词）。
3. **UI 空间与 Sticky 问题**：`reset.css` 中的 `overflow-x: hidden` 导致 Chromium/Safari 下 `position: sticky` 失效；V4.0 已改为 `overflow-x: clip`，并扩展桌面容器宽度至 `1380px / 1440px`、正文最大 `880px / 920px`，添加 `IntersectionObserver` 滚动高亮与移动端折叠目录。
