export type AiCategory = '通用对话与搜索' | 'AI 编程与 Agent' | '图像 / 视频 / 音频创作';

export interface AiToolRecord {
  slug: string;
  name: string;
  company: string;
  monogram: string;
  logoUrl: string;
  officialUrl: string;
  platforms: string[];
  category: AiCategory;
  needsProxy: '海外直连 / 需核验地区' | '国内可直连' | '视地区政策而定';
  summary: string;
  description: string;
  accessNotes: string;
  updatedAt: string;
}

const TODAY = '2026-12-20';

function makeAi(p: {
  slug: string;
  name: string;
  company: string;
  logo: string;
  officialUrl: string;
  platforms: string[];
  category: AiCategory;
  needsProxy?: AiToolRecord['needsProxy'];
  summary: string;
  accessNotes?: string;
}): AiToolRecord {
  return {
    slug: p.slug,
    name: p.name,
    company: p.company,
    monogram: p.name.slice(0, 2).toUpperCase(),
    logoUrl: `/assets/ai/${p.logo}`,
    officialUrl: p.officialUrl,
    platforms: p.platforms,
    category: p.category,
    needsProxy: p.needsProxy ?? '海外直连 / 需核验地区',
    summary: p.summary,
    description: `${p.name}（${p.company}）属于「${p.category}」类别。${p.summary}具体订阅价格、可用地区与功能上限请以官方页面实时说明为准。`,
    accessNotes:
      p.accessNotes ??
      (p.needsProxy === '国内可直连'
        ? '该工具官方服务支持中国大陆直接访问，使用第三方镜像时请留意账号与数据安全。'
        : '该服务对访问地区与 IP 纯净度有不同程度要求，请以官方支持地区清单为准；本站不对任何第三方中转或非官方镜像作推荐。'),
    updatedAt: TODAY,
  };
}

export const AI_CATEGORIES: AiCategory[] = ['通用对话与搜索', 'AI 编程与 Agent', '图像 / 视频 / 音频创作'];

