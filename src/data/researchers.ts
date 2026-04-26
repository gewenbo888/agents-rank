export interface Researcher {
  id: number;
  name_en: string;
  name_zh: string;
  affiliation_en: string;
  affiliation_zh: string;
  field_en: string;
  field_zh: string;
  h_index: number;
  citations: number;
  papers: number;
  notable_work_en: string;
  notable_work_zh: string;
  country: string;
  native_province_en: string;
  native_province_zh: string;
  homepage?: string;
}

export interface ProvinceStats {
  province_en: string;
  province_zh: string;
  count: number;
  researchers: Researcher[];
  avg_h_index: number;
  total_citations: number;
}

export function getProvinceStats(data: Researcher[]): ProvinceStats[] {
  const map = new Map<string, Researcher[]>();
  for (const r of data) {
    const key = r.native_province_en;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(r);
  }
  const stats: ProvinceStats[] = [];
  for (const [province_en, rs] of map) {
    stats.push({
      province_en,
      province_zh: rs[0].native_province_zh,
      count: rs.length,
      researchers: rs.sort((a, b) => b.h_index - a.h_index),
      avg_h_index: Math.round(rs.reduce((s, r) => s + r.h_index, 0) / rs.length),
      total_citations: rs.reduce((s, r) => s + r.citations, 0),
    });
  }
  return stats.sort((a, b) => b.count - a.count || b.avg_h_index - a.avg_h_index);
}

export type SortKey = "h_index" | "citations" | "papers";

type _R = {
  n: string; z: string;
  a: string; az: string;
  f: string; fz: string;
  h: number; c: number; p: number;
  w: string; wz: string;
  g: string;
  pn: string; pz: string;
  hp?: string;
};

