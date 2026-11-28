import type { Locale } from "@/i18n/config";
import { visualTokens } from "@/lib/visual-tokens";

export type AgentId = "arch" | "hw" | "plc" | "ux" | "owner";

export type ProjectFilterKey = "all" | "agent" | "embodied" | "industrial" | "visual";

export interface AtlantisProjectMediaItem {
  kind: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  caption: string;
  provenanceLabel: string;
  isConcept?: boolean;
}

export interface AtlantisProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  categories: Exclude<ProjectFilterKey, "all">[];
  agent: AgentId;
  timeline: string;
  role: string;
  badge: string;
  badgeColor: string;
  summary: string;
  tech: string[];
  pipeline: string[];
  metrics: string[];
  star: {
    s: string;
    t: string;
    a: string;
    r: string;
  };
  media: AtlantisProjectMediaItem[];
  links: { label: string; href: string }[];
}

export interface AgentConfigItem {
  id: AgentId;
  name: string;
  color: string;
  textColor: string;
  drawVerb: string;
  idleMsgs: string[];
}

export interface AtlantisPortfolioCopy {
  intro: {
    ariaLabel: string;
    stageBadge1: string;
    stageBadge2: string;
    stageBadge3: string;
    stageBadge4: string;
    leftTelemetry: string[];
    rightTelemetry: string[];
    pauseLabel: string;
    resumeLabel: string;
    skipLabel: string;
    kicker: string;
    headline: string;
    subline: string;
    stages: { label: string; target: number }[];
    enterBtn: string;
    hint: string;
    webglFallbackToast: string;
  };
  header: {
    brandPrefix: string;
    brandSuffix: string;
    standbyText: string;
    drawingSuffix: string;
    syncedText: string;
    navAria: string;
    navItems: { href: string; label: string }[];
    subpageLinks: { href: string; label: string }[];
    morePagesLabel: string;
    avatarTooltip: string;
    themeAria: string;
    themeDarkLabel: string;
    themeLightLabel: string;
    themeDarkToast: string;
    themeLightToast: string;
  };
  hero: {
    badgeLabel: string;
    schoolTag: string;
    dragHintBadge: string;
    dragHintText: string;
    frameLabel: string;
    domainTag: string;
    namePrimary: string;
    nameSecondary: string;
    roleLine: string;
    tagline: string;
    bio: string;
    ctaProjects: string;
    ctaCozmio: string;
    ctaGithub: string;
    copyLabel: string;
    copiedEmailToast: string;
    copiedPhoneToast: string;
    copyFailedToast: string;
    emblemLabel: string;
    emblemDragLabel: string;
    emblemCoreLabel: string;
    specs: { term: string; value: string; highlight?: boolean }[];
    metrics: {
      agent: AgentId;
      label: string;
      code: string;
      value: string;
      desc: string;
      accentClass: string;
    }[];
  };
  projectsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    drawLabel: string;
    filterAria: string;
    tabs: { key: ProjectFilterKey; label: string }[];
    openSpecText: string;
    mediaCountSuffix: string;
    modalCloseAria: string;
    modalFlowLabel: string;
    modalMediaLabel: string;
    modalOpenCaseBtn: string;
    starLabels: { s: string; t: string; a: string; r: string };
  };
  stackSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    drawLabel: string;
    layers: {
      agent: AgentId;
      title: string;
      colorToken: string;
      tags: string[];
      footer: string;
    }[];
  };
  milestonesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    drawLabel: string;
    xbotpark: {
      drawLabel: string;
      tag: string;
      date: string;
      title: string;
      role: string;
      body: string;
      quoteTitle: string;
      quoteText: string;
      chips: string[];
    };
    fieldwork: {
      drawLabel: string;
      tag: string;
      title: string;
      items: { title: string; desc: string }[];
    };
    honors: {
      drawLabel: string;
      tag: string;
      items: { title: string; detail: string; accent: "gold" | "cyan" | "emerald" | "violet" }[];
    };
    reposToggleLabel: string;
    reposHeading: string;
    reposCountSuffix: string;
  };
  contactSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    drawLabel: string;
    websiteLabel: string;
    githubLabel: string;
    emailLabel: string;
    phoneLabel: string;
    clickCopy: string;
    footerLeft: string;
    footerRight: string;
  };
  dock: {
    replayBtn: string;
    redrawBtn: string;
    speedSuffix: string;
    speedToastPrefix: string;
    revealAllBtn: string;
    revealAllToast: string;
    themeToLight: string;
    themeToDark: string;
    defaultTicker: string;
    wakeTicker: string;
    redrawTicker: string;
    revealTicker: string;
    drawPrefix: string;
    inspectPrefix: string;
    visitorPrefix: string;
    niceFramePrefix: string;
  };
  agents: AgentConfigItem[];
  projects: AtlantisProject[];
}

const sharedMedia = {
  cozmio: [
    { kind: "image" as const, src: "/images/projects/cozmio/cozmio-01.webp", alt: "Cozmio Desktop Workspace 01", caption: "Cozmio Agent Workspace", provenanceLabel: "UI Capture" },
    { kind: "image" as const, src: "/images/projects/cozmio/cozmio-02.webp", alt: "Cozmio Memory Stream 02", caption: "Screen Memory & Context", provenanceLabel: "UI Capture" },
    { kind: "image" as const, src: "/images/projects/cozmio/cozmio-03.webp", alt: "Cozmio Recall Flow 03", caption: "Recall Agent View", provenanceLabel: "UI Capture" },
    { kind: "image" as const, src: "/images/projects/cozmio/cozmio-04.webp", alt: "Cozmio Task Panel 04", caption: "Task & Run Records", provenanceLabel: "UI Capture" },
    { kind: "image" as const, src: "/images/projects/cozmio/cozmio-05.webp", alt: "Cozmio Team View 05", caption: "Multi-Agent Roles", provenanceLabel: "UI Capture" },
    { kind: "image" as const, src: "/images/projects/cozmio/cozmio-06.webp", alt: "Cozmio Expert Market 06", caption: "Agent Marketplace", provenanceLabel: "UI Capture" },
  ],
  touchSight: [
    { kind: "image" as const, src: "/images/projects/touchsight/touchsight-01.webp", alt: "TouchSight tactile display bench prototype", caption: "Physical tactile display bench prototype", provenanceLabel: "Hardware Photo" },
    { kind: "image" as const, src: "/images/projects/touchsight/touchsight-02.webp", alt: "TouchSight concept visualization", caption: "TouchSight product concept board", provenanceLabel: "Concept / Not Hardware", isConcept: true },
  ],
  physicalLink: [
    { kind: "image" as const, src: "/images/physical-link-concept-atmosphere-01.webp", alt: "PhysicalLink hardware concept visual", caption: "Agent—Host—Device architectural concept", provenanceLabel: "Concept / Atmosphere", isConcept: true },
  ],
  hardwareWorkspace: [
    { kind: "image" as const, src: "/images/projects/ai-native-hardware-workspace/ai-native-workspace-01.webp", alt: "AI-Native Hardware Workspace canvas and inspector", caption: "React Flow + tscircuit auditable canvas", provenanceLabel: "App Capture" },
  ],
  bciHand: [
    { kind: "image" as const, src: "/images/projects/bci-dexterous-hand/bci-dexterous-hand-01.webp", alt: "BCI dexterous hand bench setup", caption: "EEG headset, RFCOMM telemetry & LinkerHand O6", provenanceLabel: "Bench Photo" },
  ],
  warehouseItec: [
    { kind: "image" as const, src: "/images/projects/field-notes/field-notes-01.webp", alt: "ITEC 2026 event environment", caption: "ITEC 2026 OPC Finals venue", provenanceLabel: "Field Photo" },
  ],
  capsuleInspection: [
    { kind: "image" as const, src: "/images/projects/capsule-surface-inspection/capsule-surface-inspection-02.webp", alt: "Capsule inspection bench and UI", caption: "Embedded bench & live CV interface", provenanceLabel: "Bench Photo" },
    { kind: "image" as const, src: "/images/projects/capsule-surface-inspection/capsule-surface-inspection-01.webp", alt: "Capsule inspection public presentation", caption: "Public hackathon showcase table", provenanceLabel: "Event Photo" },
    { kind: "image" as const, src: "/images/projects/capsule-surface-inspection/capsule-surface-inspection-03.webp", alt: "Capsule inspection operator screen", caption: "Operator review dashboard", provenanceLabel: "UI Capture" },
    { kind: "image" as const, src: "/images/projects/capsule-surface-inspection/capsule-surface-inspection-04.webp", alt: "Capsule inspection presentation board", caption: "System overview board", provenanceLabel: "Board Photo" },
  ],
  harmonyOs: [
    { kind: "image" as const, src: "/images/projects/turbo-editor/turbo-editor-01.webp", alt: "Turbo Editor HarmonyOS screen 01", caption: "Turbo Editor project view", provenanceLabel: "Device Capture" },
    { kind: "image" as const, src: "/images/projects/turbo-editor/turbo-editor-02.webp", alt: "HarmonyOS screen 02", caption: "Code editor & syntax view", provenanceLabel: "Device Capture" },
    { kind: "image" as const, src: "/images/projects/turbo-editor/turbo-editor-03.webp", alt: "HarmonyOS screen 03", caption: "Developer utilities panel", provenanceLabel: "Device Capture" },
    { kind: "image" as const, src: "/images/projects/turbo-editor/turbo-editor-05.webp", alt: "HarmonyOS screen 05", caption: "ArkTS native UI layout", provenanceLabel: "Device Capture" },
  ],
  youyuan: [
    { kind: "image" as const, src: "/images/projects/youyuan-jingmeng/youyuan-jingmeng-01.webp", alt: "Youyuan Jingmeng playable scene", caption: "Browser-playable garden scene", provenanceLabel: "Build Capture" },
    { kind: "image" as const, src: "/images/projects/youyuan-jingmeng/youyuan-jingmeng-02.webp", alt: "Youyuan Jingmeng Blender scene", caption: "Blender spatial blocking & lighting", provenanceLabel: "Blender View" },
    { kind: "image" as const, src: "/images/projects/youyuan-jingmeng/youyuan-jingmeng-03.webp", alt: "Youyuan Jingmeng view 03", caption: "Sightline & courtyard transition", provenanceLabel: "Build Capture" },
  ],
  emotionalHabitat: [
    { kind: "image" as const, src: "/images/projects/emotional-habitat/emotional-habitat-01.webp", alt: "Emotional Habitat mobile app", caption: "Mobile companion chat interface", provenanceLabel: "App Capture" },
    { kind: "image" as const, src: "/images/projects/emotional-habitat/emotional-habitat-02.webp", alt: "Douyin AI Innovation Plan booth", caption: "Douyin AI Innovation Plan showcase", provenanceLabel: "Event Photo" },
  ],
  tripoFilm: [
    { kind: "video" as const, src: "/video/tripo-cgi-film-01.mp4", poster: "/posters/tripo-cgi-film-poster-01.webp", alt: "Tripo 30s CGI robot film", caption: "30-second rendered CGI sequence", provenanceLabel: "CGI Film / 00:30", isConcept: true },
    { kind: "image" as const, src: "/images/projects/tripo-cgi-film/tripo-cgi-film-01.webp", alt: "Tripo Blender character rig", caption: "Blender rig & animation controllers", provenanceLabel: "Blender Rig", isConcept: true },
  ],
};

