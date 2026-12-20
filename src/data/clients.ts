export interface ClientRecord {
  slug: string;
  name: string;
  shortName: string;
  monogram: string;
  logoUrl: string;
  officialUrl: string;
  downloadUrl: string;
  platforms: string[];
  protocols: string[];
  summary: string;
  description: string;
  usageSteps: string[];
  updatedAt: string;
}

const TODAY = '2026-12-20';

export const CLIENTS: ClientRecord[] = [
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    shortName: 'CVR',
    monogram: 'C',
    logoUrl: '/assets/clients/verge.png',
    officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev',
    downloadUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
    platforms: ['Windows', 'macOS', 'Linux'],
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC'],
    summary: '基于 Tauri 与 Mihomo 内核的桌面端主力客户端，界面现代、内存占用低，支持 TUN 与规则分流。',
    description:
      'Clash Verge Rev 是 Clash Verge 的社区持续维护分支，内置 Mihomo（Clash Meta）内核，支持主流订阅格式、TUN 虚拟网卡模式与规则分流配置。',
    usageSteps: [
      '前往官方 GitHub Releases 页面，根据系统与 CPU 架构（x64 / arm64）下载对应安装包。',
      '启动后在「订阅 / Profiles」页面粘贴机场用户面板提供的订阅链接并导入。',
      '在「代理 / Proxies」选择节点与规则模式（Rule），并开启系统代理。',
    ],
    updatedAt: TODAY,
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    shortName: '小火箭',
    monogram: 'S',
    logoUrl: '/assets/clients/shadowrocket.jpg',
    officialUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    downloadUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    platforms: ['iOS', 'iPadOS', 'macOS (Apple Silicon)'],
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC'],
    summary: 'iOS 平台常见的付费网络代理工具（App Store 发行），支持多协议订阅导入与本地分流规则。',
    description:
      'Shadowrocket（俗称「小火箭」）是 iOS 端使用广泛的代理客户端，需通过非中国大陆区 App Store 购买下载。',
    usageSteps: [
      '通过官方 App Store 链接确认应用名称与开发者，避免下载仿冒软件。',
      '点击右上角「+」，类型选择「Subscribe」，粘贴机场订阅链接。',
      '选择「全局路由：配置」，开启连接开关并允许添加 VPN 配置。',
    ],
    updatedAt: TODAY,
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    shortName: 'v2rayN',
    monogram: 'V',
    logoUrl: '/assets/clients/v2rayn.png',
    officialUrl: 'https://github.com/2dust/v2rayN',
    downloadUrl: 'https://github.com/2dust/v2rayN/releases',
    platforms: ['Windows', 'Linux', 'macOS'],
    protocols: ['VMess', 'VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
    summary: '开源多核心桌面端客户端，支持 Xray 与 sing-box 等后端核心，社区教程丰富。',
    description: 'v2rayN 是 2dust 维护的开源 GUI 客户端，支持灵活切换 Xray / sing-box 核心，适合偏好精细控制的用户。',
    usageSteps: [
      '前往 GitHub Releases 下载与系统匹配的最新压缩包。',
      '在「订阅分组」中添加机场订阅 URL 并更新订阅。',
      '右键节点设为活动服务器，在底部栏开启系统代理。',
    ],
    updatedAt: TODAY,
  },
  {
    slug: 'v2rayng',
    name: 'v2rayNG',
    shortName: 'v2rayNG',
    monogram: 'VG',
    logoUrl: '/assets/clients/v2rayng.png',
    officialUrl: 'https://github.com/2dust/v2rayNG',
    downloadUrl: 'https://github.com/2dust/v2rayNG/releases',
    platforms: ['Android'],
    protocols: ['VMess', 'VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2'],
    summary: 'Android 端经典的开源 Xray/sing-box 客户端，轻量稳定、协议覆盖全面。',
    description: 'v2rayNG 由 2dust 维护，是安卓端长期活跃的开源代理客户端，适合搭配通用订阅链接使用。',
    usageSteps: [
      '前往 GitHub Releases 下载 arm64-v8a 架构 APK 安装包。',
      '在左上角菜单「订阅分组设置」中添加订阅 URL 并拉取节点。',
      '选择目标节点并点击右下角连接按钮启动。',
    ],
    updatedAt: TODAY,
  },
  {
    slug: 'clash-meta-for-android',
    name: 'Clash Meta for Android',
    shortName: 'CMFA',
    monogram: 'A',
    logoUrl: '/assets/clients/meta.png',
    officialUrl: 'https://github.com/MetaCubeX/ClashMetaForAndroid',
    downloadUrl: 'https://github.com/MetaCubeX/ClashMetaForAndroid/releases',
    platforms: ['Android'],
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC'],
    summary: '基于 Mihomo（Clash Meta）内核的 Android 开源客户端，支持分应用代理与自动更新订阅。',
    description: 'Clash Meta for Android 替代已归档的旧版 Clash for Android，完整兼容新内核协议与 YAML 规则配置。',
    usageSteps: [
      '从官方 GitHub Releases 下载对应 CPU 架构 APK。',
      '进入「配置 → 新建 → 从 URL 导入」粘贴订阅地址。',
      '返回首页启动服务并选择策略组节点。',
    ],
    updatedAt: TODAY,
  },
  {
    slug: 'flclash',
    name: 'FlClash',
    shortName: 'FlClash',
    monogram: 'FL',
    logoUrl: '/assets/clients/flclash.webp',
    officialUrl: 'https://github.com/chen08209/FlClash',
    downloadUrl: 'https://github.com/chen08209/FlClash/releases',
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC'],
    summary: '基于 Flutter 与 Mihomo 内核的跨平台开源代理客户端，界面统一且支持多端。',
    description: 'FlClash 采用 Material 3 风格设计，在桌面端与移动端提供一致的操作体验与订阅管理能力。',
    usageSteps: [
      '前往 GitHub Releases 下载对应平台安装包。',
      '导入 Clash/Mihomo 格式订阅 URL。',
      '在控制面板启动代理并按需切换规则模式。',
    ],
    updatedAt: TODAY,
  },
  {
    slug: 'karing',
    name: 'Karing',
    shortName: 'Karing',
    monogram: 'Ka',
    logoUrl: '/assets/clients/karing.jpg',
    officialUrl: 'https://github.com/KaringX/karing',
    downloadUrl: 'https://github.com/KaringX/karing/releases',
    platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'],
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC'],
    summary: '兼容 Clash 与 sing-box 订阅规则的多平台客户端，主打简洁的新手向导与低门槛配置。',
    description: 'Karing 基于 sing-box 核心构建，支持常见多格式订阅自动识别，适合跨多设备统一管理。',
    usageSteps: [
      '从 GitHub Releases 或官方商店获取最新版客户端。',
      '通过新手向导粘贴订阅链接导入配置。',
      '选择节点与分流模式后开启连接。',
    ],
    updatedAt: TODAY,
  },
  {
    slug: 'hiddify',
    name: 'Hiddify',
    shortName: 'Hiddify',
    monogram: 'Hi',
    logoUrl: '/assets/clients/hiddify.jpg',
    officialUrl: 'https://github.com/hiddify/hiddify-app',
    downloadUrl: 'https://github.com/hiddify/hiddify-app/releases',
    platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC'],
    summary: '基于 sing-box 的开源全平台代理工具，支持多语言界面与多种常见订阅格式。',
    description: 'Hiddify 是一款开源、跨平台的现代化代理客户端，覆盖桌面端与移动端。',
    usageSteps: [
      '前往 GitHub Releases 下载与系统匹配的安装包。',
      '点击「新建配置文件」导入订阅链接或剪贴板节点。',
      '点击首页大按钮连接。',
    ],
    updatedAt: TODAY,
  },
  {
    slug: 'sing-box',
    name: 'sing-box (SFA / SFI)',
    shortName: 'sing-box',
    monogram: 'sb',
    logoUrl: '/assets/clients/sfa.png',
    officialUrl: 'https://github.com/SagerNet/sing-box',
    downloadUrl: 'https://github.com/SagerNet/sing-box/releases',
    platforms: ['Android', 'iOS', 'macOS', 'Windows', 'Linux'],
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria 2', 'TUIC'],
    summary: '高性能通用代理平台与官方客户端（SFA/SFI），支持最新协议生态与自定义 JSON 规则。',
    description: 'sing-box 是近年来被广泛采用的跨平台代理核心，官方同步维护 Android（SFA）与 Apple（SFI）客户端。',
    usageSteps: [
      '前往官方 GitHub Releases 或应用商店获取对应平台版本。',
      '导入机场提供的 sing-box JSON 订阅链接或配置。',
      '启动服务并在日志页面排查连接状态。',
    ],
    updatedAt: TODAY,
  },
  {
    slug: 'clashmi',
    name: 'ClashMi',
    shortName: 'ClashMi',
    monogram: 'CM',
    logoUrl: '/assets/clients/clashmi.jpg',
    officialUrl: 'https://github.com/KaringX/clashmi',
    downloadUrl: 'https://github.com/KaringX/clashmi/releases',
    platforms: ['iOS', 'Android', 'macOS', 'Windows', 'Linux'],
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC'],
    summary: '基于 Mihomo 内核的轻量化全平台客户端，由 KaringX 团队维护。',
    description: 'ClashMi 面向希望在多平台使用统一 Mihomo 内核与简洁界面的用户。',
    usageSteps: [
      '从 GitHub Releases 下载官方版本。',
      '在配置页导入 Clash / Mihomo 订阅 URL。',
      '选择规则模式并开启代理。',
    ],
    updatedAt: TODAY,
  },
  {
    slug: 'mihomo',
    name: 'Mihomo (Clash Meta)',
    shortName: 'Mihomo',
    monogram: 'M',
    logoUrl: '',
    officialUrl: 'https://github.com/MetaCubeX/mihomo',
    downloadUrl: 'https://github.com/MetaCubeX/mihomo/releases',
    platforms: ['Windows', 'macOS', 'Linux', 'OpenWrt'],
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC', 'WireGuard'],
    summary: '持续维护的开源代理内核（原 Clash Meta），广泛被 Clash Verge Rev、FlClash 等客户端内置。',
    description: '普通用户建议直接使用内置 Mihomo 内核的 GUI 客户端；软路由与开发者可直接从 Releases 获取二进制文件。',
    usageSteps: [
      '普通用户推荐选用 Clash Verge Rev 或 FlClash。',
      '进阶用户可在官方 Releases 获取对应架构核心二进制。',
      '升级前备份现有 YAML 配置以防语法差异。',
    ],
    updatedAt: TODAY,
  },
  {
    slug: 'stash',
    name: 'Stash',
    shortName: 'Stash',
    monogram: 'St',
    logoUrl: '',
    officialUrl: 'https://stash.wiki/',
    downloadUrl: 'https://apps.apple.com/app/stash/id1596063349',
    platforms: ['iOS', 'iPadOS', 'macOS', 'tvOS'],
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria 2', 'TUIC'],
    summary: '面向 Apple 全平台的 Clash 生态规则网络工具，支持覆写规则、脚本与多端同步。',
    description: 'Stash 直接兼容 Clash/Mihomo 配置文件格式，在策略组可视化与规则调试方面体验完善。',
    usageSteps: [
      '从官方 App Store 链接确认开发者并下载。',
      '在设置中从 URL 导入 Clash 格式订阅。',
      '开启规则模式后启动连接。',
    ],
    updatedAt: TODAY,
  },
];

export function getClientBySlug(slug: string): ClientRecord | undefined {
  return CLIENTS.find((c) => c.slug === slug);
}
