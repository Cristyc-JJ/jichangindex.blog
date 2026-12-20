export interface GlossaryItem {
  term: string;
  en?: string;
  category: '线路架构' | '套餐计费' | '协议与客户端' | '档案核验';
  definition: string;
}

export const GLOSSARY: GlossaryItem[] = [
  {
    term: 'IPLC',
    en: 'International Private Leased Circuit',
    category: '线路架构',
    definition: '国际私有租用线路，点对点跨境私有电路，理论上不经过常规公网国际出口拥塞环节，实际体验仍受入口带宽与超售比例影响。',
  },
  {
    term: 'IEPL',
    en: 'International Ethernet Private Line',
    category: '线路架构',
    definition: '国际以太网专线，基于以太网接口构建的跨境专用传输通道，扩容与多点接入灵活性较高。',
  },
  {
    term: 'BGP 中转',
    en: 'Border Gateway Protocol Relay',
    category: '线路架构',
    definition: '国内中转入口接入多运营商 BGP 路由，优化电信/联通/移动用户的第一跳接入质量；它本身不等同于跨境段一定是专线。',
  },
  {
    term: '流量倍率',
    en: 'Traffic Multiplier',
    category: '套餐计费',
    definition: '节点消耗配额时的计费系数。1x 按实际流量 1:1 扣减；2x 则每使用 1GB 扣除 2GB 配额。',
  },
  {
    term: '折算月均价',
    en: 'Annualized Monthly Price',
    category: '套餐计费',
    definition: '年付或多年付总价（有时含优惠券）除以对应月数得出的参考均价，不等于可以按该单价单月付费。',
  },
  {
    term: '不限时流量包',
    en: 'Pay-as-you-go / One-time Traffic',
    category: '套餐计费',
    definition: '无固定到期周期的一次性流量套餐，流量扣完为止，通常适合低频或备用需求。',
  },
  {
    term: 'Mihomo',
    en: 'Clash Meta Core',
    category: '协议与客户端',
    definition: '持续维护的开源规则代理内核，支持 VLESS、Hysteria 2、TUIC 等新协议，是 Clash Verge Rev 等客户端的底层核心。',
  },
  {
    term: '官方资料待核实',
    category: '档案核验',
    definition: '机场图鉴的标准状态标签：当某个字段尚未通过独立官方公开页面或结算页确认时统一使用该标记，严禁凭经验补齐。',
  },
];