const zh: AtlantisPortfolioCopy = {
  intro: {
    ariaLabel: "3D 地球→深海→亚特兰蒂斯递进开场",
    stageBadge1: "STAGE 01",
    stageBadge2: "STAGE 02",
    stageBadge3: "STAGE 03",
    stageBadge4: "STAGE 04",
    leftTelemetry: [
      "SECTOR // NORTH ATLANTIC 27°N 40°W",
      "BREACH // SURFACE WAVE THERMOCLINE",
      "SANCTUARY // ATLANTIS OUTER RINGS",
      "PORTAL // ORICHALCUM CORE LOCK",
    ],
    rightTelemetry: [
      "VIEWPOINT // ORBITAL APPROACH",
      "DESCENT // ABYSSAL TRENCH",
      "VIEWPOINT // ACROPOLIS ORBIT",
      "HANDOFF // ATLANTIS.OS",
    ],
    pauseLabel: "⏸ 驻足欣赏",
    resumeLabel: "▶ 继续巡航",
    skipLabel: "跳过转场 · SKIP",
    kicker: "EARTH ORBIT → ABYSSAL OCEAN → ATLANTIS.OS",
    headline: "WU JINHONG · 吴金鸿",
    subline: "从星海潜入深蓝，把 AI 与硬科技构想变成可运行的产品",
    stages: [
      { label: "01 轨道地球", target: 0.02 },
      { label: "02 潜入深海", target: 0.48 },
      { label: "03 亚特兰蒂斯", target: 0.65 },
      { label: "04 抵达主页", target: 0.88 },
    ],
    enterBtn: "加速潜入 · ENTER ATLANTIS",
    hint: "拖拽可旋转观察视角 · 滚轮/上滑推进或回溯 · 点击上方阶段随时跳转",
    webglFallbackToast: "当前环境不支持 WebGL 3D 渲染",
  },
  header: {
    brandPrefix: "WU_JINHONG",
    brandSuffix: "ATLANTIS.OS",
    standbyText: "5 Agents Standby",
    drawingSuffix: "Agents Drawing...",
    syncedText: "Canvas Synced ✓",
    navAria: "主导航",
    navItems: [
      { href: "#projects", label: "01.项目矩阵" },
      { href: "#stack", label: "02.能力图谱" },
      { href: "#milestones", label: "03.创业与荣誉" },
      { href: "#contact", label: "04.联系" },
    ],
    subpageLinks: [
      { href: "/experiments", label: "完整项目归档" },
      { href: "/origin", label: "工程演进 Origin" },
      { href: "/capabilities", label: "能力证明" },
      { href: "/lab", label: "实验室笔记" },
    ],
    morePagesLabel: "档案子页",
    avatarTooltip: "5 位 AI Agent 实时协作绘制画布",
    themeAria: "切换深海蓝图或档案白纸主题",
    themeDarkLabel: "深海蓝图",
    themeLightLabel: "档案白纸",
    themeDarkToast: "已切换至「深海蓝图」模式",
    themeLightToast: "已切换至「档案白纸」模式",
  },
  hero: {
    badgeLabel: "身份铭牌与交互提示",
    schoolTag: "珠海城市职业技术学院 · 电气自动化技术（2027届 · GPA 3.7 / 4.0）",
    dragHintBadge: "INTERACTIVE",
    dragHintText: "在空白画布按住左键拖拽可自由拉框，Wu.Jinhong 将前来巡检",
    frameLabel: "FRAME // 00_ATLANTIS_BUILDER_ID",
    domainTag: "AI AGENT · ROBOTICS · SMART HARDWARE",
    namePrimary: "吴金鸿",
    nameSecondary: "WU JINHONG · MORGAN",
    roleLine: "AI Agent ｜ 机器人研发 ｜ 智能硬件开发 ｜ AI-native Product Builder",
    tagline: "用 AI 连接真实世界，把想法变成可运行的产品。",
    bio: "从西门子 PLC 工业自动化现场、STM32 / ESP32-S3 嵌入式开发与 CAD 机械结构打样出发，向上打通大模型 Agent 记忆架构、OR-Tools 运筹调度与具身机器人 SDK，擅长围绕真实用户痛点独立完成“需求洞察 → 系统架构 → 软硬集成 → 实机交付”完整闭环。",
    ctaProjects: "浏览 13 大硬核项目",
    ctaCozmio: "cozmio.net",
    ctaGithub: "GitHub",
    copyLabel: "复制",
    copiedEmailToast: "已复制邮箱：2991389808@qq.com",
    copiedPhoneToast: "已复制手机号：17342856420",
    copyFailedToast: "复制受限，请手动复制",
    emblemLabel: "EMBLEM // ASTROLABE_3D",
    emblemDragLabel: "可拖拽旋转",
    emblemCoreLabel: "GYRO_CORE // 3-AXIS",
    specs: [
      { term: "TARGET", value: "深圳科创学院 / 硬科技创业" },
      { term: "VENTURE CAMP", value: "XbotPark 2026 夏季营（重庆）" },
      { term: "DELIVERY", value: "15+ 黑客松 · 40+ 开源仓库 · 实机交付", highlight: true },
    ],
    metrics: [
      { agent: "hw", label: "战绩指标: JUNCTION 冠军", code: "01 // EMBODIED AI", value: "具身冠军", desc: "JUNCTION CHINA 2026 (Galbot G1)", accentClass: "text-amber-600 dark:text-amber-400" },
      { agent: "owner", label: "战绩指标: 央视赢在 AI+", code: "02 // CCTV AI+", value: "第 26 场入围", desc: "央视《赢在 AI+》Cozmio AI Box", accentClass: "text-rose-600 dark:text-rose-400" },
      { agent: "plc", label: "战绩指标: PLC 95%", code: "03 // SIEMENS PLC", value: "95% 通过率", desc: "PLC AI Agent 编译校验 (19/20)", accentClass: "text-emerald-600 dark:text-emerald-400" },
      { agent: "arch", label: "战绩指标: 2000+ 触点", code: "04 // TACTILE CAD", value: "2000+ 触点", desc: "视障无障碍机械触觉阵列设计", accentClass: "text-cyan-600 dark:text-cyan-400" },
      { agent: "ux", label: "战绩指标: 60+ 原创文章", code: "05 // KNOWLEDGE", value: "60+ 原创", desc: "AI 与硬科技深度原创技术文章", accentClass: "text-violet-600 dark:text-violet-400" },
    ],
  },
  projectsSection: {
    eyebrow: "SECTION 01 // COMPLETE HARD-TECH & PHYSICAL-AI MATRIX",
    title: "精选硬科技与全栈项目矩阵",
    subtitle: "已整合仓库内全部真实实拍、应用截图与 CGI 影像。点击任意卡片展开工程规格书（Spec Sheet），查看图文画廊、STAR 拆解与系统链路。",
    drawLabel: "章节标题: 精选硬科技与全栈项目矩阵",
    filterAria: "项目分类筛选",
    tabs: [
      { key: "all", label: "全部 (13)" },
      { key: "agent", label: "AI Agent" },
      { key: "embodied", label: "具身与硬件" },
      { key: "industrial", label: "工业与全栈" },
      { key: "visual", label: "视觉与数字影像" },
    ],
    openSpecText: "展开 Spec Sheet 工程规格书",
    mediaCountSuffix: "项实录素材",
    modalCloseAria: "关闭项目详情",
    modalFlowLabel: "SYSTEM ARCHITECTURE FLOW",
    modalMediaLabel: "PROJECT MEDIA & EVIDENCE GALLERY // 实机图文与视频",
    modalOpenCaseBtn: "查看完整深度案例页",
    starLabels: {
      s: "S · SITUATION / 背景痛点",
      t: "T · TASK / 职责任务",
      a: "A · ACTION / 核心工程实现",
      r: "R · RESULT / 验证结果与边界",
    },
  },
  stackSection: {
    eyebrow: "SECTION 02 // 4-LAYER PHYSICAL-AI STACK",
    title: "软硬一体能力图谱",
    subtitle: "横跨大模型应用层、后端与运筹优化、嵌入式具身机器人与工业机械造物的四层全栈技术体系。",
    drawLabel: "章节标题: 软硬一体能力图谱",
    layers: [
      {
        agent: "arch",
        title: "Layer 01 · AI / Agent",
        colorToken: visualTokens.agentArch,
        tags: ["Python", "TypeScript", "LLM Application", "Agent Workflow", "RAG", "MCP", "Tool Calling", "Agent Memory", "Prompt Engineering"],
        footer: "核心落地：Cozmio AI Box · PLC Agent",
      },
      {
        agent: "ux",
        title: "Layer 02 · 软件全栈与优化",
        colorToken: visualTokens.agentUx,
        tags: ["FastAPI", "Node.js", "React 19", "Next.js", "WebSocket", "PostgreSQL", "Redis", "Celery", "OR-Tools CP-SAT", "ArkTS"],
        footer: "核心落地：仓储数字员工 · 鸿蒙应用 · 硬件工作台",
      },
      {
        agent: "hw",
        title: "Layer 03 · 嵌入式与具身机器人",
        colorToken: visualTokens.agentHw,
        tags: ["STM32", "ESP32 / ESP32-S3", "RDK X5", "Galbot G1 SDK", "LinkerHand O6", "UART / I2C / SPI / BLE", "电机控制", "EEG 传感"],
        footer: "核心落地：Galbot G1 · PhysicalLink · BCI 灵巧手",
      },
      {
        agent: "plc",
        title: "Layer 04 · 工业控制与机械造物",
        colorToken: visualTokens.agentPlc,
        tags: ["Siemens PLC", "SCL", "TIA Portal", "CAD", "3D Printing (STL/3MF)", "Blender", "机械结构设计", "软硬件联调"],
        footer: "核心落地：2000+ 触觉阵列 · Whale-01",
      },
    ],
  },
  milestonesSection: {
    eyebrow: "SECTION 03 // XBOTPARK · FIELDWORK · HONORS",
    title: "创业实践、工业实习与核心荣誉",
    subtitle: "在硬科技创业闭环、真实产线现场与高强度科创赛场中，锤炼“先验证真痛点，再快速造出来”的工程与产品直觉。",
    drawLabel: "章节标题: 创业实践、工业实习与核心荣誉",
    xbotpark: {
      drawLabel: "XbotPark 夏季硬科技创业营",
      tag: "VENTURE CAMP // XBOTPARK",
      date: "2026.07.27 — 08.14 · 重庆",
      title: "2026 XbotPark 夏季硬科技创业营（重庆站）",
      role: "角色：产品定义 / 一线用户研究",
      body: "围绕长期电脑办公人群的眼部疲劳与视觉恢复问题，完成 12 份一线用户及专家深度访谈；综合运用 POV / JTBD / HMW / Affinity Mapping / 第一性原理，在导师多轮评审中反复打磨“用户需求 — 产品机制 — 硬件必要性”证据链。",
      quoteTitle: "导师核心反馈 · MENTOR FEEDBACK",
      quoteText: "“不要先预设 AI 硬件方案，要先回到真实用户场景，把痛点、机制与硬件必要性讲透。”",
      chips: ["12 份深度访谈", "JTBD / HMW", "第一性原理", "硬件必要性验证"],
    },
    fieldwork: {
      drawLabel: "工业现场实习与技术写作",
      tag: "FIELDWORK & COMMUNITY",
      title: "工业一线实践 × 技术影响力",
      items: [
        { title: "珠海中实自动化科技有限公司（2026.03—05）", desc: "工业现场设备控制回路排查、系统调试与工程运维实践，强化“工业可靠性优先”的系统工程习惯。" },
        { title: "鸿蒙开发公开课校园大使（2025—2026）", desc: "参与并推动校内 HarmonyOS 原生开发交流，带动多款 ArkTS 原生应用实践落地。" },
        { title: "60+ 原创硬科技深度文章（微信公众号）", desc: "持续输出 AI Agent、PLC 工业控制与具身智能系统复盘。" },
      ],
    },
    honors: {
      drawLabel: "核心竞赛与创客荣誉",
      tag: "COMPETITIONS & HONORS",
      items: [
        { title: "JUNCTION CHINA 2026 具身智能赛道冠军", detail: "Galbot G1 婚礼仪式主持机器人", accent: "gold" },
        { title: "中央广播电视总台《赢在 AI+》第 26 场入围", detail: "Cozmio AI Box 软硬一体系统", accent: "cyan" },
        { title: "WAIC FT OPC 华南第 13 名 · ITEC 2026 OPC B 组决赛", detail: "Cozmio AI Box / 仓储运营数字员工", accent: "emerald" },
        { title: "影石 Bold Maker · 天猫 AI 黑客松 · AGI Builder 2026", detail: "15+ 场高强度黑客松现场原型交付", accent: "violet" },
      ],
    },
    reposToggleLabel: "展开查看 GitHub 全部 40 个公开源码仓库归档",
    reposHeading: "GITHUB // PUBLIC SOURCE ARCHIVE (147qaz258-ead)",
    reposCountSuffix: "个仓库",
  },
  contactSection: {
    eyebrow: "SECTION 04 // OPEN TO BUILD TOGETHER",
    title: "用 AI 连接真实世界，把想法变成可运行的产品",
    subtitle: "期待与深圳科创学院及硬科技创业生态、AI Agent / 具身智能团队交流共创。欢迎通过以下任意方式联系我。",
    drawLabel: "页脚与联系卡片",
    websiteLabel: "WEBSITE",
    githubLabel: "GITHUB",
    emailLabel: "EMAIL",
    phoneLabel: "PHONE",
    clickCopy: "点击复制",
    footerLeft: "WU JINHONG // ATLANTIS 3D WORLD × MULTI-AGENT LIVE CANVAS",
    footerRight: "BUILD WITH AI FOR A MORE OPEN WORLD.",
  },
  dock: {
    replayBtn: "重播地球→亚特兰蒂斯入场",
    redrawBtn: "重绘当前视口",
    speedSuffix: "x 绘速",
    speedToastPrefix: "Agent 绘图速度已切换为 ",
    revealAllBtn: "一键展开全部",
    revealAllToast: "已一键展开全部页面内容",
    themeToLight: "切至档案白纸",
    themeToDark: "切至深海蓝图",
    defaultTicker: "Atlantis 3D Sanctuary Ready...",
    wakeTicker: "World Unfolded → 5 位 AI Agent 正在实时拉框绘制页面",
    redrawTicker: "Redraw → 5 位 AI Agent 正在重新拉框绘制视口",
    revealTicker: "Canvas Synced → 全部内容已一键展开",
    drawPrefix: "正在拉框绘制 ",
    inspectPrefix: "巡检了你的自定义选框",
    visitorPrefix: "Visitor // ",
    niceFramePrefix: "Nice frame! ",
  },
  agents: [
    { id: "arch", name: "Agent_Arch", color: visualTokens.agentArch, textColor: visualTokens.darkInk, drawVerb: "Frame_Tool", idleMsgs: ["Aligning 24px grid", "Auditing Cozmio OS", "Verifying PhysicalLink", "Syncing Blueprint"] },
    { id: "hw", name: "Agent_HW", color: visualTokens.agentHw, textColor: visualTokens.darkInk, drawVerb: "Rect_CAD", idleMsgs: ["Checking 2000+ pins", "Verifying Galbot SDK", "Inspecting 9× 3MF", "ESP32-S3 Ready"] },
    { id: "plc", name: "Agent_PLC", color: visualTokens.agentPlc, textColor: visualTokens.darkInk, drawVerb: "Spec_Build", idleMsgs: ["SCL Compile 95% ✓", "OR-Tools CP-SAT OK", "Checking Interlock", "TIA Portal Verified"] },
    { id: "ux", name: "Agent_UX", color: visualTokens.agentUx, textColor: visualTokens.darkInk, drawVerb: "Layout_UI", idleMsgs: ["Tuning Typography", "Checking ArkTS UI", "Validating JTBD", "Contrast OK"] },
    { id: "owner", name: "Wu.Jinhong", color: visualTokens.agentOwner, textColor: visualTokens.white, drawVerb: "Sign_Off", idleMsgs: ["Reviewing XbotPark", "Signing Spec ✓", "Welcome to Atlantis", "Ready to Build!"] },
  ],
  projects: [
    {
      id: "PRJ-01",
      slug: "cozmio",
      title: "Cozmio AI Box",
      subtitle: "本地优先主动式桌面 AI Agent OS + ESP32-S3 Pebble 实体终端",
      categories: ["agent", "embodied"],
      agent: "arch",
      timeline: "2025.08—2026.05",
      role: "项目负责人",
      badge: "央视《赢在 AI+》第26场 · WAIC 华南第13名 · AGI Builder",
      badgeColor: visualTokens.agentOwner,
      summary: "构建 Screen Memory → Recall Agent → Memory Curator 三阶段记忆架构，利用本地屏幕采集与 OCR 沉淀上下文经验，并打通 ESP32-S3 Pebble 实体硬件交互链路。",
      tech: ["Python", "OCR", "Agent Memory", "ESP32-S3", "BLE / WebSocket", "cozmio.net"],
      pipeline: ["本地屏幕采集 & OCR", "Screen Memory", "Recall Agent", "Memory Curator", "ESP32-S3 Pebble"],
      metrics: ["央视《赢在 AI+》第26场入围", "WAIC FT OPC 华南第13名", "AGI Builder 2026 孵化营"],
      star: {
        s: "传统桌面 AI 助手依赖用户主动复制提问，缺乏跨应用连续上下文感知与长期经验沉淀，难以融入真实高频工作流。",
        t: "作为项目负责人，主导设计并落地一套本地优先的主动式桌面 AI Agent OS，并探索桌面智能体与实体交互硬件的结合形态。",
        a: "设计 Screen Memory → Recall Agent → Memory Curator 三阶段记忆架构，上线官网 cozmio.net 与专家市场工作台，并连接 ESP32-S3 Pebble 打通软硬协同交互。",
        r: "跑通完整软硬一体可演示原型，入围总台《赢在 AI+》第 26 场、获 WAIC FT OPC 华南第 13 名并入选 AGI Builder 2026。",
      },
      media: sharedMedia.cozmio,
      links: [
        { label: "cozmio.net", href: "https://cozmio.net/" },
        { label: "GitHub (cozmio)", href: "https://github.com/147qaz258-ead/cozmio" },
      ],
    },
    {
      id: "PRJ-02",
      slug: "wedding-robot",
      title: "机器人牧师 / 婚礼仪式主持机器人",
      subtitle: "Galbot G1 具身智能全流程现场实机主持系统",
      categories: ["embodied"],
      agent: "hw",
      timeline: "JUNCTION CHINA 2026",
      role: "核心开发 / 流程与动作编排",
      badge: "JUNCTION CHINA 2026 具身智能赛道冠军",
      badgeColor: visualTokens.agentHw,
      summary: "基于 Galbot G1 SDK 1.10.0 将婚礼仪式拆解为 55 个台词节点、12 个动作/手势节点与 4 组摇铃序列，融合视觉、语音、机械臂与两指夹爪零失误完成实机演示。",
      tech: ["Galbot G1 SDK 1.10.0", "视觉识别", "语音交互", "机械臂规划", "两指夹爪", "SOP 编排"],
      pipeline: ["来宾视觉识别", "55 台词节点", "12 动作/手势节点", "4 组摇铃序列", "两指夹爪实机摇铃"],
      metrics: ["具身智能赛道冠军", "55 台词 / 12 动作 / 4 摇铃序列", "决赛现场全流程零失误"],
      star: {
        s: "在 JUNCTION CHINA 2026 限时高强度黑客松现场，需基于真实人形机器人平台 Galbot G1 交付稳定且具备仪式体验感的具身智能应用。",
        t: "负责婚礼主持场景拆解、主持 SOP 与逐字稿设计、舞台走位规划及机器人端 SDK 集成，确保现场连贯无失误实机演示。",
        a: "基于 Galbot G1 SDK 1.10.0 组织 55 个台词节点、12 个动作/手势节点及 4 组摇铃序列，协同视觉感知、语音交互、机械臂运动与两指夹爪精准联调。",
        r: "在决赛现场稳定完成全流程实机演示，夺得 JUNCTION CHINA 2026 具身智能赛道冠军。",
      },
      media: [],
      links: [],
    },
    {
      id: "PRJ-03",
      slug: "touchsight-tactile-vision",
      title: "TouchSight 视觉—触觉无障碍图形显示系统（2000+ 点）",
      subtitle: "高密度机械触觉阵列与视觉转触觉端到端装置",
      categories: ["embodied", "visual"],
      agent: "hw",
      timeline: "2026",
      role: "四人团队硬件与机械负责人",
      badge: "影石 Bold Maker AI+社会公益 · 天猫 AI 黑客松",
      badgeColor: visualTokens.agentPlc,
      summary: "面向视障群体设计 2000+ 高密度机械触点阵列与共享执行机构，经 CAD 与 3D 打印多轮迭代；基于 RDK X5 与 ESP32-S3 构建 Image → Vision Model → Binary Matrix → Device 全链路。",
      tech: ["CAD 结构设计", "3D Printing", "RDK X5", "ESP32-S3", "Vision Model", "Web 栅格预览"],
      pipeline: ["Image 输入", "Vision Model", "Binary Matrix", "Web 栅格预览", "RDK X5 + ESP32-S3 → 2000+ 触点"],
      metrics: ["2000+ 高密度机械触点", "共享执行机构低成本方案", "影石 Bold Maker & 天猫双赛入围"],
      star: {
        s: "视障群体难以获取平面图像的空间图形信息，传统盲文点显器多局限于文字且单点致动成本高昂，难以大面积阵列化。",
        t: "作为四人团队硬件与机械负责人，在严格体积与成本约束下设计 2000+ 机械触点阵列，并打通端到端视觉转触觉软硬件链路。",
        a: "围绕触点排布、导向、锁止、释放、复位与共享执行机构开展 CAD 建模和 3D 打印多轮迭代；完成工作台实体装置与机械臂接触原型。",
        r: "完成高密度机械触觉阵列台架原型验证，成功入围影石 Bold Maker 2026 AI+社会公益赛道及天猫 AI 黑客松高校挑战赛。",
      },
      media: sharedMedia.touchSight,
      links: [{ label: "GitHub (insta360-hackathon)", href: "https://github.com/147qaz258-ead/insta360-hackathon" }],
    },
    {
      id: "PRJ-04",
      slug: "siemens-plc-agent",
      title: "Siemens PLC AI Agent",
      subtitle: "工业控制程序生成、TIA Portal 编译校验与自修复系统",
      categories: ["industrial", "agent"],
      agent: "plc",
      timeline: "2025.11—2026.04",
      role: "独立研发",
      badge: "20 项工业任务编译通过率 95% (19/20)",
      badgeColor: visualTokens.agentPlc,
      summary: "结合 Python、Siemens SCL 与 TIA Portal，将 I/O、State、Interlock、Action、Fault 五类工业控制对象结构化；20 项典型任务首轮通过 16 项，经自检修复达 19 项。",
      tech: ["Python", "Siemens SCL", "TIA Portal", "PLC", "Agent Workflow", "自动编译校验"],
      pipeline: ["自然语言工控需求", "5类控制对象结构化", "Siemens SCL 生成", "TIA Portal 自动编译", "报错自检修复 (95%)"],
      metrics: ["首轮编译通过 16/20", "自检修复后达 19/20 (95%)", "结构化互锁安全建模"],
      star: {
        s: "工业自动化产线大量西门子 PLC 程序编写与互锁校验高度依赖人工，直接用通用大模型生成易出现语法错误与工控安全隐患。",
        t: "独立探索将电气自动化专业知识与 AI Agent 结合，搭建从自然语言到 TIA Portal 可编译 SCL 代码的可靠闭环。",
        a: "将 I/O、State、Interlock、Action、Fault 五类工业控制对象结构化建模，构建需求解析到自动编译校验与报错自修复工作流。",
        r: "20 项典型工业控制任务首轮编译通过 16 项，经自检修改后达到 19 项，最终编译通过率达 95%。",
      },
      media: [],
      links: [{ label: "GitHub (plc-ai-agent)", href: "https://github.com/147qaz258-ead/plc-ai-agent" }],
    },
    {
      id: "PRJ-05",
      slug: "physical-link",
      title: "PhysicalLink｜AI-Native Hardware Layer",
      subtitle: "面向 AI Agent 的统一物理设备描述与交互协议层",
      categories: ["industrial", "embodied", "agent"],
      agent: "arch",
      timeline: "2025.12—2026.05",
      role: "独立研发",
      badge: "五维设备模型 · 五大基础交互原语 · 物理结果验收原则",
      badgeColor: visualTokens.agentArch,
      summary: "设计 Agent—Host—Device 三层设备接入架构，建立 Identity/Capability/State/Constraint/Action 五维模型与五大原语，坚持以物理观测结果而非软件返回码作为动作验收标准。",
      tech: ["ESP32-S3", "MCP / Protocol", "Python", "TypeScript", "UART / I2C / SPI / BLE"],
      pipeline: ["AI Agent", "Host 抽象层", "5维设备描述模型", "5类交互原语", "物理观测结果验收"],
      metrics: ["Agent—Host—Device 三层解耦", "5维模型 + 5大操作原语", "明确不主张虚假硬件承诺边界"],
      star: {
        s: "软件调用返回成功码常被误当成物理成功，而大模型缺乏对当前板卡状态、拓扑与物理约束的显式上下文。",
        t: "抽象并探索一套 AI-Native 硬件交互架构与验收原则，使 Agent 能显式读取设备上下文并以物理结果判定每一步动作。",
        a: "建立 Identity/Capability/State/Constraint/Action 五维设备描述模型与 discover/describe/observe/execute/feedback 原语，并在 ESP32-S3 验证外设交互。",
        r: "完成架构原型与边界定义（当前仓库内明确区分概念探索与实机 Evidence）。",
      },
      media: sharedMedia.physicalLink,
      links: [],
    },
    {
      id: "PRJ-06",
      slug: "ai-native-hardware-workspace",
      title: "AI 原生硬件工作台 — 可审计电路创作",
      subtitle: "React Flow + tscircuit 画布工作台与确定性权限运行时",
      categories: ["agent", "industrial"],
      agent: "arch",
      timeline: "2026",
      role: "独立开发（界面、运行时与验证台架）",
      badge: "运行时台架 31/31 断言通过 · 可审计版本事务",
      badgeColor: visualTokens.agentArch,
      summary: "以画布为中心的硬件 Agent 工作台：将需求投影为带元件目录校验、类型化补丁、SQLite 会话恢复与导出构建产物的可审计电路工件。",
      tech: ["React 19", "TypeScript", "Vite", "React Flow", "tscircuit", "SQLite"],
      pipeline: ["需求输入", "目录真实器件查询", "类型化补丁校验", "React Flow + tscircuit 画布", "版本事务 & 构建导出"],
      metrics: ["确定性运行时台架 31/31 断言通过", "目录器件校验防幻觉", "可回滚会话与版本事务"],
      star: {
        s: "硬件设计分散在数据手册、元件目录与原理图工具中，普通聊天窗口生成的电路改动既不可审计也无法安全回滚。",
        t: "构建一个让 Agent 只能写入受类型化校验与目录查询守卫的可审计电路工件工作台。",
        a: "基于 React 19、React Flow 与 tscircuit 搭建画布前端，配套独立 Runtime API 处理 SQLite 会话恢复、权限级别与版本事务；并在确定性台架完成 6 维度 31 条断言验证。",
        r: "工作台原型与可审计运行时均已跑通并留存真实界面截图；诚实保留待连接真板实测设备输出的边界。",
      },
      media: sharedMedia.hardwareWorkspace,
      links: [],
    },
    {
      id: "PRJ-07",
      slug: "bci-dexterous-hand",
      title: "BCI × 灵巧手 & Whale-01 双足机器人",
      subtitle: "EEG 脑电到 LinkerHand O6 闭环延迟测试 & 33 类 STL 双足结构档案",
      categories: ["embodied"],
      agent: "hw",
      timeline: "2025—2026",
      role: "硬件、嵌入式桥接与机械主导",
      badge: "514Hz 实测 31,685 有效包 · 33 类 STL / 9 盘 3MF",
      badgeColor: visualTokens.agentHw,
      summary: "打通 MindLink EEG → .NET RFCOMM → Python 运行时 → LinkerHand O6 灵巧手真实延迟轨迹（51.95s 运行实测）；同时完成 Whale-01 每腿 3DOF 双足机械结构与 47 件零件制造归档。",
      tech: ["Python", ".NET RFCOMM", "LinkerHand O6 SDK", "EEG 传感", "CAD", "33 STL / 9× 3MF"],
      pipeline: ["MindLink EEG (514Hz)", "信号质量与停留闸门", "LinkerHand O6 位置控制", "Whale-01: 3DOF × 6 舵机结构"],
      metrics: ["31,685 有效包 / 0 非法包", "201ms 下发 → 1,977ms 到位实测", "33 类 STL / 47 零件 / 9 盘 3MF"],
      star: {
        s: "非侵入式 EEG 噪声大且缺少触觉传感器闭环；同时桌面级双足机器人需要高可制造性的分盘 3D 打印机械架构。",
        t: "实测并记录端到端“脑电注意力→机械动作”的精确时间戳轨迹，并完成 Whale-01 双足结构工程归档。",
        a: "开发蓝牙 RFCOMM 与 Python 运行时，完成 60s 标定（31,685 有效包）及 51.95s 实测（诚实记录 O6 无触觉反馈及长跑断连 95 次重连）；同时设计 Whale-01 胸腔电池仓与传力结构。",
        r: "留下带实测时间戳的脑机动作实验台证据照，以及可完整复现打印的 Whale-01 工程档案。",
      },
      media: sharedMedia.bciHand,
      links: [],
    },
    {
      id: "PRJ-08",
      slug: "warehouse-digital-employee",
      title: "仓储运营数字员工 (ITEC 2026)",
      subtitle: "Warehouse Operations Digital Employee",
      categories: ["industrial", "agent"],
      agent: "plc",
      timeline: "ITEC 2026",
      role: "项目负责人 / AI Agent 与后端开发",
      badge: "ITEC 2026 OPC B 组现场决赛入围",
      badgeColor: visualTokens.agentArch,
      summary: "基于 FastAPI + PostgreSQL + Redis + Celery 建立统一业务状态机，利用 OR-Tools CP-SAT 完成约束优化与异常重调度，集成 ERPNext 与飞书打通审计闭环。",
      tech: ["FastAPI", "PostgreSQL", "Redis", "Celery", "OR-Tools CP-SAT", "ERPNext", "飞书"],
      pipeline: ["Shipment/Appointment/Task/Exception", "FastAPI + PG + Redis + Celery", "OR-Tools CP-SAT 求解", "ERPNext & 飞书审批审计"],
      metrics: ["ITEC 2026 OPC B组现场决赛", "OR-Tools CP-SAT 动态重调度", "ERPNext + 飞书端到端闭环"],
      star: {
        s: "真实仓储运营存在预约时间窗冲突、装卸资源争用、突发异常响应慢以及 ERP 与办公审批割裂等核心效率瓶颈。",
        t: "作为项目负责人与核心研发，构建融合运筹优化求解器与企业工作流的仓储运营数字员工系统。",
        a: "基于 FastAPI、PostgreSQL、Redis、Celery 建立业务对象状态流转，采用 OR-Tools CP-SAT 求解时间窗与资源约束，集成 ERPNext 与飞书。",
        r: "完成端到端系统闭环与突发异常自动重调度演示，入围 ITEC 2026 OPC 超级个体创新赛 B 组现场决赛。",
      },
      media: sharedMedia.warehouseItec,
      links: [],
    },
    {
      id: "PRJ-09",
      slug: "capsule-surface-inspection",
      title: "胶囊表面缺陷检测（CV × 边缘硬件）",
      subtitle: "固定光学台架 × 嵌入式视觉检测 × 操作员复核界面",
      categories: ["embodied", "visual"],
      agent: "hw",
      timeline: "2026",
      role: "台架搭建、视觉流程与复核界面开发",
      badge: "公开黑客松现场实机演示 · 完整台架记录",
      badgeColor: visualTokens.agentHw,
      summary: "将工业固定相机光源台架、边缘嵌入式控制板与面向操作员的缺陷判定复核界面整合为同桌可检的演示系统。",
      tech: ["计算机视觉", "嵌入式控制", "光学固定台架", "操作员复核 UI"],
      pipeline: ["固定光源相机采集", "表面缺陷识别", "判定结果留存", "操作员实时复核面板"],
      metrics: ["光学台架 + 嵌入式板 + 界面同台运行", "黑客松公开桌面实机展示", "可追溯判定图像留存"],
      star: {
        s: "胶囊表面缺陷尺寸小且对比度低，脱离固定光照环境的离线模型无法直接在现场展示台稳定运行，操作员也需要看到判废依据。",
        t: "在黑客松现场搭建光路固定台架、嵌入式控制与可解释操作员复核界面。",
        a: "固定相机与照明位置保证成像一致，在笔记本与嵌入式控制端同步运行实时缺陷检测并保留判定图像供现场查验。",
        r: "系统在公开黑客松桌面成功演示，留存 4 组现场台架与界面实拍记录。",
      },
      media: sharedMedia.capsuleInspection,
      links: [{ label: "GitHub (capsule-defect-detection)", href: "https://github.com/147qaz258-ead/capsule-defect-detection" }],
    },
    {
      id: "PRJ-10",
      slug: "turbo-editor",
      title: "HarmonyOS NEXT 原生应用矩阵",
      subtitle: "Turbo Editor Next 等 4 款 ArkTS 独立工具与学习类原生应用",
      categories: ["industrial"],
      agent: "ux",
      timeline: "2025—2026",
      role: "产品设计与独立开发",
      badge: "4 款独立完成 · 1 款正式上架华为应用市场",
      badgeColor: visualTokens.agentUx,
      summary: "基于 ArkTS / ArkUI 独立完成 4 款鸿蒙原生应用（支持 50+ 语言与项目管理视图的 Turbo Editor Next、AI 提示词库、新野兽派艾宾浩斯闪存卡等）并真机测试上架。",
      tech: ["ArkTS", "ArkUI", "HarmonyOS NEXT", "UI / UX 设计", "真机测试", "华为应用市场"],
      pipeline: ["项目列表入口架构", "ArkTS / ArkUI 原生编码", "多场景真机测试", "华为应用市场正式上架"],
      metrics: ["4 款原生应用独立交付", "1 款正式上架华为应用市场", "Turbo Editor 支持 50+ 编程语言"],
      star: {
        s: "鸿蒙原生生态早期缺乏趁手的移动端代码编辑工具与高效学习应用，需要按手机单屏任务重塑桌面编辑器逻辑。",
        t: "独立负责 4 款 HarmonyOS NEXT 原生应用的需求定义、交互设计、ArkTS 编码、真机调试与上架审核。",
        a: "以项目视图为一级入口重做移动端排版，打造 Turbo Editor Next 代码编辑器、瀑布流提示词库与艾宾浩斯记忆闪存卡。",
        r: "4 款应用全部独立落地并留下真机界面实录，其中 1 款通过审核正式上架华为应用市场。",
      },
      media: sharedMedia.harmonyOs,
      links: [{ label: "GitHub (turbo-editor)", href: "https://github.com/147qaz258-ead/turbo-editor" }],
    },
    {
      id: "PRJ-11",
      slug: "youyuan-jingmeng",
      title: "《游园惊梦》— 交互游戏研究",
      subtitle: "Blender 空间灰模灯光 × 浏览器实时可玩中式园林构图",
      categories: ["visual"],
      agent: "ux",
      timeline: "2026",
      role: "场景搭建、关卡灰模与可玩构建",
      badge: "Blender 空间设计 + 浏览器实时可玩构建",
      badgeColor: visualTokens.agentUx,
      summary: "围绕中式园林“移步换景”的视线遮挡与转角揭示关系，在 Blender 进行眼高灰模与灯光测试，并同步搬入浏览器可玩构建验证交互体验。",
      tech: ["Blender", "空间视线设计", "关卡灰模", "浏览器可玩构建"],
      pipeline: ["中式园林视线关系拆解", "Blender 灰模与灯光", "浏览器可玩构建", "第一人称眼高验证"],
      metrics: ["Blender 编辑器与运行态双端对照", "眼高动线重构视线遮挡", "完整 5 组实机截图归档"],
      star: {
        s: "静态渲染漂亮的园林放到游戏里走起来往往别扭，必须从玩家第一人称眼高和移动动线重新设计空间。",
        t: "把建筑视线设计、Blender 灯光灰模与浏览器实时可玩构建串联在同一流程里早期验证。",
        a: "在 Blender 搭建相连庭院空间并用眼高视点反复修正墙角遮挡关系，随后迁移至浏览器实时可玩状态。",
        r: "留存从 Blender 场景编辑到浏览器运行态的完整对比记录。",
      },
      media: sharedMedia.youyuan,
      links: [],
    },
    {
      id: "PRJ-12",
      slug: "emotional-habitat",
      title: "情绪栖地 — 对话陪伴 (抖音 AI 创作计划)",
      subtitle: "持续上下文记忆角色对话系统 × 真机展台交互呈现",
      categories: ["agent", "visual"],
      agent: "owner",
      timeline: "2026",
      role: "概念设计、对话记忆架构与展台呈现",
      badge: "抖音 AI 创作计划公开参展作品",
      badgeColor: visualTokens.agentOwner,
      summary: "围绕猫咪陪伴角色设计持续对话记忆上下文（避免每次开聊变回陌生人），并在抖音 AI 创作计划活动现场提供真机可交互展台。",
      tech: ["移动聊天界面", "角色记忆上下文", "对话语气设计", "展台体验设计"],
      pipeline: ["历史上下文先行注入", "单一动物角色高共情语气", "真机移动应用", "抖音 AI 现场展台呈现"],
      metrics: ["抖音 AI 创作计划公开展示", "记忆上下文驱动连续对话", "移动端真机实测演示"],
      star: {
        s: "陪伴型 AI 最容易在第二次会话暴露“失忆”带来的割裂感，同时现场展会要求路人 10 秒内看懂产品设定。",
        t: "将跨会话记忆置于提示词之前，并把手机交互与现场展板作为一个整体同步设计。",
        a: "构建聚焦单角色对话的移动应用界面，在回复前先读取历史事件与情绪状态，并在抖音 AI 创作计划现场真机运行展示。",
        r: "完成移动界面与现场展台协同亮相，并留存真机与展会现场照片。",
      },
      media: sharedMedia.emotionalHabitat,
      links: [],
    },
    {
      id: "PRJ-13",
      slug: "tripo-cgi-film",
      title: "Tripo 机器人角色 30 秒 CGI 短片",
      subtitle: "Blender 角色绑定控制器 × 1920×1080 三十秒渲染短片",
      categories: ["visual"],
      agent: "ux",
      timeline: "2026",
      role: "角色绑定、走位与 CGI 渲染",
      badge: "CGI 数字影像实验 · 含 30 秒成片播放",
      badgeColor: visualTokens.agentArch,
      summary: "面向 30 秒完整镜头运动重建 Blender 角色绑定控制器并完成 1080p CGI 短片渲染；明确标注为数字影像实验（非物理机器人证据）。",
      tech: ["Blender", "角色绑定 Rigging", "镜头走位", "CGI 序列渲染"],
      pipeline: ["运动需求分析", "Blender 控制器重建", "30s 镜头走位", "1920×1080 成片渲染"],
      metrics: ["30 秒完整 1080p CGI 序列", "绑定工作区与成片对照公开", "诚实标注 CGI 非硬件证据"],
      star: {
        s: "静态摆拍绑定无法支撑连续 30 秒镜头运动，而渲染动画在作品集中极易被误读为真实机器人实拍。",
        t: "围绕镜头真实运动需求重构绑定，并在清晰标注 CGI 属性的前提下完成 30 秒完整短片。",
        a: "在 Blender 内先定走位与时长预算再重建控制器，最终输出 1920×1080 三十秒渲染短片并公开工作区截图。",
        r: "完成 30 秒 CGI 短片交付并支持规格书内直接播放预览。",
      },
      media: sharedMedia.tripoFilm,
      links: [],
    },
  ],
};

