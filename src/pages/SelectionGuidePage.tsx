import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { BRANDS } from '../data/brands';

export const SelectionGuidePage: React.FC = () => (
  <div className="container section section--tight">
    <Breadcrumbs items={[{ label: '首页', to: '/' }, { label: '机场选择指南' }]} />

    <div style={{ marginBottom: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <span className="eyebrow">SELECTION FRAMEWORK</span>
      <h1 className="page-title">机场选择指南：五步理性核验法</h1>
      <p className="section-lead">
        机场图鉴不提供主观“第一名排行榜”。本指南帮助你按使用频率、预算口径、线路架构、客户端兼容与风险控制五个维度，自主做出有依据的选择。
      </p>
    </div>

    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 920 }}>
      {[
        {
          step: 'STEP 01',
          title: '明确自己的月流量与使用频率',
          desc: '轻度浏览与文本检索通常 40–60GB/月足够；高频 4K 视频与多设备办公建议关注 120GB/月以上档位；极低频备用用户可考虑不限时一次性流量包（如 200GB / 450GB 不限时包）。',
          link: '/plans/',
          linkText: '前往套餐数据库筛选流量与周期',
        },
        {
          step: 'STEP 02',
          title: '先分清“实际月付”与“年付折算月均价”',
          desc: '看到“低至 ¥5.9/月”时，务必核实是年付叠加优惠券后的折算值还是可单月购买的实际价格。新用户优先通过低门槛月付（如 ¥15 体验月付）验证自身宽带表现。',
          link: '/knowledge/airport-plan-verification-fields/',
          linkText: '阅读套餐字段核验指南',
        },
        {
          step: 'STEP 03',
          title: '读懂线路架构的两段式表述',
          desc: '把任何线路说明拆成「国内第一跳接入（BGP / 单线）」与「跨境传输通道（IPLC / IEPL / 公网）」，避免将单段 BGP 误读为纯跨境物理专线。',
          link: '/lines/iplc-vs-iepl/',
          linkText: '查看专线与中转对照表',
        },
        {
          step: 'STEP 04',
          title: '核对常用设备与客户端协议兼容',
          desc: '使用 VLESS / Hysteria 2 / TUIC 等新协议时，需确认桌面或手机端安装的是维护中的客户端（如 Clash Verge Rev、FlClash、v2rayN、Shadowrocket、Stash、Mihomo 系）。',
          link: '/clients/',
          linkText: '前往客户端中心核对官方版本',
        },
        {
          step: 'STEP 05',
          title: '横向对照并留存核验记录',
          desc: '在决定长期年付之前，用品牌资料对照工具横向比较 2–3 家候选品牌的核验状态、设备限制与退款政策，切忌轻信“永不失联”“100% 保证”等营销口号。',
          link: '/compare/',
          linkText: `横向对照全部 ${BRANDS.length} 家品牌资料`,
        },
      ].map((item) => (
        <div key={item.step} className="card card--pad-lg" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span className="eyebrow">{item.step}</span>
          <h2 style={{ fontSize: 19, fontWeight: 700, color: 'var(--text-primary)' }}>{item.title}</h2>
          <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.75 }}>{item.desc}</p>
          <Link to={item.link} className="prose-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, marginTop: 4 }}>
            {item.linkText} <ArrowRight size={14} />
          </Link>
        </div>
      ))}
    </div>
  </div>
);