const _data: _R[] = [
  // === CLI Agents ===
  { n:"Claude Code", z:"Claude Code", a:"Anthropic", az:"Anthropic", f:"CLI Agent · Agentic Loop", fz:"命令行代理 · 智能循环", h:93, c:94, p:91, w:"Best-in-class agentic loop, MCP tools, complex codebase navigation, 200K context. The benchmark CLI agent for serious engineering tasks.", wz:"顶级智能代码代理，支持MCP工具、复杂代码库导航与200K上下文。CLI代理的行业标杆。", g:"🇺🇸", pn:"CLI Agent", pz:"命令行代理", hp:"https://claude.ai/claude-code" },
  { n:"Aider", z:"Aider", a:"Paul Gauthier (OSS)", az:"Paul Gauthier（开源）", f:"CLI Agent · Git-Integrated", fz:"命令行代理 · Git集成", h:82, c:85, p:78, w:"Git-native CLI agent, supports every major model, architect+editor mode. Pioneer of the agentic coding genre. Best open-source CLI option.", wz:"Git原生CLI代理，支持主流模型，架构师+编辑器双模式。开源CLI代理的先驱。", g:"🌐", pn:"CLI Agent", pz:"命令行代理", hp:"https://aider.chat" },
  { n:"Codex CLI", z:"Codex CLI", a:"OpenAI", az:"OpenAI", f:"CLI Agent · Sandboxed", fz:"命令行代理 · 沙盒隔离", h:75, c:78, p:72, w:"OpenAI's terminal agent with sandboxed execution. Clean UX, approval flows for shell commands. Strong for Python-heavy tasks.", wz:"OpenAI出品的终端代理，具备沙盒执行和命令审批流程，适合Python重型任务。", g:"🇺🇸", pn:"CLI Agent", pz:"命令行代理", hp:"https://openai.com/index/openai-codex" },
  { n:"OpenCode", z:"OpenCode", a:"SST / Dax Raad (OSS)", az:"SST / Dax Raad（开源）", f:"CLI Agent · TUI", fz:"命令行代理 · 终端界面", h:73, c:76, p:70, w:"Modern TUI with Anthropic/OpenAI backends, clean streaming UI. Fast iteration. Closest open-source rival to Claude Code in interface quality.", wz:"现代化终端界面，支持Anthropic/OpenAI后端，界面流畅，开源Claude Code最近竞争者。", g:"🌐", pn:"CLI Agent", pz:"命令行代理", hp:"https://opencode.ai" },
  { n:"Goose", z:"Goose", a:"Block (OSS)", az:"Block（开源）", f:"CLI Agent · Extensible", fz:"命令行代理 · 可扩展", h:69, c:72, p:70, w:"Extensible agent from Block (Square). MCP-ready, tool plugins, good for financial/API-heavy workflows. OSS, privacy-friendly.", wz:"Block出品的可扩展代理，支持MCP和工具插件，适合金融与API密集型工作流。", g:"🌐", pn:"CLI Agent", pz:"命令行代理", hp:"https://block.github.io/goose" },
  { n:"Amp", z:"Amp", a:"Sourcegraph", az:"Sourcegraph", f:"CLI Agent · Code Search", fz:"命令行代理 · 代码搜索", h:67, c:70, p:65, w:"CLI agent from Sourcegraph with deep code-search integration. Understands large monorepos better than most. Pairs with Cody for enterprise.", wz:"Sourcegraph出品，深度集成代码搜索，适合大型Monorepo，可与Cody企业版配合。", g:"🇺🇸", pn:"CLI Agent", pz:"命令行代理", hp:"https://sourcegraph.com/amp" },

  // === IDE Extensions / In-Editor Agents ===
  { n:"Cursor", z:"Cursor", a:"Anysphere", az:"Anysphere", f:"IDE Agent · Multi-file Composer", fz:"IDE代理 · 多文件编辑器", h:89, c:91, p:85, w:"Best IDE agent. Composer rewrites across multiple files, background agents run in parallel, Claude Sonnet under the hood. Tab autocomplete best-in-class.", wz:"最佳IDE代理。多文件Composer重写、并行后台代理、Tab补全顶尖。Claude Sonnet驱动。", g:"🇺🇸", pn:"IDE Extension", pz:"IDE扩展", hp:"https://cursor.com" },
  { n:"Windsurf", z:"Windsurf", a:"Codeium", az:"Codeium", f:"IDE Agent · Cascade Flow", fz:"IDE代理 · Cascade流", h:84, c:86, p:81, w:"Cascade agentic flow, tight editor integration, good at sustained multi-step refactors. Fastest-growing Cursor alternative in 2025.", wz:"Cascade智能流，编辑器深度集成，擅长持续多步重构。2025年增长最快的Cursor竞争者。", g:"🇺🇸", pn:"IDE Extension", pz:"IDE扩展", hp:"https://codeium.com/windsurf" },
  { n:"GitHub Copilot", z:"GitHub Copilot", a:"Microsoft / GitHub", az:"微软 / GitHub", f:"IDE Agent · Workspace", fz:"IDE代理 · 工作区", h:80, c:83, p:73, w:"Ubiquitous, solid autocomplete + chat, Copilot Workspace for multi-file tasks. Deep GitHub PR/issue integration. Enterprise-trusted.", wz:"无处不在，自动补全与聊天扎实，Workspace支持多文件任务，深度GitHub集成，企业信赖。", g:"🇺🇸", pn:"IDE Extension", pz:"IDE扩展", hp:"https://github.com/features/copilot" },
  { n:"Cline", z:"Cline", a:"Cline (OSS)", az:"Cline（开源）", f:"IDE Agent · Autonomous VS Code", fz:"IDE代理 · VS Code自主代理", h:76, c:78, p:82, w:"Autonomous VS Code agent. Can use browser, terminal, file system. Model-agnostic, high autonomy ceiling. Strong SWE-bench results.", wz:"自主VS Code代理，可操作浏览器、终端和文件系统，模型无关，自主能力上限极高。", g:"🌐", pn:"IDE Extension", pz:"IDE扩展", hp:"https://github.com/cline/cline" },
  { n:"Roo Code", z:"Roo Code", a:"Roo Code (OSS)", az:"Roo Code（开源）", f:"IDE Agent · Cline Fork", fz:"IDE代理 · Cline分支", h:73, c:76, p:79, w:"Feature-rich Cline fork with Boomerang task orchestration, multiple concurrent modes. Fastest-moving open-source VS Code agent.", wz:"功能丰富的Cline分支，支持Boomerang任务编排和多并发模式，开源VS Code代理进化最快。", g:"🌐", pn:"IDE Extension", pz:"IDE扩展", hp:"https://roo.dev" },
  { n:"Zed AI", z:"Zed AI", a:"Zed Industries", az:"Zed Industries", f:"IDE Agent · Native Speed", fz:"IDE代理 · 原生速度", h:72, c:74, p:62, w:"Rust-native editor with inline AI threads. Fastest editor latency. Assistant panel for multi-turn context. Growing ecosystem.", wz:"Rust原生编辑器，内联AI线程，延迟最低。助手面板支持多轮对话，生态持续增长。", g:"🇺🇸", pn:"IDE Extension", pz:"IDE扩展", hp:"https://zed.dev" },
  { n:"Continue", z:"Continue", a:"Continue.dev (OSS)", az:"Continue.dev（开源）", f:"IDE Agent · Model-Agnostic", fz:"IDE代理 · 模型无关", h:70, c:73, p:67, w:"VS Code/JetBrains extension, bring-your-own model. Strong for enterprises wanting model flexibility without vendor lock-in.", wz:"VS Code/JetBrains扩展，自带模型，适合希望灵活选择模型且避免供应商锁定的企业。", g:"🌐", pn:"IDE Extension", pz:"IDE扩展", hp:"https://continue.dev" },
  { n:"Cody", z:"Cody", a:"Sourcegraph", az:"Sourcegraph", f:"IDE Agent · Codebase Context", fz:"IDE代理 · 代码库上下文", h:66, c:69, p:58, w:"Strong codebase-wide context via Sourcegraph graph, enterprise audit trails. Better at answering \"why is this code here\" than writing new code.", wz:"借助Sourcegraph图谱实现全代码库上下文，企业审计追踪。更擅长解释代码而非生成代码。", g:"🇺🇸", pn:"IDE Extension", pz:"IDE扩展", hp:"https://sourcegraph.com/cody" },
  { n:"Qodo", z:"Qodo", a:"Qodo (ex-CodiumAI)", az:"Qodo（原CodiumAI）", f:"IDE Agent · Test Generation", fz:"IDE代理 · 测试生成", h:63, c:67, p:55, w:"Specialized in test generation and code review. Understands intent behind code to write meaningful tests. Not a general agent.", wz:"专注于测试生成和代码审查，通过理解代码意图编写有意义的测试用例，非通用代理。", g:"🇮🇱", pn:"IDE Extension", pz:"IDE扩展", hp:"https://qodo.ai" },
  { n:"Supermaven", z:"Supermaven", a:"Anysphere", az:"Anysphere", f:"IDE Agent · Autocomplete", fz:"IDE代理 · 自动补全", h:64, c:68, p:45, w:"Ultra-fast autocomplete with 1M token context window — sees your entire repo. Absorbed into Cursor team; now powers Cursor's tab model.", wz:"超快自动补全，100万Token上下文窗口，可感知整个代码库。已并入Cursor团队，驱动其Tab模型。", g:"🇺🇸", pn:"IDE Extension", pz:"IDE扩展", hp:"https://supermaven.com" },
  { n:"Tabnine", z:"Tabnine", a:"Tabnine", az:"Tabnine", f:"IDE Agent · Privacy-First", fz:"IDE代理 · 隐私优先", h:60, c:63, p:48, w:"Oldest AI coding assistant. Privacy-first, on-premise model option, enterprise compliance. Losing market share but still trusted in regulated industries.", wz:"最早的AI编程助手，隐私优先，支持本地部署，企业合规。市场份额下滑，但在监管行业仍受信赖。", g:"🇮🇱", pn:"IDE Extension", pz:"IDE扩展", hp:"https://tabnine.com" },

  // === Autonomous Agents ===
  { n:"Devin", z:"Devin", a:"Cognition", az:"Cognition", f:"Autonomous Agent · Full-Cycle", fz:"自主代理 · 全周期", h:82, c:80, p:95, w:"First \"software engineer\" agent. End-to-end task completion: reads docs, writes code, runs tests, opens PRs. Highest autonomy ceiling in class.", wz:"首个\"软件工程师\"代理，端到端任务完成：读文档、写代码、跑测试、提PR。自主能力天花板最高。", g:"🇺🇸", pn:"Autonomous Agent", pz:"自主代理", hp:"https://cognition.ai/devin" },
  { n:"OpenHands", z:"OpenHands", a:"All Hands AI (OSS)", az:"All Hands AI（开源）", f:"Autonomous Agent · SWE-Bench", fz:"自主代理 · SWE基准", h:74, c:76, p:83, w:"Open-source Devin alternative. Top SWE-bench scores, runs in Docker, supports any model. Best open-source autonomous agent available.", wz:"开源Devin替代品，SWE基准得分领先，支持Docker运行和任意模型，是最佳开源自主代理。", g:"🌐", pn:"Autonomous Agent", pz:"自主代理", hp:"https://www.all-hands.dev" },
  { n:"Kiro", z:"Kiro", a:"Amazon Web Services", az:"亚马逊云科技", f:"Autonomous Agent · Spec-Driven", fz:"自主代理 · 规格驱动", h:74, c:76, p:78, w:"Spec-driven agentic IDE from AWS. Generates requirements, design docs, and code from a single prompt. Deep AWS/CDK integration.", wz:"AWS出品的规格驱动代理IDE，从单个提示生成需求文档、设计文档和代码，深度集成AWS/CDK。", g:"🇺🇸", pn:"Autonomous Agent", pz:"自主代理", hp:"https://kiro.dev" },
  { n:"Jules", z:"Jules", a:"Google DeepMind", az:"Google DeepMind", f:"Autonomous Agent · Async GitHub", fz:"自主代理 · 异步GitHub", h:71, c:73, p:77, w:"Async GitHub agent — assign it an issue, it works in the background and opens a PR. Gemini 2.5 Pro powered. Clean for solo developer workflows.", wz:"异步GitHub代理，分配Issue后在后台执行并提交PR，由Gemini 2.5 Pro驱动，适合个人开发者。", g:"🇺🇸", pn:"Autonomous Agent", pz:"自主代理", hp:"https://jules.google" },
  { n:"SWE-agent", z:"SWE-agent", a:"Princeton NLP (OSS)", az:"普林斯顿NLP（开源）", f:"Autonomous Agent · Research", fz:"自主代理 · 学术研究", h:70, c:74, p:80, w:"Academic agent that defined the SWE-bench benchmark. Agent-Computer Interface (ACI) design. More research tool than product.", wz:"定义了SWE基准的学术代理，设计了Agent-Computer Interface（ACI）。偏研究工具而非产品。", g:"🌐", pn:"Autonomous Agent", pz:"自主代理", hp:"https://swe-agent.com" },
  { n:"Factory", z:"Factory", a:"Factory.ai", az:"Factory.ai", f:"Autonomous Agent · PR Automation", fz:"自主代理 · PR自动化", h:66, c:69, p:74, w:"Droids that handle pull request review, dependency upgrades, bug fixes. Pipeline-oriented rather than conversational. Enterprise SLA focus.", wz:"处理PR审查、依赖升级和Bug修复的专用Droids，面向流水线而非对话，企业SLA导向。", g:"🇺🇸", pn:"Autonomous Agent", pz:"自主代理", hp:"https://factory.ai" },
  { n:"Sweep", z:"Sweep", a:"Sweep AI (OSS)", az:"Sweep AI（开源）", f:"Autonomous Agent · GitHub Issues", fz:"自主代理 · GitHub Issues", h:62, c:65, p:73, w:"GitHub bot that converts issues to pull requests automatically. Works via GitHub Actions. Narrowly scoped but reliable for that use case.", wz:"将GitHub Issue自动转化为PR的机器人，通过GitHub Actions运行。范围窄但在该用例下可靠。", g:"🌐", pn:"Autonomous Agent", pz:"自主代理", hp:"https://sweep.dev" },
  { n:"Smol Developer", z:"Smol Developer", a:"smol.ai (OSS)", az:"smol.ai（开源）", f:"Autonomous Agent · Scaffolding", fz:"自主代理 · 脚手架", h:58, c:60, p:70, w:"Scaffold entire apps from a single product spec. Pioneered \"human-in-the-loop\" autonomous coding. More template than true agent now.", wz:"从单个产品规格生成整个应用脚手架，开创了「人在环路」自主编码范式，如今更像模板工具。", g:"🌐", pn:"Autonomous Agent", pz:"自主代理", hp:"https://github.com/smol-ai/developer" },

  // === Web / Chat Coders ===
  { n:"ChatGPT (o3)", z:"ChatGPT (o3)", a:"OpenAI", az:"OpenAI", f:"Web / Chat · Reasoning", fz:"网页/对话 · 推理", h:78, c:82, p:63, w:"o3 reasoning model excels at hard algorithmic problems and code debugging. Canvas mode for iterative editing. No project-level context.", wz:"o3推理模型擅长复杂算法问题和代码调试，Canvas模式支持迭代编辑，但缺乏项目级上下文。", g:"🇺🇸", pn:"Web / Chat", pz:"网页/对话", hp:"https://chatgpt.com" },
  { n:"Gemini 2.5 Pro", z:"Gemini 2.5 Pro", a:"Google DeepMind", az:"Google DeepMind", f:"Web / Chat · Long Context", fz:"网页/对话 · 长上下文", h:76, c:81, p:60, w:"Top coding benchmark scores (HumanEval, LiveCodeBench). 1M token context. Best for large file analysis. Weaker on multi-step agentic tasks.", wz:"顶尖编程基准分数，100万Token上下文，适合大文件分析，但多步代理任务较弱。", g:"🇺🇸", pn:"Web / Chat", pz:"网页/对话", hp:"https://gemini.google.com" },
  { n:"Warp AI", z:"Warp AI", a:"Warp", az:"Warp", f:"Web / Chat · Terminal-Native", fz:"网页/对话 · 终端原生", h:63, c:66, p:60, w:"AI-native terminal. Command prediction, multi-line editing, agent mode for shell task sequences. Slick UX for DevOps and infra work.", wz:"AI原生终端，命令预测、多行编辑和Shell任务序列代理模式，DevOps和基础设施工作体验极佳。", g:"🇺🇸", pn:"Web / Chat", pz:"网页/对话", hp:"https://warp.dev" },
  { n:"Pear AI", z:"Pear AI", a:"PearAI", az:"PearAI", f:"Web / Chat · VS Code Fork", fz:"网页/对话 · VS Code分支", h:62, c:65, p:58, w:"Lightweight VS Code fork with integrated chat and AI search. Simpler than Cursor, lower price. Good entry point for teams new to AI coding.", wz:"轻量VS Code分支，集成聊天和AI搜索，比Cursor简单、价格更低，适合AI编程入门团队。", g:"🇺🇸", pn:"Web / Chat", pz:"网页/对话", hp:"https://trypear.ai" },

  // === Full-Stack Builders ===
  { n:"v0", z:"v0", a:"Vercel", az:"Vercel", f:"Full-Stack Builder · React / UI", fz:"全栈构建器 · React / UI", h:76, c:79, p:70, w:"React/Next.js UI generation from text or images. Production-grade shadcn/ui output. Best for landing pages, dashboards, component libraries.", wz:"从文字或图片生成React/Next.js UI，输出生产级shadcn/ui代码，最适合落地页、仪表板和组件库。", g:"🇺🇸", pn:"Full-Stack Builder", pz:"全栈构建器", hp:"https://v0.dev" },
  { n:"Bolt", z:"Bolt", a:"StackBlitz", az:"StackBlitz", f:"Full-Stack Builder · Browser IDE", fz:"全栈构建器 · 浏览器IDE", h:71, c:73, p:71, w:"Full-stack web app generation in-browser with live preview. Node.js runtime via WebContainers. Fast from idea to deployed URL.", wz:"浏览器内全栈应用生成，实时预览，通过WebContainers运行Node.js，从创意到部署URL速度最快。", g:"🇺🇸", pn:"Full-Stack Builder", pz:"全栈构建器", hp:"https://bolt.new" },
  { n:"Lovable", z:"Lovable", a:"Lovable", az:"Lovable", f:"Full-Stack Builder · Design-Aware", fz:"全栈构建器 · 设计感知", h:71, c:73, p:72, w:"Full-stack builder with Supabase backend integration and design-aware UI generation. Strongest for non-technical founders shipping MVPs.", wz:"集成Supabase后端、具备设计感知能力的全栈构建器，最适合非技术创始人快速交付MVP。", g:"🇸🇪", pn:"Full-Stack Builder", pz:"全栈构建器", hp:"https://lovable.dev" },
  { n:"Replit Agent", z:"Replit Agent", a:"Replit", az:"Replit", f:"Full-Stack Builder · Deploy-Included", fz:"全栈构建器 · 含部署", h:68, c:70, p:72, w:"Generate, edit, and deploy full-stack apps in one flow. Replit's runtime handles infra. Best for quick prototypes needing instant hosting.", wz:"在单一流程中生成、编辑和部署全栈应用，Replit运行时处理基础设施，适合需要即时托管的快速原型。", g:"🇺🇸", pn:"Full-Stack Builder", pz:"全栈构建器", hp:"https://replit.com/ai" },
  { n:"Firebase Studio", z:"Firebase Studio", a:"Google", az:"Google", f:"Full-Stack Builder · Firebase Backend", fz:"全栈构建器 · Firebase后端", h:66, c:68, p:68, w:"Gemini-powered full-stack builder with native Firebase/Firestore/Auth backend. Strong for mobile-first or real-time apps. Google ecosystem lock-in.", wz:"Gemini驱动的全栈构建器，原生集成Firebase/Firestore/Auth，适合移动优先或实时应用，依赖谷歌生态。", g:"🇺🇸", pn:"Full-Stack Builder", pz:"全栈构建器", hp:"https://firebase.studio" },
  { n:"Gru", z:"Gru", a:"Gru.ai", az:"Gru.ai", f:"Full-Stack Builder · Multi-Agent", fz:"全栈构建器 · 多智能体", h:64, c:67, p:70, w:"Multi-agent orchestration for full software projects. Assigns sub-agents to modules in parallel. High autonomy, unpredictable quality.", wz:"面向完整软件项目的多智能体编排，并行分配子代理到各模块，自主性高但质量波动较大。", g:"🇺🇸", pn:"Full-Stack Builder", pz:"全栈构建器", hp:"https://gru.ai" },
];

let _id = 1;
export const researchers: Researcher[] = _data.map(r => ({
  id: _id++,
  name_en: r.n, name_zh: r.z,
  affiliation_en: r.a, affiliation_zh: r.az,
  field_en: r.f, field_zh: r.fz,
  h_index: r.h, citations: r.c, papers: r.p,
  notable_work_en: r.w, notable_work_zh: r.wz,
  country: r.g,
  native_province_en: r.pn, native_province_zh: r.pz,
  homepage: r.hp,
}));

export function sortResearchers(data: Researcher[], key: SortKey): Researcher[] {
  return [...data].sort((a, b) => b[key] - a[key]);
}