const en: AtlantisPortfolioCopy = {
  intro: {
    ariaLabel: "3D Earth to Ocean to Atlantis Cinematic Descent",
    stageBadge1: "STAGE 01",
    stageBadge2: "STAGE 02",
    stageBadge3: "STAGE 03",
    stageBadge4: "STAGE 04",
    leftTelemetry: [
      "SECTOR // NORTH ATLANTIC 27°N 40°W",
      "BREACH // SURFACE WAVE THERMOCLINE",
      "SANCTUARY // ATLANTIS OUTER RINGS",
      "PORTAL // ORICHALCUM CORE LOCK",
    ],
    rightTelemetry: [
      "VIEWPOINT // ORBITAL APPROACH",
      "DESCENT // ABYSSAL TRENCH",
      "VIEWPOINT // ACROPOLIS ORBIT",
      "HANDOFF // ATLANTIS.OS",
    ],
    pauseLabel: "⏸ Pause Orbit",
    resumeLabel: "▶ Resume Flight",
    skipLabel: "SKIP INTRO",
    kicker: "EARTH ORBIT → ABYSSAL OCEAN → ATLANTIS.OS",
    headline: "WU JINHONG · MORGAN",
    subline: "Descending from orbit into the deep sea — turning AI & hardware ideas into working systems.",
    stages: [
      { label: "01 Earth Orbit", target: 0.02 },
      { label: "02 Ocean Breach", target: 0.48 },
      { label: "03 Atlantis", target: 0.65 },
      { label: "04 Enter OS", target: 0.88 },
    ],
    enterBtn: "DIVE IN · ENTER ATLANTIS",
    hint: "Drag to rotate viewpoint · Scroll to scrub depth · Click any stage above",
    webglFallbackToast: "WebGL 3D is unavailable in this browser",
  },
  header: {
    brandPrefix: "WU_JINHONG",
    brandSuffix: "ATLANTIS.OS",
    standbyText: "5 Agents Standby",
    drawingSuffix: "Agents Drawing...",
    syncedText: "Canvas Synced ✓",
    navAria: "Primary Navigation",
    navItems: [
      { href: "#projects", label: "01.Projects" },
      { href: "#stack", label: "02.Stack" },
      { href: "#milestones", label: "03.Venture & Honors" },
      { href: "#contact", label: "04.Contact" },
    ],
    subpageLinks: [
      { href: "/experiments", label: "Full Index" },
      { href: "/origin", label: "Origin" },
      { href: "/capabilities", label: "Capabilities" },
      { href: "/lab", label: "Lab Notes" },
    ],
    morePagesLabel: "Archive Pages",
    avatarTooltip: "5 AI Agents collaborating live on canvas",
    themeAria: "Toggle Atlantis Blueprint Dark or Swiss Archive Paper theme",
    themeDarkLabel: "Blueprint Dark",
    themeLightLabel: "Archive Paper",
    themeDarkToast: "Switched to Atlantis Blueprint Dark",
    themeLightToast: "Switched to Swiss Archive Paper",
  },
  hero: {
    badgeLabel: "Identity Badge & Interaction Hint",
    schoolTag: "Zhuhai City Polytechnic · Electrical Automation (Class of 2027 · GPA 3.7 / 4.0)",
    dragHintBadge: "INTERACTIVE",
    dragHintText: "Drag on blank canvas to draw a custom box — Wu.Jinhong will inspect it",
    frameLabel: "FRAME // 00_ATLANTIS_BUILDER_ID",
    domainTag: "AI AGENT · ROBOTICS · SMART HARDWARE",
    namePrimary: "WU JINHONG",
    nameSecondary: "MORGAN",
    roleLine: "AI Agent | Robotics R&D | Smart Hardware | AI-native Product Builder",
    tagline: "Connecting AI to the physical world — turning ideas into running products.",
    bio: "Starting from Siemens PLC industrial automation, STM32 / ESP32-S3 embedded firmware, and CAD mechanical prototyping, up through LLM Agent memory architecture, OR-Tools optimization, and embodied robot SDKs. Focused on end-to-end delivery from user pain-point discovery to working hardware.",
    ctaProjects: "Explore 13 Projects",
    ctaCozmio: "cozmio.net",
    ctaGithub: "GitHub",
    copyLabel: "Copy",
    copiedEmailToast: "Copied email: 2991389808@qq.com",
    copiedPhoneToast: "Copied phone: 17342856420",
    copyFailedToast: "Clipboard restricted; please copy manually",
    emblemLabel: "EMBLEM // ASTROLABE_3D",
    emblemDragLabel: "Drag to Rotate",
    emblemCoreLabel: "GYRO_CORE // 3-AXIS",
    specs: [
      { term: "TARGET", value: "Shenzhen InnoX / Hard-Tech Venture" },
      { term: "VENTURE CAMP", value: "XbotPark 2026 Summer Camp (Chongqing)" },
      { term: "DELIVERY", value: "15+ Hackathons · 40+ Repos · Hardware", highlight: true },
    ],
    metrics: [
      { agent: "hw", label: "Metric: JUNCTION Champion", code: "01 // EMBODIED AI", value: "1st Place", desc: "JUNCTION CHINA 2026 (Galbot G1)", accentClass: "text-amber-600 dark:text-amber-400" },
      { agent: "owner", label: "Metric: CCTV AI+", code: "02 // CCTV AI+", value: "Round 26", desc: "CCTV Winning in AI+ (Cozmio AI Box)", accentClass: "text-rose-600 dark:text-rose-400" },
      { agent: "plc", label: "Metric: PLC 95%", code: "03 // SIEMENS PLC", value: "95% Pass", desc: "PLC AI Agent Compile Check (19/20)", accentClass: "text-emerald-600 dark:text-emerald-400" },
      { agent: "arch", label: "Metric: 2000+ Pins", code: "04 // TACTILE CAD", value: "2000+ Pins", desc: "Tactile-Vision Assistive CAD Array", accentClass: "text-cyan-600 dark:text-cyan-400" },
      { agent: "ux", label: "Metric: 60+ Articles", code: "05 // KNOWLEDGE", value: "60+ Posts", desc: "Deep-Dive AI & Hardware Articles", accentClass: "text-violet-600 dark:text-violet-400" },
    ],
  },
  projectsSection: {
    eyebrow: "SECTION 01 // COMPLETE HARD-TECH & PHYSICAL-AI MATRIX",
    title: "Hard-Tech & Full-Stack Project Matrix",
    subtitle: "Unified with all real bench photos, app captures, and CGI films from the archive. Click any card to open its Engineering Spec Sheet.",
    drawLabel: "Section Title: Project Matrix",
    filterAria: "Filter projects by category",
    tabs: [
      { key: "all", label: "All (13)" },
      { key: "agent", label: "AI Agent" },
      { key: "embodied", label: "Embodied & Hardware" },
      { key: "industrial", label: "Industrial & Full-Stack" },
      { key: "visual", label: "Vision & Interactive" },
    ],
    openSpecText: "Open Spec Sheet",
    mediaCountSuffix: "media assets",
    modalCloseAria: "Close project spec sheet",
    modalFlowLabel: "SYSTEM ARCHITECTURE FLOW",
    modalMediaLabel: "PROJECT MEDIA & EVIDENCE GALLERY",
    modalOpenCaseBtn: "Open Full Case Study Page",
    starLabels: {
      s: "S · SITUATION",
      t: "T · TASK",
      a: "A · ACTION",
      r: "R · RESULT & BOUNDARY",
    },
  },
  stackSection: {
    eyebrow: "SECTION 02 // 4-LAYER PHYSICAL-AI STACK",
    title: "4-Layer Physical-AI Technical Stack",
    subtitle: "Spanning LLM agent orchestration, backend optimization, embedded robotics, and industrial control & mechanical fabrication.",
    drawLabel: "Section Title: 4-Layer Technical Stack",
    layers: [
      {
        agent: "arch",
        title: "Layer 01 · AI / Agent",
        colorToken: visualTokens.agentArch,
        tags: ["Python", "TypeScript", "LLM Application", "Agent Workflow", "RAG", "MCP", "Tool Calling", "Agent Memory", "Prompt Engineering"],
        footer: "Shipped in: Cozmio AI Box · PLC Agent",
      },
      {
        agent: "ux",
        title: "Layer 02 · Software & Optimization",
        colorToken: visualTokens.agentUx,
        tags: ["FastAPI", "Node.js", "React 19", "Next.js", "WebSocket", "PostgreSQL", "Redis", "Celery", "OR-Tools CP-SAT", "ArkTS"],
        footer: "Shipped in: Warehouse Agent · HarmonyOS · Hardware IDE",
      },
      {
        agent: "hw",
        title: "Layer 03 · Embedded & Robotics",
        colorToken: visualTokens.agentHw,
        tags: ["STM32", "ESP32 / ESP32-S3", "RDK X5", "Galbot G1 SDK", "LinkerHand O6", "UART / I2C / SPI / BLE", "Motor Control", "EEG"],
        footer: "Shipped in: Galbot G1 · PhysicalLink · BCI Hand",
      },
      {
        agent: "plc",
        title: "Layer 04 · Industrial Control & CAD",
        colorToken: visualTokens.agentPlc,
        tags: ["Siemens PLC", "SCL", "TIA Portal", "CAD", "3D Printing (STL/3MF)", "Blender", "Mechanical Design", "HW/SW Bring-up"],
        footer: "Shipped in: 2000+ Tactile Array · Whale-01",
      },
    ],
  },
  milestonesSection: {
    eyebrow: "SECTION 03 // XBOTPARK · FIELDWORK · HONORS",
    title: "Venture Practice, Fieldwork & Honors",
    subtitle: "Sharpening product intuition and hardware engineering discipline across venture camps, factory floors, and high-pressure hackathons.",
    drawLabel: "Section Title: Venture, Fieldwork & Honors",
    xbotpark: {
      drawLabel: "XbotPark Summer Hard-Tech Camp",
      tag: "VENTURE CAMP // XBOTPARK",
      date: "2026.07.27 — 08.14 · Chongqing",
      title: "2026 XbotPark Summer Hard-Tech Camp (Chongqing)",
      role: "Role: Product Definition / Frontline User Research",
      body: "Conducted 12 in-depth user & expert interviews around eye fatigue for heavy PC users. Applied POV, JTBD, HMW, Affinity Mapping, and First Principles across mentor reviews to validate user pain points and hardware necessity.",
      quoteTitle: "MENTOR FEEDBACK",
      quoteText: "\"Never pre-assume an AI hardware form factor; return to the real user scene and prove pain point, mechanism, and hardware necessity first.\"",
      chips: ["12 Deep Interviews", "JTBD / HMW", "First Principles", "Hardware Necessity"],
    },
    fieldwork: {
      drawLabel: "Industrial Fieldwork & Writing",
      tag: "FIELDWORK & COMMUNITY",
      title: "Factory Floor × Technical Writing",
      items: [
        { title: "Zhuhai Zhongshi Automation Co., Ltd. (2026.03—05)", desc: "Industrial control cabinet troubleshooting, system commissioning, and reliability-first engineering fieldwork." },
        { title: "HarmonyOS Campus Ambassador (2025—2026)", desc: "Promoted native ArkTS engineering workflows and delivered 4 HarmonyOS NEXT applications." },
        { title: "60+ Original Hard-Tech Articles", desc: "Technical deep-dives on AI Agents, Siemens PLC automation, and embodied robotics." },
      ],
    },
    honors: {
      drawLabel: "Competitions & Honors",
      tag: "COMPETITIONS & HONORS",
      items: [
        { title: "JUNCTION CHINA 2026 Embodied AI Champion", detail: "Galbot G1 Wedding Officiant Robot", accent: "gold" },
        { title: "CCTV 'Winning in AI+' Round 26 Finalist", detail: "Cozmio AI Box Software-Hardware System", accent: "cyan" },
        { title: "WAIC FT OPC South China #13 · ITEC 2026 Finalist", detail: "Cozmio AI Box / Warehouse Digital Employee", accent: "emerald" },
        { title: "Insta360 Bold Maker · Tmall AI · AGI Builder 2026", detail: "15+ Hackathons with live physical prototypes", accent: "violet" },
      ],
    },
    reposToggleLabel: "Browse all 40 public GitHub source repositories",
    reposHeading: "GITHUB // PUBLIC SOURCE ARCHIVE (147qaz258-ead)",
    reposCountSuffix: "repositories",
  },
  contactSection: {
    eyebrow: "SECTION 04 // OPEN TO BUILD TOGETHER",
    title: "Connecting AI to the physical world — building systems that run.",
    subtitle: "Open to collaborating with Shenzhen InnoX, hard-tech founders, and AI Agent / embodied robotics teams.",
    drawLabel: "Footer & Contact Card",
    websiteLabel: "WEBSITE",
    githubLabel: "GITHUB",
    emailLabel: "EMAIL",
    phoneLabel: "PHONE",
    clickCopy: "Click to copy",
    footerLeft: "WU JINHONG // ATLANTIS 3D WORLD × MULTI-AGENT LIVE CANVAS",
    footerRight: "BUILD WITH AI FOR A MORE OPEN WORLD.",
  },
  dock: {
    replayBtn: "Replay 3D Earth→Atlantis",
    redrawBtn: "Redraw Viewport",
    speedSuffix: "x Speed",
    speedToastPrefix: "Agent drawing speed set to ",
    revealAllBtn: "Reveal All",
    revealAllToast: "Revealed all page sections",
    themeToLight: "Archive Paper",
    themeToDark: "Blueprint Dark",
    defaultTicker: "Atlantis 3D Sanctuary Ready...",
    wakeTicker: "World Unfolded → 5 AI Agents drawing the live canvas",
    redrawTicker: "Redraw → 5 AI Agents redrawing current viewport",
    revealTicker: "Canvas Synced → All sections revealed",
    drawPrefix: "Drawing ",
    inspectPrefix: "inspected your custom frame",
    visitorPrefix: "Visitor // ",
    niceFramePrefix: "Nice frame! ",
  },
  agents: [
    { id: "arch", name: "Agent_Arch", color: visualTokens.agentArch, textColor: visualTokens.darkInk, drawVerb: "Frame_Tool", idleMsgs: ["Aligning 24px grid", "Auditing Cozmio OS", "Verifying PhysicalLink", "Syncing Blueprint"] },
    { id: "hw", name: "Agent_HW", color: visualTokens.agentHw, textColor: visualTokens.darkInk, drawVerb: "Rect_CAD", idleMsgs: ["Checking 2000+ pins", "Verifying Galbot SDK", "Inspecting 9× 3MF", "ESP32-S3 Ready"] },
    { id: "plc", name: "Agent_PLC", color: visualTokens.agentPlc, textColor: visualTokens.darkInk, drawVerb: "Spec_Build", idleMsgs: ["SCL Compile 95% ✓", "OR-Tools CP-SAT OK", "Checking Interlock", "TIA Portal Verified"] },
    { id: "ux", name: "Agent_UX", color: visualTokens.agentUx, textColor: visualTokens.darkInk, drawVerb: "Layout_UI", idleMsgs: ["Tuning Typography", "Checking ArkTS UI", "Validating JTBD", "Contrast OK"] },
    { id: "owner", name: "Wu.Jinhong", color: visualTokens.agentOwner, textColor: visualTokens.white, drawVerb: "Sign_Off", idleMsgs: ["Reviewing XbotPark", "Signing Spec ✓", "Welcome to Atlantis", "Ready to Build!"] },
  ],
  projects: [
    {
      id: "PRJ-01",
      slug: "cozmio",
      title: "Cozmio AI Box",
      subtitle: "Local-First Proactive Desktop AI Agent OS + ESP32-S3 Pebble",
      categories: ["agent", "embodied"],
      agent: "arch",
      timeline: "2025.08—2026.05",
      role: "Project Lead",
      badge: "CCTV AI+ Round 26 · WAIC South China #13 · AGI Builder",
      badgeColor: visualTokens.agentOwner,
      summary: "Built a 3-stage Screen Memory → Recall Agent → Memory Curator architecture using local screen capture & OCR, paired with an ESP32-S3 Pebble physical terminal.",
      tech: ["Python", "OCR", "Agent Memory", "ESP32-S3", "BLE / WebSocket", "cozmio.net"],
      pipeline: ["Screen Capture & OCR", "Screen Memory", "Recall Agent", "Memory Curator", "ESP32-S3 Pebble"],
      metrics: ["CCTV AI+ Round 26 Finalist", "WAIC FT OPC South China #13", "AGI Builder 2026"],
      star: {
        s: "Desktop AI assistants rely on manual copy-paste prompts and lose cross-app context over time.",
        t: "Lead the design and implementation of a local-first proactive desktop Agent OS paired with tactile hardware.",
        a: "Designed the Screen Memory → Recall Agent → Memory Curator pipeline, launched cozmio.net & workspace UI, and integrated ESP32-S3 Pebble.",
        r: "Delivered a full software-hardware prototype; selected for CCTV Winning in AI+ Round 26, WAIC #13, and AGI Builder 2026.",
      },
      media: sharedMedia.cozmio,
      links: [
        { label: "cozmio.net", href: "https://cozmio.net/" },
        { label: "GitHub (cozmio)", href: "https://github.com/147qaz258-ead/cozmio" },
      ],
    },
    {
      id: "PRJ-02",
      slug: "wedding-robot",
      title: "Robot Officiant / Wedding Ceremony Robot",
      subtitle: "Galbot G1 Embodied Humanoid Live Ceremony System",
      categories: ["embodied"],
      agent: "hw",
      timeline: "JUNCTION CHINA 2026",
      role: "Core Developer / Choreography & SDK Integration",
      badge: "JUNCTION CHINA 2026 Embodied AI Champion",
      badgeColor: visualTokens.agentHw,
      summary: "Choreographed 55 dialogue nodes, 12 gestures, and 4 bell-ringing sequences on Galbot G1 SDK 1.10.0, coordinating vision, voice, dual arms, and grippers with zero live errors.",
      tech: ["Galbot G1 SDK 1.10.0", "Vision", "Voice Interaction", "Arm Planning", "2-Finger Gripper", "SOP"],
      pipeline: ["Guest Vision ID", "55 Dialogue Nodes", "12 Motion Nodes", "4 Bell Sequences", "Live Gripper Ringing"],
      metrics: ["Embodied AI Track Champion", "55 Dialogue / 12 Gestures / 4 Bell Seq", "Zero-error Live Finals"],
      star: {
        s: "Delivering a reliable, emotionally resonant embodied application on real humanoid hardware within strict hackathon time limits.",
        t: "Design the ceremony SOP, stage blocking, and full Galbot G1 SDK motion-speech integration.",
        a: "Orchestrated vision perception, speech timing, dual-arm trajectories, and 2-finger gripper bell grasping via SDK 1.10.0.",
        r: "Completed a flawless live finals demo and won 1st place in the JUNCTION CHINA 2026 Embodied AI track.",
      },
      media: [],
      links: [],
    },
    {
      id: "PRJ-03",
      slug: "touchsight-tactile-vision",
      title: "TouchSight Tactile-Vision Graphic Display (2000+ Pins)",
      subtitle: "High-Density Mechanical Tactile Array & Image-to-Touch System",
      categories: ["embodied", "visual"],
      agent: "hw",
      timeline: "2026",
      role: "Hardware & Mechanical Lead (Team of 4)",
      badge: "Insta360 Bold Maker · Tmall AI Hackathon",
      badgeColor: visualTokens.agentPlc,
      summary: "Designed a 2000+ mechanical pin array with shared actuation via iterative CAD & 3D printing; built Image → Vision Model → Binary Matrix → Device pipeline on RDK X5 & ESP32-S3.",
      tech: ["CAD", "3D Printing", "RDK X5", "ESP32-S3", "Vision Model", "Web Raster Preview"],
      pipeline: ["Image Input", "Vision Model", "Binary Matrix", "Web Preview", "RDK X5 + ESP32-S3 → 2000+ Pins"],
      metrics: ["2000+ Mechanical Pins", "Shared Low-Cost Actuation", "Insta360 & Tmall Finalist"],
      star: {
        s: "Visually impaired users lack affordable spatial graphic displays beyond linear Braille text.",
        t: "Architect a 2000+ mechanical tactile matrix under tight cost/volume constraints and connect it to vision inference.",
        a: "Iterated CAD latching/resetting pin mechanisms and built a bench prototype with an articulated arm on RDK X5 + ESP32-S3.",
        r: "Validated the physical tactile bench prototype and advanced in Insta360 Bold Maker 2026 and Tmall AI Hackathon.",
      },
      media: sharedMedia.touchSight,
      links: [{ label: "GitHub (insta360-hackathon)", href: "https://github.com/147qaz258-ead/insta360-hackathon" }],
    },
    {
      id: "PRJ-04",
      slug: "siemens-plc-agent",
      title: "Siemens PLC AI Agent",
      subtitle: "Automated SCL Code Generation, TIA Portal Compile Check & Self-Repair",
      categories: ["industrial", "agent"],
      agent: "plc",
      timeline: "2025.11—2026.04",
      role: "Independent R&D",
      badge: "95% Compile Pass Rate across 20 Industrial Tasks (19/20)",
      badgeColor: visualTokens.agentPlc,
      summary: "Structured I/O, State, Interlock, Action, and Fault objects for Python + Siemens SCL + TIA Portal; passed 16/20 on first pass and 19/20 (95%) after automated self-repair.",
      tech: ["Python", "Siemens SCL", "TIA Portal", "PLC", "Agent Workflow", "Compile Verification"],
      pipeline: ["NL Control Spec", "5-Object Modeling", "Siemens SCL Gen", "TIA Portal Compile", "Self-Repair (95%)"],
      metrics: ["16/20 First-Pass Compile", "19/20 (95%) After Self-Repair", "Interlock Safety Modeling"],
      star: {
        s: "Industrial PLC programming and interlock verification are manual, while unconstrained LLM code introduces syntax and safety bugs.",
        t: "Build a reliable natural-language-to-TIA-Portal SCL compilation and self-correction loop.",
        a: "Modeled 5 industrial control primitives and automated TIA Portal compile diagnostics and iterative repair across 20 tasks.",
        r: "Reached a 95% final compilation pass rate (19/20 industrial control benchmarks).",
      },
      media: [],
      links: [{ label: "GitHub (plc-ai-agent)", href: "https://github.com/147qaz258-ead/plc-ai-agent" }],
    },
    {
      id: "PRJ-05",
      slug: "physical-link",
      title: "PhysicalLink | AI-Native Hardware Layer",
      subtitle: "Unified Device Context & Physical-Outcome Acceptance Layer",
      categories: ["industrial", "embodied", "agent"],
      agent: "arch",
      timeline: "2025.12—2026.05",
      role: "Independent R&D",
      badge: "5-Dim Device Model · 5 Core Primitives · Physical Outcome Check",
      badgeColor: visualTokens.agentArch,
      summary: "Designed an Agent—Host—Device architecture with Identity/Capability/State/Constraint/Action modeling and 5 primitives, judged by observable physical outcomes rather than software return codes.",
      tech: ["ESP32-S3", "MCP / Protocol", "Python", "TypeScript", "UART / I2C / SPI / BLE"],
      pipeline: ["AI Agent", "Host Abstraction", "5-Dim Device Model", "5 Core Primitives", "Physical Outcome Check"],
      metrics: ["Agent—Host—Device Decoupling", "5-Dim Model + 5 Primitives", "Explicit Research Boundaries"],
      star: {
        s: "Software success codes often mask physical hardware inaction when general AI lacks board-level context and constraints.",
        t: "Define an explicit device context model and physical-outcome acceptance principle for AI hardware participation.",
        a: "Specified discover/describe/observe/execute/feedback primitives and validated multi-peripheral discovery on ESP32-S3.",
        r: "Established the architectural thesis and boundary definitions (concept visuals separated from device evidence).",
      },
      media: sharedMedia.physicalLink,
      links: [],
    },
    {
      id: "PRJ-06",
      slug: "ai-native-hardware-workspace",
      title: "AI-Native Hardware Workspace",
      subtitle: "Auditable Circuit Authoring with React Flow, tscircuit & SQLite Runtime",
      categories: ["agent", "industrial"],
      agent: "arch",
      timeline: "2026",
      role: "Solo Builder (UI, Runtime & Verification Harness)",
      badge: "31/31 Deterministic Runtime Assertions Passed",
      badgeColor: visualTokens.agentArch,
      summary: "Canvas-centered hardware Agent IDE projecting requirements into catalog-verified modules, typed patches, SQLite session recovery, and exportable tscircuit artifacts.",
      tech: ["React 19", "TypeScript", "Vite", "React Flow", "tscircuit", "SQLite"],
      pipeline: ["Requirements", "Catalog Verification", "Typed Graph Patches", "React Flow + tscircuit", "Versioned Build Export"],
      metrics: ["31/31 Runtime Harness Assertions", "Catalog-Backed Anti-Hallucination", "Auditable Patch Rejection"],
      star: {
        s: "Chat-only hardware demos generate un-auditable circuit edits without part verification or rollback.",
        t: "Build a canvas IDE where every Agent edit is a typed, catalog-checked, versioned artifact.",
        a: "Built the React 19 + React Flow + tscircuit frontend and SQLite-backed runtime API; verified 6 runtime dimensions across 31 assertions.",
        r: "Demonstrable workspace & runtime prototype; explicitly notes physical board output remains the next verification step.",
      },
      media: sharedMedia.hardwareWorkspace,
      links: [],
    },
    {
      id: "PRJ-07",
      slug: "bci-dexterous-hand",
      title: "BCI × Dexterous Hand & Whale-01 Bipedal Robot",
      subtitle: "514Hz EEG-to-LinkerHand O6 Timing Trace & 33 STL Bipedal Archive",
      categories: ["embodied"],
      agent: "hw",
      timeline: "2025—2026",
      role: "Hardware, Embedded Bridge & Mechanical Lead",
      badge: "31,685 Valid EEG Packets @ 514Hz · 33 STL / 9× 3MF",
      badgeColor: visualTokens.agentHw,
      summary: "Measured real MindLink EEG → .NET RFCOMM → Python → LinkerHand O6 latency across a 51.95s debug trace; also engineered Whale-01 3DOF/leg bipedal mechanics (33 STL, 47 parts, 9× 3MF).",
      tech: ["Python", ".NET RFCOMM", "LinkerHand O6 SDK", "EEG", "CAD", "33 STL / 9× 3MF"],
      pipeline: ["MindLink EEG (514Hz)", "Quality & Dwell Gate", "LinkerHand O6 Move", "Whale-01: 3DOF × 6 Servo"],
      metrics: ["31,685 Valid Packets / 0 Invalid", "201ms Cmd → 1,977ms Pose Trace", "33 STL / 47 Parts / 9× 3MF"],
      star: {
        s: "Consumer EEG signals are noisy and lack tactile closure without sensors; desktop bipeds require printable structural rigidity.",
        t: "Capture timestamped signal-to-motion telemetry on real hardware and archive a manufacturable bipedal frame.",
        a: "Logged 60s calibration and 51.95s closed-trace runs (transparently recording missing tactile sensors & 95 reconnects); designed Whale-01 load paths.",
        r: "Produced bench telemetry records, hardware setup evidence, and a complete printable bipedal CAD archive.",
      },
      media: sharedMedia.bciHand,
      links: [],
    },
    {
      id: "PRJ-08",
      slug: "warehouse-digital-employee",
      title: "Warehouse Operations Digital Employee",
      subtitle: "OR-Tools CP-SAT Rescheduling × ERPNext & Feishu Workflow (ITEC 2026)",
      categories: ["industrial", "agent"],
      agent: "plc",
      timeline: "ITEC 2026",
      role: "Project Lead / AI Agent & Backend",
      badge: "ITEC 2026 OPC Track B Live Finals",
      badgeColor: visualTokens.agentArch,
      summary: "Unified Shipment/Appointment/Task/Exception state machine on FastAPI + PostgreSQL + Redis + Celery, using OR-Tools CP-SAT for dynamic rescheduling and ERPNext + Feishu audit closure.",
      tech: ["FastAPI", "PostgreSQL", "Redis", "Celery", "OR-Tools CP-SAT", "ERPNext", "Feishu"],
      pipeline: ["State Machine Objects", "FastAPI + PG + Redis + Celery", "OR-Tools CP-SAT Solver", "ERPNext & Feishu Audit"],
      metrics: ["ITEC 2026 OPC Track B Finals", "OR-Tools CP-SAT Rescheduling", "ERPNext + Feishu Integration"],
      star: {
        s: "Warehouse operations suffer from dock time-window conflicts, resource contention, and disconnected ERP/approval tools.",
        t: "Build a constraint-solving digital employee linking optimization solvers directly to enterprise workflows.",
        a: "Implemented unified operational state objects, CP-SAT rescheduling under exceptions, and Feishu/ERPNext integration.",
        r: "Completed end-to-end exception rescheduling demos and reached the ITEC 2026 OPC Track B finals.",
      },
      media: sharedMedia.warehouseItec,
      links: [],
    },
    {
      id: "PRJ-09",
      slug: "capsule-surface-inspection",
      title: "Capsule Surface Inspection (CV × Edge HW)",
      subtitle: "Fixed Optical Bench × Embedded Controller × Operator Review UI",
      categories: ["embodied", "visual"],
      agent: "hw",
      timeline: "2026",
      role: "Bench Rig, CV Pipeline & Operator UI",
      badge: "Public Hackathon Live Table Demo",
      badgeColor: visualTokens.agentHw,
      summary: "Combined a fixed camera-and-lighting inspection rig, embedded controller, and explainable operator review dashboard presented live at a public hackathon.",
      tech: ["Computer Vision", "Embedded Control", "Optical Bench", "Operator Review UI"],
      pipeline: ["Fixed Lighting Capture", "Surface Defect CV", "Traceable Image Log", "Operator Review Panel"],
      metrics: ["Live Bench + Embedded + UI Demo", "Public Hackathon Showcase", "Explainable Defect Framing"],
      star: {
        s: "Subtle capsule surface defects fail under shifting ambient light, and operators need visual proof rather than opaque pass/fail LEDs.",
        t: "Unify camera jig, embedded control, and operator inspection UI on one inspectable demo table.",
        a: "Fixed illumination geometry and paired live CV detections with saved crop evidence in the review app.",
        r: "Demonstrated live at the hackathon with 4 documented bench & UI captures.",
      },
      media: sharedMedia.capsuleInspection,
      links: [{ label: "GitHub (capsule-defect-detection)", href: "https://github.com/147qaz258-ead/capsule-defect-detection" }],
    },
    {
      id: "PRJ-10",
      slug: "turbo-editor",
      title: "HarmonyOS NEXT Native App Matrix",
      subtitle: "Turbo Editor Next & 4 Independent ArkTS Native Applications",
      categories: ["industrial"],
      agent: "ux",
      timeline: "2025—2026",
      role: "Product Design & Solo Developer",
      badge: "4 Apps Delivered · 1 Shipped on Huawei AppGallery",
      badgeColor: visualTokens.agentUx,
      summary: "Built 4 native HarmonyOS NEXT apps in ArkTS/ArkUI (including Turbo Editor Next supporting 50+ languages, AI prompt gallery, and Ebbinghaus flashcards), tested on real devices.",
      tech: ["ArkTS", "ArkUI", "HarmonyOS NEXT", "UI / UX", "Device Testing", "AppGallery"],
      pipeline: ["Project-First Mobile IA", "ArkTS / ArkUI Build", "Real-Device Testing", "Huawei AppGallery Release"],
      metrics: ["4 Native Apps Shipped", "1 Live on Huawei AppGallery", "50+ Languages Supported"],
      star: {
        s: "Early HarmonyOS NEXT lacked developer-grade mobile editors and efficient mobile learning tools.",
        t: "Redesign desktop editor workflows for 6-inch touchscreens and deliver production ArkTS apps.",
        a: "Built a project-first navigation model in ArkUI for Turbo Editor Next alongside prompt and flashcard apps.",
        r: "Completed all 4 native apps with real-device captures and shipped 1 to Huawei AppGallery.",
      },
      media: sharedMedia.harmonyOs,
      links: [{ label: "GitHub (turbo-editor)", href: "https://github.com/147qaz258-ead/turbo-editor" }],
    },
    {
      id: "PRJ-11",
      slug: "youyuan-jingmeng",
      title: "Youyuan Jingmeng — Interactive Game Study",
      subtitle: "Blender Architectural Sightlines × Browser-Playable Build",
      categories: ["visual"],
      agent: "ux",
      timeline: "2026",
      role: "Environment Blocking, Lighting & Playable Build",
      badge: "Blender Spatial Blocking + Browser-Playable Build",
      badgeColor: visualTokens.agentUx,
      summary: "Explored Chinese garden sightlines—concealment and corner reveals—through eye-level Blender level blocking and a browser-playable build.",
      tech: ["Blender", "Spatial Sightlines", "Level Blocking", "Browser Playable Build"],
      pipeline: ["Sightline Choreography", "Blender Blocking & Light", "Browser Playable Port", "Eye-Level Review"],
      metrics: ["Blender + Runtime Dual Captures", "Eye-Level Composition", "5 Documented Scene Views"],
      star: {
        s: "Static beauty renders often break down when walked through at player eye level.",
        t: "Keep architectural blocking and playable browser verification tightly coupled.",
        a: "Built connected courtyard spaces in Blender and adjusted wall corners directly inside the playable build.",
        r: "Documented both editor blocking and runtime gameplay across 5 captures.",
      },
      media: sharedMedia.youyuan,
      links: [],
    },
    {
      id: "PRJ-12",
      slug: "emotional-habitat",
      title: "Emotional Habitat — Conversational Companion",
      subtitle: "Persistent Context Chat App × Douyin AI Innovation Plan Booth",
      categories: ["agent", "visual"],
      agent: "owner",
      timeline: "2026",
      role: "Concept, Dialogue Memory & Booth Design",
      badge: "Douyin AI Innovation Plan Showcase",
      badgeColor: visualTokens.agentOwner,
      summary: "Designed a single-character mobile companion app with persistent memory context, presented live on real devices at the Douyin AI Innovation Plan event.",
      tech: ["Mobile Chat UI", "Persistent Memory", "Persona Design", "Exhibition Design"],
      pipeline: ["Persistent Context Recall", "Single-Persona Tone", "Mobile Device App", "Douyin AI Event Booth"],
      metrics: ["Douyin AI Event Showcase", "Cross-Session Context Continuity", "Live Device Demo"],
      star: {
        s: "Companion apps lose warmth the moment a character forgets prior sessions; event booths also need 10-second clarity.",
        t: "Place conversation memory ahead of persona prompts and design app + booth together.",
        a: "Built a focused cat companion mobile interface reading prior emotional context before responding.",
        r: "Showcased on live hardware at the Douyin AI Innovation Plan event.",
      },
      media: sharedMedia.emotionalHabitat,
      links: [],
    },
    {
      id: "PRJ-13",
      slug: "tripo-cgi-film",
      title: "Tripo Robot Character 30s CGI Film",
      subtitle: "Blender Character Rigging × 1080p 30-Second Rendered Sequence",
      categories: ["visual"],
      agent: "ux",
      timeline: "2026",
      role: "Rigging, Blocking & CGI Rendering",
      badge: "Digital CGI Experiment · Includes 30s Film Player",
      badgeColor: visualTokens.agentArch,
      summary: "Rebuilt character rigs around real 30-second shot blocking in Blender and rendered a 1920×1080 CGI robot film, explicitly labeled as digital CGI rather than physical hardware.",
      tech: ["Blender", "Character Rigging", "Shot Blocking", "CGI Rendering"],
      pipeline: ["Shot Blocking", "Rig Rebuild", "30s Timing", "1920×1080 Render"],
      metrics: ["30s 1080p Rendered Sequence", "Rig + Render Side-by-Side", "Explicit CGI Provenance"],
      star: {
        s: "Static pose rigs fail under continuous 30s motion, and CGI robot renders are often misread as physical hardware.",
        t: "Rebuild controllers for continuous motion and present rig alongside final film with honest CGI labeling.",
        a: "Timed shot blocking first in Blender, rebuilt motion controls, and rendered the 30s 1080p sequence.",
        r: "Delivered the 30-second CGI film playable directly inside the Spec Sheet.",
      },
      media: sharedMedia.tripoFilm,
      links: [],
    },
  ],
};

export const atlantisPortfolioByLocale: Record<Locale, AtlantisPortfolioCopy> = { zh, en };

export function getAtlantisPortfolio(locale: Locale): AtlantisPortfolioCopy {
  return atlantisPortfolioByLocale[locale];
}
