import type { ArticleRecord } from '../../types/brand';

const TODAY = '2026-12-20';

export const article09: ArticleRecord = {
  slug: 'airport-client-compatibility-check',
  title: '机场客户端兼容性应该如何核对？Windows/macOS/Android/iOS 对照表',
  metaTitle: '机场客户端兼容性核对指南：全平台主流软件官方对照｜机场图鉴',
  description: '全面梳理 Clash Verge Rev、Mihomo、Shadowrocket、Stash、v2rayN、v2rayNG、FlClash、Karing、Hiddify、sing-box 等客户端的平台、协议与导入核对方法。',
  category: '客户端指南',
  publishedAt: TODAY,
  updatedAt: TODAY,
  readingTime: '12 分钟',
  directAnswer:
    '核对机场客户端兼容性时，必须同时确认「操作系统与 CPU 架构（x64 / arm64）」和「订阅协议与内核版本（如 Clash/Mihomo YAML、VLESS、Hysteria 2、TUIC、sing-box JSON）」两项是否匹配，并坚持只从官方 GitHub Releases 或 Apple App Store 获取安装包。',
  keywords: ['机场客户端兼容', 'Clash Verge Rev', 'Shadowrocket', 'Mihomo', 'v2rayN', 'v2rayNG', 'FlClash'],
  sections: [
    {
      id: 'sec-matrix',
      heading: '一、四大主流平台与维护中客户端全景对照表',
      paragraphs: [
        '由于早期部分经典客户端（例如旧版 Clash for Windows / Clash for Android）已经归档停止维护，近年来许多机场陆续升级到 VLESS、Hysteria 2、TUIC 等新协议后，继续使用旧版客户端常常出现“订阅导入成功但节点全部超时”的问题。下表汇总了机场图鉴「客户端中心（/clients/）」收录的当前主流选择：',
      ],
      table: {
        headers: ['操作系统', '推荐核对的客户端', '核心内核 / 生态', '获取来源', '适用特点'],
        rows: [
          ['Windows', 'Clash Verge Rev / v2rayN / FlClash', 'Mihomo / Xray / sing-box', 'GitHub Releases', '桌面端主力，支持规则分流与 TUN'],
          ['macOS', 'Clash Verge Rev / Stash / FlClash', 'Mihomo / Clash 生态', 'GitHub / App Store', '区分 Intel 与 Apple Silicon 架构'],
          ['Android', 'Clash Meta for Android / v2rayNG / FlClash', 'Mihomo / Xray', 'GitHub Releases', '支持分应用代理与自动更新订阅'],
          ['iOS / iPadOS', 'Shadowrocket / Stash / Karing / sing-box (SFI)', '独立 / Clash / sing-box', '非国区 App Store', '需核对官方开发者防山寨'],
        ],
      },
    },
    {
      id: 'sec-protocols',
      heading: '二、订阅格式与协议兼容性常见报错排查',
      paragraphs: ['当你的机场账号正常、但某个设备怎么都导入失败时，90% 的原因落在以下四类兼容问题：'],
      bullets: [
        '旧版内核不支持新协议：例如光年梯（Lightyear）与可信云（Kosing）的公开资料均提及支持 VLESS / Trojan / Hysteria 2。如果你的客户端仍停留在旧版 Clash 内核，将无法解析这些节点，需更换为内置 Mihomo 或 sing-box 的客户端。',
        '订阅链接格式选错：在用户面板点击复制时，注意区分「Clash 订阅」「Shadowrocket 通用订阅」与「sing-box JSON 订阅」。把 JSON 订阅粘进 Clash 客户端会导致 YAML 解析失败。',
        '系统时间偏差过大：部分协议对终端时钟同步非常敏感。若电脑或手机时间误差超过 90 秒，即使订阅完全正确也可能无法握手，请开启系统「自动设置日期和时间」。',
        '下载了来源不明的修改版客户端：务必通过机场图鉴「客户端中心（/clients/）」核对官方 GitHub 仓库或 App Store 链接，避免使用第三方网盘分享的未知安装包。',
      ],
    },
    {
      id: 'sec-steps',
      heading: '三、通用客户端导入与规则模式配置四步法',
      paragraphs: ['虽然不同软件的界面排布略有差异，但标准使用流程高度一致：'],
      bullets: [
        '步骤 1（下载官方版）：根据系统与芯片架构下载最新稳定版，安装时不要关闭系统安全校验。',
        '步骤 2（导入订阅 URL）：复制机场面板对应格式的订阅链接，在客户端「配置 / 订阅 / Profiles」中选择从 URL 导入并更新。',
        '步骤 3（确认规则模式）：日常务必选择「规则模式（Rule）」，让国内直连网站（微信、网银、国内视频等）不走跨境代理，既节省流量又降低国内站点访问延迟。',
        '步骤 4（按需开启系统代理 / TUN）：浏览器与常规应用一般开启「系统代理」即可；只有终端 CLI（如 Claude Code、OpenAI Codex CLI、Gemini CLI、Git）或部分桌面软件不遵循系统代理时，才需开启 TUN 虚拟网卡或配置终端代理环境变量。',
      ],
    },
    {
      id: 'sec-common-errors',
      heading: '四、常见连接故障速查表',
      paragraphs: ['遇到无法上网或部分站点打不开时，先对照下表快速定位：'],
      table: {
        headers: ['故障现象', '最常见原因', '快速排查步骤'],
        rows: [
          ['订阅更新失败 / 报 SSL 或超时', '面板订阅域名波动或本地网络拦截', '尝试切换手机热点更新一次，或联系工单获取最新订阅地址'],
          ['能连节点但打不开国内网站', '误开了「全局模式」或 DNS 分流异常', '切回「规则模式」，重启客户端代理开关'],
          ['浏览器正常但终端 AI CLI 超时', '终端默认不走系统 HTTP 代理', '在客户端开启 TUN 模式，或在终端设置 HTTP_PROXY / HTTPS_PROXY'],
          ['导入后节点全部显示 timeout', '客户端内核过旧或系统时间不准', '核对系统自动校准时间，升级至最新 Mihomo/sing-box 客户端'],
        ],
      },
    },
    {
      id: 'sec-sources',
      heading: '五、延伸入口与资料来源',
      paragraphs: [
        '前往「客户端中心（/clients/）」可直达 12 款主流客户端（含 10 款真实本地 Logo）的官方 GitHub Releases / App Store 下载入口与独立使用说明。最后复核日期：2026-12-20。',
      ],
    },
  ],
  faqs: [
    {
      question: 'Windows 桌面端新手现在最推荐核对哪款客户端？',
      answer: '通常优先考虑社区维护活跃、内置 Mihomo 内核的 Clash Verge Rev，或支持多核心切换的 v2rayN 与跨平台的 FlClash。',
    },
    {
      question: '为什么不建议继续使用旧版 Clash for Windows？',
      answer: '原项目已归档停止维护，既缺乏安全更新，也不支持 VLESS、Hysteria 2、TUIC 等新协议参数，容易导致新订阅节点无法正常解析。',
    },
  ],
  relatedBrandSlugs: ['edgenova', 'guangnianti', 'speedworld', 'kosing'],
  relatedLineSlugs: ['verify-line-claims'],
};
