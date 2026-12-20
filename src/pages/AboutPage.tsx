import React from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SITE_CONFIG } from '../data/site';

export const AboutPage: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
    <Breadcrumbs items={[{ label: '首页', to: '/' }, { label: '关于与商业披露' }]} />

    <section className="card-surface p-6 sm:p-8 space-y-4">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">关于机场索引（{SITE_CONFIG.nameEn}）</h1>
      <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
        {SITE_CONFIG.description}
      </p>
      <p className="text-sm text-slate-600 leading-relaxed">
        本站不是普通机场排行榜，也不生成任何没有真实来源支撑的综合评分、测速截图、节点总数或虚假用户评价。所有收录品牌均采用独立档案、统一数据模型和透明的核验状态标识组织。
      </p>
    </section>

    <section className="card-surface p-6 sm:p-8 space-y-3">
      <h2 className="text-xl font-bold text-slate-900">资料核验状态定义</h2>
      <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
        <li><strong>已核实：</strong>已通过独立官方公开主页、官方帮助文档或正式公告完成交叉确认的字段。</li>
        <li><strong>部分已核实：</strong>已录入明确提供的部分核心套餐资料，但其他细项（如线路、倍率、客户端清单、退款政策）仍需进一步核验。</li>
        <li><strong>官方资料待核实：</strong>仅获取了注册跳转入口（线路检测页），尚未在公开静态页面确认具体参数；本站严禁凭经验补齐此类字段。</li>
      </ul>
    </section>

    <section className="card-surface p-6 sm:p-8 space-y-3 border-amber-200 bg-amber-50/40">
      <h2 className="text-xl font-bold text-amber-950">商业推广披露</h2>
      <p className="text-sm text-amber-900 leading-relaxed">
        {SITE_CONFIG.disclosureText}
      </p>
      <div className="pt-2 flex flex-wrap gap-3 text-sm">
        <Link to="/brands/edgenova/" className="font-semibold text-indigo-700 hover:underline">
          查看边缘节点档案 →
        </Link>
        <Link to="/brands/" className="font-semibold text-slate-700 hover:underline">
          浏览全部 12 家品牌 →
        </Link>
      </div>
    </section>
  </div>
);