export const AI_TOOLS: AiToolRecord[] = [
  // 1. 通用对话与搜索 (11)
  makeAi({ slug: 'chatgpt', name: 'ChatGPT', company: 'OpenAI', logo: 'chatgpt.svg', officialUrl: 'https://chatgpt.com/', platforms: ['Web', 'iOS', 'Android', 'macOS', 'Windows'], category: '通用对话与搜索', summary: 'OpenAI 推出的对话式 AI 助手，覆盖写作、编程、分析、联网搜索与语音交互。' }),
  makeAi({ slug: 'claude', name: 'Claude', company: 'Anthropic', logo: 'claude.svg', officialUrl: 'https://claude.ai/', platforms: ['Web', 'iOS', 'Android', 'Desktop'], category: '通用对话与搜索', summary: 'Anthropic 开发的 AI 助手，以长上下文理解、文档分析与代码工程能力见长。' }),
  makeAi({ slug: 'gemini', name: 'Gemini', company: 'Google', logo: 'gemini.svg', officialUrl: 'https://gemini.google.com/', platforms: ['Web', 'iOS', 'Android'], category: '通用对话与搜索', summary: 'Google 推出的多模态 AI 助手，深度整合搜索与 Workspace 办公生态。' }),
  makeAi({ slug: 'deepseek', name: 'DeepSeek', company: 'DeepSeek', logo: 'deepseek.svg', officialUrl: 'https://chat.deepseek.com/', platforms: ['Web', 'iOS', 'Android', 'API'], category: '通用对话与搜索', needsProxy: '国内可直连', summary: '面向中文与深度推理任务的大语言模型对话平台，支持网页端、App 与开放 API。' }),
  makeAi({ slug: 'grok', name: 'Grok', company: 'xAI', logo: 'grok.svg', officialUrl: 'https://grok.com/', platforms: ['Web', 'iOS', 'Android'], category: '通用对话与搜索', summary: 'xAI 推出的实时对话与推理助手，与 X 平台实时信息流结合紧密。' }),
  makeAi({ slug: 'qwen', name: 'Qwen (通义千问)', company: 'Alibaba', logo: 'qwen.svg', officialUrl: 'https://chat.qwen.ai/', platforms: ['Web', 'iOS', 'Android', 'API'], category: '通用对话与搜索', needsProxy: '国内可直连', summary: '阿里开源与云端并行的大语言模型系列，涵盖多模态对话与代码模型。' }),
  makeAi({ slug: 'kimi', name: 'Kimi', company: 'Moonshot AI', logo: 'kimi.svg', officialUrl: 'https://kimi.moonshot.cn/', platforms: ['Web', 'iOS', 'Android'], category: '通用对话与搜索', needsProxy: '国内可直连', summary: '月之暗面推出的中文 AI 助手，侧重长文档总结、联网搜索与深度研究。' }),
  makeAi({ slug: 'perplexity', name: 'Perplexity', company: 'Perplexity AI', logo: 'perplexity.svg', officialUrl: 'https://www.perplexity.ai/', platforms: ['Web', 'iOS', 'Android', 'macOS'], category: '通用对话与搜索', summary: '以实时引用与出处检索为核心的 AI 搜索引擎，适合资料查证与研究问答。' }),
  makeAi({ slug: 'poe', name: 'Poe', company: 'Quora', logo: 'poe.svg', officialUrl: 'https://poe.com/', platforms: ['Web', 'iOS', 'Android', 'Desktop'], category: '通用对话与搜索', summary: 'Quora 推出的多模型聚合对话平台，可在单一界面切换多家主流大模型。' }),
  makeAi({ slug: 'manus', name: 'Manus', company: 'Manus', logo: 'manus.svg', officialUrl: 'https://manus.im/', platforms: ['Web'], category: '通用对话与搜索', needsProxy: '视地区政策而定', summary: '面向多步任务执行的通用 AI Agent 平台，支持自动拆解并完成研究与整理任务。' }),
  makeAi({ slug: 'genspark', name: 'Genspark', company: 'Genspark', logo: 'genspark.svg', officialUrl: 'https://www.genspark.ai/', platforms: ['Web'], category: '通用对话与搜索', summary: '结合多智能体检索与结构化摘要页面的 AI 搜索与工作台工具。' }),

  // 2. AI 编程与 Agent (11)
  makeAi({ slug: 'claude-code', name: 'Claude Code', company: 'Anthropic', logo: 'claude-code.svg', officialUrl: 'https://docs.anthropic.com/en/docs/claude-code/overview', platforms: ['CLI', 'macOS', 'Linux', 'Windows'], category: 'AI 编程与 Agent', summary: 'Anthropic 官方终端编程 Agent，可直接理解代码库、执行命令与提交修改。' }),
  makeAi({ slug: 'openai-codex', name: 'OpenAI Codex CLI', company: 'OpenAI', logo: 'openai-codex.svg', officialUrl: 'https://github.com/openai/codex', platforms: ['CLI', 'macOS', 'Linux', 'Windows'], category: 'AI 编程与 Agent', summary: 'OpenAI 开源的本地命令行编程 Agent，支持沙盒执行与代码变更审查。' }),
  makeAi({ slug: 'gemini-cli', name: 'Gemini CLI', company: 'Google', logo: 'gemini-cli.svg', officialUrl: 'https://github.com/google-gemini/gemini-cli', platforms: ['CLI', 'macOS', 'Linux', 'Windows'], category: 'AI 编程与 Agent', summary: 'Google 开源的终端 AI Agent，直接在命令行中调用 Gemini 处理工程任务。' }),
  makeAi({ slug: 'cursor', name: 'Cursor', company: 'Anysphere', logo: 'cursor.svg', officialUrl: 'https://www.cursor.com/', platforms: ['macOS', 'Windows', 'Linux'], category: 'AI 编程与 Agent', summary: '基于 VS Code 生态深度集成 AI 补全与多文件编辑的桌面代码编辑器。' }),
  makeAi({ slug: 'windsurf', name: 'Windsurf', company: 'Codeium', logo: 'windsurf.svg', officialUrl: 'https://windsurf.com/', platforms: ['macOS', 'Windows', 'Linux'], category: 'AI 编程与 Agent', summary: '支持 Cascade 多步协同编辑的 AI 原生 IDE，覆盖主流编程语言。' }),
  makeAi({ slug: 'github-copilot', name: 'GitHub Copilot', company: 'GitHub', logo: 'github-copilot.svg', officialUrl: 'https://github.com/features/copilot', platforms: ['VS Code', 'JetBrains', 'Web'], category: 'AI 编程与 Agent', summary: 'GitHub 推出的 AI 编程助手，深度整合仓库、PR 与 IDE 补全流程。' }),
  makeAi({ slug: 'antigravity', name: 'Antigravity', company: 'Google', logo: 'antigravity.svg', officialUrl: 'https://antigravity.google/', platforms: ['macOS', 'Windows', 'Linux'], category: 'AI 编程与 Agent', summary: 'Google 面向 Agentic 开发流程的 AI IDE 与多智能体协作工具。' }),
  makeAi({ slug: 'cline', name: 'Cline', company: 'Cline', logo: 'cline.svg', officialUrl: 'https://github.com/cline/cline', platforms: ['VS Code'], category: 'AI 编程与 Agent', summary: '开源 VS Code 编程 Agent 插件，支持自定义多种模型 API 与终端操作。' }),
  makeAi({ slug: 'roo-code', name: 'Roo Code', company: 'Roo Code', logo: 'roo-code.svg', officialUrl: 'https://github.com/RooCodeInc/Roo-Code', platforms: ['VS Code'], category: 'AI 编程与 Agent', summary: '面向多角色工作流的开源 VS Code AI 编码插件。' }),
  makeAi({ slug: 'opencode', name: 'OpenCode', company: 'SST', logo: 'opencode.svg', officialUrl: 'https://opencode.ai/', platforms: ['CLI', 'macOS', 'Linux', 'Windows'], category: 'AI 编程与 Agent', summary: '开源终端 AI 编程助手，支持连接多家大模型提供方与本地工具链。' }),
  makeAi({ slug: 'aider', name: 'Aider', company: 'Aider', logo: 'aider.svg', officialUrl: 'https://aider.chat/', platforms: ['CLI', 'macOS', 'Linux', 'Windows'], category: 'AI 编程与 Agent', summary: '面向 Git 仓库的开源命令行结对编程工具，支持自动提交变更。' }),

  // 3. 图像 / 视频 / 音频创作 (14)
  makeAi({ slug: 'midjourney', name: 'Midjourney', company: 'Midjourney', logo: 'midjourney.svg', officialUrl: 'https://www.midjourney.com/', platforms: ['Web', 'Discord'], category: '图像 / 视频 / 音频创作', summary: '知名的 AI 图像生成平台，广泛用于概念设计、插画与视觉探索。' }),
  makeAi({ slug: 'dalle', name: 'DALL·E', company: 'OpenAI', logo: 'dalle.svg', officialUrl: 'https://openai.com/index/dall-e-3/', platforms: ['Web', 'API'], category: '图像 / 视频 / 音频创作', summary: 'OpenAI 图像生成模型系列，支持自然语言提示词生图与编辑。' }),
  makeAi({ slug: 'sora', name: 'Sora', company: 'OpenAI', logo: 'sora.svg', officialUrl: 'https://sora.com/', platforms: ['Web'], category: '图像 / 视频 / 音频创作', summary: 'OpenAI 推出的 AI 视频生成产品，支持文生视频与分镜创作。' }),
  makeAi({ slug: 'ideogram', name: 'Ideogram', company: 'Ideogram', logo: 'ideogram.svg', officialUrl: 'https://ideogram.ai/', platforms: ['Web'], category: '图像 / 视频 / 音频创作', summary: '擅长准确渲染海报与排版文字的 AI 图像生成工具。' }),
  makeAi({ slug: 'krea', name: 'Krea AI', company: 'Krea', logo: 'krea.svg', officialUrl: 'https://www.krea.ai/', platforms: ['Web'], category: '图像 / 视频 / 音频创作', summary: '面向实时画布生成、图像增强与风格转换的 AI 创意平台。' }),
  makeAi({ slug: 'runway', name: 'Runway', company: 'Runway', logo: 'runway.svg', officialUrl: 'https://runwayml.com/', platforms: ['Web'], category: '图像 / 视频 / 音频创作', summary: '专注 AI 视频生成与后期编辑的创意工具集。' }),
  makeAi({ slug: 'kling', name: '可灵 (Kling AI)', company: 'Kuaishou', logo: 'kling.svg', officialUrl: 'https://klingai.com/', platforms: ['Web', 'iOS', 'Android'], category: '图像 / 视频 / 音频创作', needsProxy: '视地区政策而定', summary: '快手推出的 AI 视频与图像创作平台，支持图生视频与运镜控制。' }),
  makeAi({ slug: 'pika', name: 'Pika', company: 'Pika Labs', logo: 'pika.svg', officialUrl: 'https://pika.art/', platforms: ['Web'], category: '图像 / 视频 / 音频创作', summary: '轻量易上手的 AI 视频生成与局部动态编辑工具。' }),
  makeAi({ slug: 'novelai', name: 'NovelAI', company: 'Anlatan', logo: 'novelai.svg', officialUrl: 'https://novelai.net/', platforms: ['Web'], category: '图像 / 视频 / 音频创作', summary: '面向故事写作与二次元插画生成的订阅制 AI 创作平台。' }),
  makeAi({ slug: 'suno', name: 'Suno', company: 'Suno', logo: 'suno.svg', officialUrl: 'https://suno.com/', platforms: ['Web', 'iOS', 'Android'], category: '图像 / 视频 / 音频创作', summary: '支持根据歌词与风格提示直接生成人声歌曲的 AI 音乐工具。' }),
  makeAi({ slug: 'elevenlabs', name: 'ElevenLabs', company: 'ElevenLabs', logo: 'elevenlabs.svg', officialUrl: 'https://elevenlabs.io/', platforms: ['Web', 'API'], category: '图像 / 视频 / 音频创作', summary: '主打多语言自然语音合成、配音与音效生成的 AI 音频平台。' }),
  makeAi({ slug: 'notion-ai', name: 'Notion AI', company: 'Notion', logo: 'notion-ai.svg', officialUrl: 'https://www.notion.so/product/ai', platforms: ['Web', 'macOS', 'Windows', 'iOS', 'Android'], category: '图像 / 视频 / 音频创作', summary: '内置于 Notion 笔记与知识库的写作、总结与问答助手。' }),
  makeAi({ slug: 'photoroom', name: 'Photoroom', company: 'Photoroom', logo: 'photoroom.svg', officialUrl: 'https://www.photoroom.com/', platforms: ['Web', 'iOS', 'Android'], category: '图像 / 视频 / 音频创作', summary: '面向电商与产品图的 AI 抠图、换背景与批处理工具。' }),
  makeAi({ slug: 'magnific-ai', name: 'Magnific AI', company: 'Magnific', logo: 'magnific-ai.svg', officialUrl: 'https://magnific.ai/', platforms: ['Web'], category: '图像 / 视频 / 音频创作', summary: '主打高清放大与细节增强的 AI 图像处理平台。' }),
];

export function getAiToolBySlug(slug: string): AiToolRecord | undefined {
  return AI_TOOLS.find((t) => t.slug === slug);
}
