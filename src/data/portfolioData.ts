export const ASSET_BASE = 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora/';

export const PORTFOLIO_LINKS = {
  home: ASSET_BASE,
  jointPromotion: `${ASSET_BASE}projects/joint-promotion/`,
  videoTvc: `${ASSET_BASE}projects/video-tvc/`,
  productPlanning: `${ASSET_BASE}projects/product-planning/`,
  posters: `${ASSET_BASE}projects/ecommerce-collection/`,
  productDetails3d: `${ASSET_BASE}projects/product-details/`,
  brandWebsite: `${ASSET_BASE}projects/brand-website/`,
  marketingStrategy: `${ASSET_BASE}projects/marketing-strategy/`,
  ipMarketing: `${ASSET_BASE}projects/ip-marketing/`,
} as const;

export function assetUrl(relativePath: string): string {
  const encoded = relativePath
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
  return `${ASSET_BASE}${encoded}`;
}

export interface EvidenceLink {
  label: string;
  href: string;
}

export interface CapabilityPillar {
  id: string;
  index: string;
  jdRequirement: string;
  headline: string;
  statement: string;
  keyProof: string;
  caseAnchorId: string;
  evidenceLinks: EvidenceLink[];
}

export interface ProofMetric {
  value: string;
  label: string;
  source: string;
  proofLabel: string;
  proofUrl: string;
}

export interface VideoItem {
  id: string;
  title: string;
  brand: string;
  category: '品牌与明星 TVC' | '情感与创意短片' | '4K 产品影片';
  role: string;
  summary: string;
  cover: string;
  src: string;
  mobileSrc?: string;
  nativeWidth: number;
  resolutionLabel: string;
  isCompressedWebStream?: boolean;
  bilibiliBvid?: string;
  externalUrl?: string;
}

export interface CaseGalleryItem {
  src: string;
  preview?: string;
  caption: string;
  note?: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  categoryLine: string;
  title: string;
  subtitle: string;
  impactFigure: string;
  impactLabel: string;
  cover: string;
  layout: 'wide' | 'standard';
  insight: string;
  craft: string;
  execution: string;
  deliverables: string[];
  featuredVideoId?: string;
  extraVideoIds?: string[];
  portfolioProofUrl: string;
  portfolioProofLabel: string;
  secondaryProofUrl?: string;
  secondaryProofLabel?: string;
  gallery: CaseGalleryItem[];
  highlights: { label: string; detail: string }[];
}

export interface PosterItem {
  id: string;
  title: string;
  series: '小米安防' | '米家智能养宠' | '70mai 车载影像';
  product: string;
  src: string;
  thumb: string;
}

export interface WebsiteItem {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  preview: string;
}

export interface StrategySlide {
  id: string;
  stage: string;
  title: string;
  summary: string;
  src: string;
  preview: string;
}

export interface ReviewDecision {
  id: string;
  title: string;
  tag: string;
  productSignal: string;
  gtmSignal: string;
  action: string;
  reference: string;
}

export interface OperatingPhase {
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  deliverables: string[];
  riskControl: string;
  proofLabel: string;
  proofUrl: string;
}

export interface NarrativeLayer {
  id: string;
  tier: string;
  focus: string;
  audienceQuestion: string;
  strategy: string;
  proofAssets: string;
  channels: string;
  keyLine: string;
}

export interface FloraChapter {
  id: string;
  time: number;
  timeLabel: string;
  title: string;
  desc: string;
}

export interface AiPracticeNote {
  index: string;
  title: string;
  meta: string;
  body: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  period: string;
  company: string;
  role: string;
  tagline: string;
  summary: string;
  keywords: string[];
  responsibilities: { title: string; detail: string }[];
  outcomes: { metric: string; desc: string; proofLabel?: string; proofUrl?: string }[];
}

export const CANDIDATE_PROFILE = {
  name: '黄友情',
  englishName: 'Aurora',
  location: '中国 · 上海',
  phone: '15870621206',
  wechat: '15870621206',
  email: '2464686132@qq.com',
  portrait: assetUrl('images/aurora-portrait.jpg'),
  educationShort: '南昌大学（211）· 广告学',
  yearsShort: '8 年甲乙方品牌创意与内容实战',
};

export const HERO_METRICS: ProofMetric[] = [
  {
    value: '6,000万+',
    label: 'A810 联合宣发及影像合作产出 PV',
    source: '中关村在线联合宣发 · 陈荣辉摄影合作',
    proofLabel: '查看《A810项目》',
    proofUrl: PORTFOLIO_LINKS.productPlanning,
  },
  {
    value: '400万+',
    label: 'M800《云南色彩之旅》跨界专题复盘 PV',
    source: '70mai × 数字尾巴联合内容出品',
    proofLabel: '查看《云南色彩之旅》',
    proofUrl: PORTFOLIO_LINKS.jointPromotion,
  },
  {
    value: '11 款',
    label: '主导小米 / 米家 / 70mai S 级新品上市',
    source: '多款常居品类热卖榜第一 · 52 份核心策划案',
    proofLabel: '查看《GTM 策划》',
    proofUrl: PORTFOLIO_LINKS.productPlanning,
  },
  {
    value: '30+',
    label: '4A 广告期国民品牌 TVC 创意与执行',
    source: '顺丰同城 / 德业 / 联合利华 / 西门子等',
    proofLabel: '查看《视频 TVC》',
    proofUrl: PORTFOLIO_LINKS.videoTvc,
  },
];

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    id: 'fit-viral',
    index: '01',
    jdRequirement: '社会情绪与热点叙事 · 结果导向',
    headline: '把冷冰冰的产品力，转译为大众主动转发的情绪与审美内容',
    statement:
      '拒绝自嗨式参数灌输：在车载影像赛道切入“公路人文大片”社会情绪，联合摄影师陈荣辉、中关村在线与数字尾巴产出高审美跨界内容；在日常家庭场景中以《父女篇》《夫妻篇》等克制情感叙事打动泛大众。',
    keyProof: '代表成果：A810 联合宣发及合作超 6,000 万 PV · M800《云南色彩之旅》超 400 万 PV',
    caseAnchorId: 'joint-imaging-viral',
    evidenceLinks: [
      { label: '《联合宣发》全案', href: PORTFOLIO_LINKS.jointPromotion },
      { label: 'B站 1080p 原片', href: 'https://www.bilibili.com/video/BV1Lz421X7rk/' },
    ],
  },
  {
    id: 'fit-execution',
    index: '02',
    jdRequirement: '0–100 独立操盘 · 品效合一',
    headline: '红线排期与多方协同下，独立跑通从策略立项到热卖登顶的闭环',
    statement:
      '既能独立起草核心卖点与创意策划案，又能拉通小米产品项目组、综管、宣发、大市场部及外部导演/供应商；擅长用抖音 × 小红书「蓄水—预热—爆发」波次衔接公域种草与电商转化。',
    keyProof: '代表交付：1.3× 预算同期交付门铃双子星并提前 1 个月抢跑 · 11 款 S 级新品多款居品类第一',
    caseAnchorId: 'launch-0-to-100',
    evidenceLinks: [
      { label: '《GTM 产品策划》', href: PORTFOLIO_LINKS.productPlanning },
      { label: '《电商详情 3D》展台', href: PORTFOLIO_LINKS.productDetails3d },
    ],
  },
  {
    id: 'fit-craft',
    index: '03',
    jdRequirement: '高水准内容审美 · 拒绝行活',
    headline: '4A 影视工业训练 + 大厂规范把关，对每一帧画面与文案守住底线',
    statement:
      '拥有顺动 4A 广告 30+ 明星/国民品牌 TVC 竞标与跟组制片背景，叠加七十迈 16+ 长视频、1,000+ 视觉物料及官方社媒矩阵内容审核经验，能在高压周期内兼顾传播网感与电影级视觉质感。',
    keyProof: '代表出品：顺丰同城苏炳添 15s · 德业海清 TVC · X200《特工篇》· 103 张精选海报',
    caseAnchorId: 'social-emotion-tvc',
    evidenceLinks: [
      { label: '《影视 TVC》展映', href: PORTFOLIO_LINKS.videoTvc },
      { label: '103 张平面海报库', href: PORTFOLIO_LINKS.posters },
    ],
  },
  {
    id: 'fit-methodology',
    index: '04',
    jdRequirement: '数据复盘迭代 · 前沿 AI 敏锐度',
    headline: '以数据复盘持续迭代策略，并用品牌 IP、官网与 AI 工作流放大复利',
    statement:
      '上线不是终点：通过 A810 六维交叉诊断定位“样片验证成本高、双录预期差、套餐总价模糊”等卡点持续迭代；同时从 0–1 建设「MaiX 迈克斯」IP 与 4K 影像官网，并在日常用 Claude / Gemini / Cursor 将创意直接跑成 FLORA 等可交互原型。',
    keyProof: '方法与实作：0–100 四阶段操盘 · 三端叙事转译 · A810 六维复盘 · FLORA 交互原型',
    caseAnchorId: 'brand-ip-platform',
    evidenceLinks: [
      { label: '《市场传播策略》', href: PORTFOLIO_LINKS.marketingStrategy },
      { label: '《MaiX IP 营销》', href: PORTFOLIO_LINKS.ipMarketing },
      { label: '《70mai 品牌官网》', href: PORTFOLIO_LINKS.brandWebsite },
    ],
  },
];

export const VIDEO_LIBRARY: VideoItem[] = [
  {
    id: 'yunnan',
    title: '70迈 M800《云南色彩之旅》',
    brand: '70mai × 数字尾巴',
    category: '品牌与明星 TVC',
    role: '专题创意策划 · 媒体联合统筹',
    summary: '跳出冷冰冰的参数罗列，用云南多地貌自然色彩实拍验证 4K 影像力，联动数字尾巴复盘贡献超 400 万 PV。',
    cover: assetUrl('projects/product-planning/m800-footage/yunnan-poster-1080.jpg'),
    src: assetUrl('projects/product-planning/m800-footage/yunnan-1080p.mp4'),
    mobileSrc: assetUrl('projects/video-tvc/curated/6.mp4'),
    nativeWidth: 1920,
    resolutionLabel: 'B站 1080p HD',
    bilibiliBvid: 'BV1Lz421X7rk',
    externalUrl: 'https://www.bilibili.com/video/BV1Lz421X7rk/',
  },
  {
    id: 'chenronghui',
    title: '70mai A810 × 摄影师陈荣辉',
    brand: '70mai A810',
    category: '品牌与明星 TVC',
    role: '影像大师合作策划 · 内容监制',
    summary: '引入专业摄影师视角讲述行车影像美学，配合《南疆行》长途路测，A810 联合宣发及合作累计产出超 6,000 万 PV。',
    cover: assetUrl('projects/video-tvc/curated/4-cover-1120.webp'),
    src: assetUrl('projects/product-planning/a810-marketing/a810-film.mp4'),
    mobileSrc: assetUrl('projects/product-planning/a810-marketing/a810-film.mobile.mp4'),
    nativeWidth: 1280,
    resolutionLabel: '720p Web 流',
    isCompressedWebStream: true,
  },
  {
    id: 'sf-sprint',
    title: '顺丰同城 × 苏炳添 15s TVC',
    brand: '顺丰同城',
    category: '品牌与明星 TVC',
    role: '4A 创意策划 · 脚本深化 · 拍摄协同',
    summary: '以“速度具象化”绑定国民短跑名将苏炳添，在 15 秒黄金传播节奏内完成品牌核心心智的极速破壁。',
    cover: assetUrl('projects/video-tvc/curated/sf-sprint-cover-1120.webp'),
    src: assetUrl('projects/video-tvc/curated/sf-sprint.mp4'),
    mobileSrc: assetUrl('projects/video-tvc/curated/sf-sprint.mobile.mp4'),
    nativeWidth: 1920,
    resolutionLabel: '1080p HD',
  },
  {
    id: 'deye-haiqing',
    title: '德业家电 × 海清 品牌 TVC',
    brand: '德业 Deye',
    category: '品牌与明星 TVC',
    role: '4A 创意提案 · 影视脚本 · 制片协同',
    summary: '围绕家庭生活真实湿度痛点，借国民演员海清的亲和力建立品牌信任感，完成从现场竞标到成片落地。',
    cover: assetUrl('projects/video-tvc/curated/deye-haiqing-cover-1120.webp'),
    src: assetUrl('projects/video-tvc/curated/deye-haiqing.mp4'),
    mobileSrc: assetUrl('projects/video-tvc/curated/deye-haiqing.mobile.mp4'),
    nativeWidth: 1280,
    resolutionLabel: '720p HD',
  },
  {
    id: 'm500-father',
    title: 'M500 品牌情感短片《父女篇》',
    brand: '70mai M500',
    category: '情感与创意短片',
    role: '情感洞察 · 创意脚本 · 制片把控',
    summary: '把行车记录仪从“事故取证工具”转译为“家庭旅途陪伴者”，用克制真实的父女情绪触发大众共鸣。',
    cover: assetUrl('projects/video-tvc/curated/7-cover-1120.webp'),
    src: assetUrl('projects/product-planning/m500-media/father-and-daughter.mp4'),
    mobileSrc: assetUrl('projects/product-planning/m500-media/father-and-daughter.mobile.mp4'),
    nativeWidth: 1280,
    resolutionLabel: '720p HD',
  },
  {
    id: 'm500-couple',
    title: 'M500 品牌情感短片《夫妻篇》',
    brand: '70mai M500',
    category: '情感与创意短片',
    role: '场景脚本 · 视听审美监制',
    summary: '切入日常通勤与旅途中的细腻亲密关系，以轻剧情化解硬件沟通门槛，提升社交端自然完播与分享意愿。',
    cover: assetUrl('projects/video-tvc/curated/8-cover-1120.webp'),
    src: assetUrl('projects/video-tvc/curated/8.mp4'),
    nativeWidth: 768,
    resolutionLabel: '432p Web 轻量流',
    isCompressedWebStream: true,
  },
  {
    id: 'x200-agent',
    title: 'X200 创意短片《特工篇》',
    brand: '70mai X200',
    category: '情感与创意短片',
    role: '反套路剧情策划 · 执行验收',
    summary: '用类型片“特工侦察”叙事呈现 360° 旋转云台卖点，打破车载硬件枯燥解说套路，强化视觉记忆点。',
    cover: assetUrl('projects/video-tvc/curated/10-cover-1120.webp'),
    src: assetUrl('projects/video-tvc/curated/10.mp4'),
    mobileSrc: assetUrl('projects/video-tvc/curated/10.mobile.mp4'),
    nativeWidth: 768,
    resolutionLabel: '384p Web 轻量流',
    isCompressedWebStream: true,
  },
  {
    id: 'x200-vision',
    title: 'X200 概念片《视界大开》',
    brand: '70mai X200',
    category: '情感与创意短片',
    role: '创意概念 · 节奏与质感把控',
    summary: '以强节奏镜头语言演绎旋转视野突破，服务发布会与社交短视频同步扩散。',
    cover: assetUrl('projects/video-tvc/curated/9-cover-1120.webp'),
    src: assetUrl('projects/video-tvc/curated/9.mp4'),
    mobileSrc: assetUrl('projects/video-tvc/curated/9.mobile.mp4'),
    nativeWidth: 768,
    resolutionLabel: '384p Web 轻量流',
    isCompressedWebStream: true,
  },
  {
    id: 'mijia-pet',
    title: '米家智能宠物饮水机 2 上市影片',
    brand: '米家 Mijia',
    category: '4K 产品影片',
    role: '上市创意策划 · 小米规范审核交付',
    summary: '结合养宠人洁净安心情绪，以清爽治愈的微距视听呈现产品升级，配合抖音/小红书种草上市。',
    cover: assetUrl('projects/video-tvc/curated/3-cover-1120.webp'),
    src: assetUrl('projects/video-tvc/curated/3.mp4'),
    mobileSrc: assetUrl('projects/video-tvc/curated/3.mobile.mp4'),
    nativeWidth: 768,
    resolutionLabel: '432p Web 轻量流',
    isCompressedWebStream: true,
  },
  {
    id: 'a810-parking',
    title: 'A810 Plus 停车安防场景片',
    brand: '70mai A810 Plus',
    category: '4K 产品影片',
    role: '痛点脚本 · 夜间画质实拍监制',
    summary: '聚焦暗光停车剐蹭焦虑，用高辨识度夜视实拍直接交付“看得清车牌”的确定性价值。',
    cover: assetUrl('projects/video-tvc/curated/1-cover-1120.webp'),
    src: assetUrl('projects/product-planning/A810-Plus-TVC-1080p.mp4'),
    mobileSrc: assetUrl('projects/product-planning/A810-Plus-TVC-1080p.mobile.mp4'),
    nativeWidth: 1280,
    resolutionLabel: '720p HD',
  },
  {
    id: 'x800-4k',
    title: 'X800 超级 4K 影像宣传片',
    brand: '70mai X800',
    category: '4K 产品影片',
    role: '卖点转译 · 视效监制',
    summary: '将传感器与高帧率 4K 规格视觉化转译为光影沉浸体验，支撑旗舰机型高端心智站位。',
    cover: assetUrl('projects/video-tvc/curated/14-cover-1120.webp'),
    src: assetUrl('projects/product-planning/x800-marketing/super-4k.mp4'),
    mobileSrc: assetUrl('projects/product-planning/x800-marketing/super-4k.mobile.mp4'),
    nativeWidth: 1280,
    resolutionLabel: '960p Web 流',
    isCompressedWebStream: true,
  },
  {
    id: 'maix-ip',
    title: 'MaiX 迈克斯 品牌 IP 动画短片',
    brand: '70mai Brand IP',
    category: '情感与创意短片',
    role: 'IP 设定策划 · 品牌动画监制',
    summary: '以调皮机智的星际小熊 MaiX 承载 70mai 品牌人格，串联产品发布、社群互动与线下快闪记忆。',
    cover: assetUrl('projects/ip-marketing/video-poster.webp'),
    src: assetUrl('projects/ip-marketing/maix.mp4'),
    mobileSrc: assetUrl('projects/ip-marketing/maix.mobile.mp4'),
    nativeWidth: 1920,
    resolutionLabel: '1080p HD',
  },
];

export const FEATURED_CASES: CaseStudy[] = [
  {
    id: 'joint-imaging-viral',
    index: '01',
    categoryLine: '千万级内容破圈 · 跨界影像联合宣发 · 70mai × 中关村在线 × 数字尾巴',
    title: '把硬件参数做成大众爱看的公路影像：《南疆行》与《云南色彩之旅》',
    subtitle: '跳出传统 3C 参数自嗨，联合摄影大师陈荣辉、国家地理及影像艺术博览会资源，以“真实公路风光 + 专业影像叙事”完成品牌高端心智破圈。',
    impactFigure: '6,400万+ PV',
    impactLabel: '联合宣发及合作累计曝光（A810 6,000万+ / M800 400万+）',
    cover: './assets/yunnan-journey-clean.jpg',
    layout: 'wide',
    insight: '行车记录仪行业长期陷入“堆芯片参数”的同质化行活，用户无感且不愿转发。反观社交平台对“川藏/南疆/云南公路大片”和摄影美学有极强天然情绪共鸣，将设备转化为“公路随行 4K 创作工具”是天然的破圈钩子。',
    craft: '拒绝粗糙硬广植入：联合摄影师陈荣辉定调艺术审美，对接影像上海艺术博览会与国家地理探讨 4K 实拍展陈；输出城市夜景、红土地、峡谷山路、日落缩时四类无修路测原片，让内容本身具备收藏与传播审美。',
    execution: '从 0–100 统筹媒体共创、实地路测拍摄、大师访谈短片、社媒话题分发与电商详情页转化承接，实现“口碑内容种草—搜索验证—销量拉动”闭环。',
    deliverables: ['专题内容策划', '摄影大师与艺术展资源洽谈', '长途实测影像监制', '双媒体联合宣发复盘'],
    featuredVideoId: 'yunnan',
    extraVideoIds: ['chenronghui'],
    portfolioProofUrl: PORTFOLIO_LINKS.jointPromotion,
    portfolioProofLabel: '《联合宣发》原页',
    secondaryProofUrl: 'https://www.bilibili.com/video/BV1Lz421X7rk/',
    secondaryProofLabel: 'B站 1080p 原片',
    highlights: [
      { label: 'A810 × 摄影大师与《南疆行》', detail: '联合中关村在线开展长途路测并合作摄影师陈荣辉，A810 联合宣发及合作累计产出超 6,000 万 PV。' },
      { label: 'M800 × 数字尾巴《云南色彩之旅》', detail: '以云南地貌色彩实拍直证 4K 表现力，据项目复盘贡献超 400 万 PV。' },
      { label: '高水准文化资源背书', detail: '同步推进影像上海艺术博览会与国家地理资源洽谈，抬升品牌美学天花板。' },
    ],
    gallery: [
      {
        src: assetUrl('projects/joint-promotion/a810-photography.jpg'),
        preview: assetUrl('projects/joint-promotion/a810-photography.preview.webp'),
        caption: 'A810 摄影项目与中关村在线《南疆行》',
        note: 'A810 联合宣发及合作累计产出超 6,000 万 PV',
      },
      {
        src: assetUrl('projects/joint-promotion/yunnan-journey.jpg'),
        preview: assetUrl('projects/joint-promotion/yunnan-journey.preview.webp'),
        caption: 'M800 × 数字尾巴《云南色彩之旅》',
        note: '项目复盘贡献超 400 万 PV',
      },
      {
        src: assetUrl('projects/joint-promotion/photo-fair-footage.jpg'),
        preview: assetUrl('projects/joint-promotion/photo-fair-footage.preview.webp'),
        caption: '影像展陈参考 · A810 实拍样张',
        note: '探索 4K 实拍艺术化展陈',
      },
      {
        src: assetUrl('projects/joint-promotion/photo-fair-poster.jpg'),
        preview: assetUrl('projects/joint-promotion/photo-fair-poster.preview.webp'),
        caption: '影像上海艺术博览会 · 活动资源对接物料',
      },
      {
        src: assetUrl('projects/product-planning/m800-footage/red-earth.jpg'),
        caption: 'M800 云南红土地 4K 路测实拍原片',
      },
      {
        src: assetUrl('projects/product-planning/m800-footage/sunset.jpg'),
        caption: 'M800 日落缩时实拍样张',
      },
    ],
  },
  {
    id: 'social-emotion-tvc',
    index: '02',
    categoryLine: '社会情绪捕捉 · 4A 国民级 TVC 与品牌情感短片 · 顺丰 / 德业 / 70mai',
    title: '以真实社会情绪驱动国民级传播：从明星 15s TVC 到家庭情感短片',
    subtitle: '横跨 4A 广告公司与甲方品牌实战，既能驾驭苏炳添、海清等国民级明星 15 秒强记忆 TVC，也能在 M500《父女篇》、X200《特工篇》中用情绪和类型片打破科技冷感。',
    impactFigure: '30+ 影视项目',
    impactLabel: '涵盖 4A 明星竞标片与 16+ 条品牌长短视频',
    cover: assetUrl('projects/video-tvc/curated/sf-sprint-cover-1120.webp'),
    layout: 'wide',
    insight: '好传播从来不是自说自话。无论是大众对“极速直达”的直觉崇拜（顺丰同城 × 苏炳添）、中国式家庭含蓄深沉的守护（M500《父女篇》），还是年轻人对趣味悬疑的反套路偏好（X200《特工篇》），本质都是找准情绪的最大公约数。',
    craft: '深谙影视工业标准与画面把控：亲自把关创意提案、分镜脚本、台词节奏、导演风格匹配与后期成片验收，坚决拒绝套模板的“功能清单式行活”。',
    execution: '在顺动国际传媒与凡拓数创阶段完成 30+ 品牌 TVC/宣传片从竞标中标到跟组交付；在七十迈阶段主导 16+ 条品牌长短视频全链路制片统筹。',
    deliverables: ['创意提案与竞标策略', 'TVC / 剧情脚本撰写', '导演与制片团队把控', '多版本社交传播切片'],
    featuredVideoId: 'sf-sprint',
    extraVideoIds: ['m500-father', 'deye-haiqing', 'x200-agent'],
    portfolioProofUrl: PORTFOLIO_LINKS.videoTvc,
    portfolioProofLabel: '《视频 TVC》全集',
    highlights: [
      { label: '顺丰同城 × 苏炳添 15s TVC', detail: '用极简视听和国民体育热点人物，在 15 秒内打出“快”的绝对心智。' },
      { label: '德业 × 海清 / 联合利华 / 西门子', detail: '服务国民快消、家电与医疗大客户，历练高标准提案竞标与片场统筹力。' },
      { label: 'M500《父女篇》& X200《特工篇》', detail: '分别用温暖中国家庭叙事与类型片喜剧，让冷硬智能硬件具备社交分享欲。' },
    ],
    gallery: [
      {
        src: assetUrl('projects/video-tvc/curated/sf-sprint-cover-1120.webp'),
        caption: '顺丰同城 × 苏炳添 15s TVC 剧照',
        note: '4A 创意策划与脚本深化',
      },
      {
        src: assetUrl('projects/video-tvc/curated/deye-haiqing-cover-1120.webp'),
        caption: '德业家电 × 海清 品牌 TVC 剧照',
        note: '中标提案至拍摄执行',
      },
      {
        src: assetUrl('projects/video-tvc/curated/7-cover-1120.webp'),
        caption: 'M500 情感短片《父女篇》剧照',
        note: '社会情绪洞察与品牌叙事',
      },
      {
        src: assetUrl('projects/video-tvc/curated/10-cover-1120.webp'),
        caption: 'X200 类型片短片《特工篇》剧照',
        note: '反套路硬件趣味短片',
      },
    ],
  },
  {
    id: 'launch-0-to-100',
    index: '03',
    categoryLine: '0–100 独立操盘 · 抖音 × 小红书联动 · 小米智能门铃 4/4Pro & 米家宠物饮水机 2',
    title: '品效合一的极限落地：1.3 倍预算双子星抢跑与双端社媒种草闭环',
    subtitle: '面对上市档期骤然提前 1 个月、双产品并行且额外协同包材的红线压力，完成错位定价叙事、抖音 × 小红书「蓄水-预热-爆发」波次排布，助力多款新品登顶品类热卖榜第一。',
    impactFigure: '品类 TOP 1',
    impactLabel: '1.3× 预算同期交付双品 · 排期前移 1 个月零事故落地',
    cover: assetUrl('projects/joint-promotion/social-roadmap.jpg'),
    layout: 'standard',
    insight: '聚焦 25–40 岁都市青年“独居安防焦虑”与“科学养宠省心诉求”，在小米生态规范内精准切割门铃 4（高性价比普及款）与 4 Pro（500 万双摄极客升级款），避免内部互搏。',
    craft: '拉通电商主图、高精 3D 详情长图、知乎对比长图、小红书多图文测评与抖音种草九宫格海报，保证从公域内容触达到商城落地页视觉高度一致。',
    execution: '对接小米产品项目组、综管部、宣发部及大市场部，前置注入专项视觉兜底包材生产；在米家宠物饮水机 2 上市期跑通抖音 × 小红书达人、官号与电商开售联动。',
    deliverables: ['双子星错位 GTM 策划', '抖音/小红书波次排期', '跨部门与供应商全链管控', '包材/视频/电商详情交付'],
    featuredVideoId: 'mijia-pet',
    portfolioProofUrl: PORTFOLIO_LINKS.productPlanning,
    portfolioProofLabel: '《GTM 产品策划》',
    secondaryProofUrl: PORTFOLIO_LINKS.productDetails3d,
    secondaryProofLabel: '《电商详情 3D》',
    highlights: [
      { label: '1.3 倍预算双品并行', detail: '用接近单品的成本同时完成门铃 4 与 4 Pro 差异化定位与全套物料交付。' },
      { label: '红线抢跑提前 1 个月', detail: '重排 5 周筹备—预热—众筹引爆甘特节奏，实现多部门零断点协同。' },
      { label: '抖音 × 小红书联动种草', detail: '以米家智能宠物饮水机 2 为样本，打通开售物料、达人种草、官号与销售承接。' },
    ],
    gallery: [
      {
        src: assetUrl('projects/joint-promotion/social-roadmap.jpg'),
        preview: assetUrl('projects/joint-promotion/social-roadmap.preview.webp'),
        caption: '小红书与抖音联合推广节奏（蓄水—预热—爆发）',
      },
      {
        src: assetUrl('projects/joint-promotion/pet-launch.jpg'),
        preview: assetUrl('projects/joint-promotion/pet-launch.preview.webp'),
        caption: '米家智能宠物饮水机 2 · 开售与传播复盘',
      },
      {
        src: assetUrl('projects/product-planning/doorbell-workflow.png'),
        preview: assetUrl('projects/product-planning/doorbell-workflow.browse.webp'),
        caption: '小米智能门铃 4/4Pro 研发至 GTM 全周期工作流',
      },
      {
        src: './assets/aistudio/image_dbec54cd.png',
        caption: '小米智能门铃 4 Pro 宣发主视觉',
      },
    ],
  },
  {
    id: 'brand-ip-platform',
    index: '04',
    categoryLine: '长期品牌资产沉淀 · IP「MaiX 迈克斯」与 70mai 国内 4K 影像官网',
    title: '从单次Campaign到长期品牌印记：星际小熊 IP 养成与首创 4K 影像内容平台',
    subtitle: '不仅做一次性的上市爆发，更主导搭建 70mai 品牌人格化 IP「MaiX 迈克斯」与国内品牌官网首个 4K 影像实拍阵地，让品牌在用户心中长出可持续复用的视觉与内容资产。',
    impactFigure: '0 → 1 品牌阵地',
    impactLabel: 'IP 角色资产体系 + 国内首个 4K 实拍影像平台',
    cover: assetUrl('projects/ip-marketing/character-story.webp'),
    layout: 'standard',
    insight: '科技品牌很容易陷入“只记住型号、记不住品牌”的困境。通过高亲和力角色人格化（MaiX）+ 可直接验证画质实力的官方内容阵地（4K 影像平台），双向构筑品牌的感性温度与专业壁垒。',
    craft: '建立 MaiX 角色世界观、标准设定、车载限定造型与动画短片统一规范；同步策划 70mai 国内官网视觉与内容信息架构，以沉浸暗调画廊呈现 M800/X200 真实行车画面。',
    execution: '推进“角色亮相 → 线下快闪/周边福利扩大触达 → 融入新品与社群文化”三阶段长线运营，并统筹公众号、微博、抖音等官方矩阵的内容审核与迭代。',
    deliverables: ['品牌 IP 世界观与三阶段运营案', 'IP 动画短片监制', '70mai 国内官网策划与开发协同', '首创 4K 影像内容栏目'],
    featuredVideoId: 'maix-ip',
    portfolioProofUrl: PORTFOLIO_LINKS.ipMarketing,
    portfolioProofLabel: '《MaiX IP 营销》',
    secondaryProofUrl: PORTFOLIO_LINKS.brandWebsite,
    secondaryProofLabel: '《70mai 品牌官网》',
    highlights: [
      { label: 'MaiX 三阶段运营路径', detail: '角色亮相（新品随行）→ 扩大触达（线下快闪/周边联名）→ 深化认知（社群文化延续）。' },
      { label: '首创 4K 影像内容平台', detail: '主导 70mai 国内官网建设，用真实无修行车影像把“画质力”变成可感知的公开资产。' },
      { label: '官号矩阵与 BGC 质量把控', detail: '统筹抖音、微博、公众号官方内容输出与内容安全一致性审核。' },
    ],
    gallery: [
      {
        src: assetUrl('projects/ip-marketing/character-story.webp'),
        preview: assetUrl('projects/ip-marketing/character-story.preview.webp'),
        caption: 'MaiX 迈克斯角色设定与品牌故事展开',
      },
      {
        src: assetUrl('projects/ip-marketing/animation-still.webp'),
        preview: assetUrl('projects/ip-marketing/animation-still.preview.webp'),
        caption: 'MaiX 品牌动画短片剧照',
      },
      {
        src: assetUrl('projects/ip-marketing/dashcam-edition.webp'),
        preview: assetUrl('projects/ip-marketing/dashcam-edition.preview.webp'),
        caption: 'MaiX 车载产品联名限定造型',
      },
      {
        src: assetUrl('projects/brand-website/images/x200-and-4k-gallery.webp'),
        preview: assetUrl('projects/brand-website/images/x200-and-4k-gallery.preview.webp'),
        caption: '70mai 国内官网 · X200 专题与首创 4K 影像平台',
      },
    ],
  },
];

export const POSTER_SHOWCASE: PosterItem[] = [
  {
    id: 'p1',
    title: '智能门铃 4 Pro · 双摄守护主视觉',
    series: '小米安防',
    product: '小米智能门铃 4 Pro',
    src: assetUrl('projects/poster-showcase/02-智能门铃-4-Pro.webp'),
    thumb: assetUrl('projects/poster-showcase/02-智能门铃-4-Pro.webp'),
  },
  {
    id: 'p2',
    title: '智能门铃 4 Pro · 暗光夜视表现',
    series: '小米安防',
    product: '小米智能门铃 4 Pro',
    src: assetUrl('projects/poster-showcase/03-智能门铃-4-Pro.webp'),
    thumb: assetUrl('projects/poster-showcase/03-智能门铃-4-Pro.webp'),
  },
  {
    id: 'p3',
    title: '智能门铃 4 Pro · 家庭场景沟通',
    series: '小米安防',
    product: '小米智能门铃 4 Pro',
    src: assetUrl('projects/poster-showcase/06-智能门铃-4-Pro.webp'),
    thumb: assetUrl('projects/poster-showcase/06-智能门铃-4-Pro.webp'),
  },
  {
    id: 'p4',
    title: '智能门铃 4 · 超清双摄日夜护家',
    series: '小米安防',
    product: '小米智能门铃 4',
    src: assetUrl('projects/poster-showcase/08-智能门铃-4.webp'),
    thumb: assetUrl('projects/poster-showcase/08-智能门铃-4.webp'),
  },
  {
    id: 'p5',
    title: '小米智能猫眼 2 · 门外动态一目了然',
    series: '小米安防',
    product: '小米智能猫眼 2',
    src: assetUrl('projects/poster-showcase/xiaomi-peephole-2-01.webp'),
    thumb: assetUrl('projects/poster-showcase/xiaomi-peephole-2-01-thumb.webp'),
  },
  {
    id: 'p6',
    title: '小米智能猫眼 2 · 工业美学细节',
    series: '小米安防',
    product: '小米智能猫眼 2',
    src: assetUrl('projects/poster-showcase/xiaomi-peephole-2-03.webp'),
    thumb: assetUrl('projects/poster-showcase/xiaomi-peephole-2-03-thumb.webp'),
  },
  {
    id: 'p7',
    title: '米家智能宠物饮水机 2 · 活水洁净场景',
    series: '米家智能养宠',
    product: '米家智能宠物饮水机 2',
    src: assetUrl('projects/poster-showcase/12-米家智能宠物饮水机-2.webp'),
    thumb: assetUrl('projects/poster-showcase/12-米家智能宠物饮水机-2.webp'),
  },
  {
    id: 'p8',
    title: '米家智能宠物饮水机 2 · 治愈生活质感',
    series: '米家智能养宠',
    product: '米家智能宠物饮水机 2',
    src: assetUrl('projects/poster-showcase/14-米家智能宠物饮水机-2.webp'),
    thumb: assetUrl('projects/poster-showcase/14-米家智能宠物饮水机-2.webp'),
  },
  {
    id: 'p9',
    title: '米家智能宠物饮水机 2 · 滤芯与静音卖点',
    series: '米家智能养宠',
    product: '米家智能宠物饮水机 2',
    src: assetUrl('projects/poster-showcase/16-米家智能宠物饮水机-2.webp'),
    thumb: assetUrl('projects/poster-showcase/16-米家智能宠物饮水机-2.webp'),
  },
  {
    id: 'p10',
    title: '米家智能宠物喂食器 2 · 可视化互动',
    series: '米家智能养宠',
    product: '米家智能宠物喂食器 2 可视版',
    src: assetUrl('projects/poster-showcase/mijia-feeder-2-01.webp'),
    thumb: assetUrl('projects/poster-showcase/mijia-feeder-2-01-thumb.webp'),
  },
  {
    id: 'p11',
    title: '米家智能宠物喂食器 2 · 安心守护日常',
    series: '米家智能养宠',
    product: '米家智能宠物喂食器 2 可视版',
    src: assetUrl('projects/poster-showcase/mijia-feeder-2-04.webp'),
    thumb: assetUrl('projects/poster-showcase/mijia-feeder-2-04-thumb.webp'),
  },
  {
    id: 'p12',
    title: '米家智能宠物喂食器 2 · 科学出粮视觉',
    series: '米家智能养宠',
    product: '米家智能宠物喂食器 2 可视版',
    src: assetUrl('projects/poster-showcase/mijia-feeder-2-10.webp'),
    thumb: assetUrl('projects/poster-showcase/mijia-feeder-2-10-thumb.webp'),
  },
  {
    id: 'p13',
    title: '70mai M800 · 4K 旗舰光影视觉',
    series: '70mai 车载影像',
    product: '70mai M800 行车记录仪',
    src: assetUrl('projects/poster-showcase/70mai-m800-01.webp'),
    thumb: assetUrl('projects/poster-showcase/70mai-m800-01-thumb.webp'),
  },
  {
    id: 'p14',
    title: '70mai M800 · 色彩与细节张力',
    series: '70mai 车载影像',
    product: '70mai M800 行车记录仪',
    src: assetUrl('projects/poster-showcase/70mai-m800-03.webp'),
    thumb: assetUrl('projects/poster-showcase/70mai-m800-03-thumb.webp'),
  },
  {
    id: 'p15',
    title: '70mai X200 · 360° 云台结构视觉',
    series: '70mai 车载影像',
    product: '70mai X200 行车记录仪',
    src: assetUrl('projects/poster-showcase/70mai-x200-03.webp'),
    thumb: assetUrl('projects/poster-showcase/70mai-x200-03-thumb.webp'),
  },
  {
    id: 'p16',
    title: '70mai X800 · 超级 4K 暗调质感',
    series: '70mai 车载影像',
    product: '70mai X800 行车记录仪',
    src: assetUrl('projects/poster-showcase/22-X800-行车记录仪.webp'),
    thumb: assetUrl('projects/poster-showcase/22-X800-行车记录仪.webp'),
  },
  {
    id: 'p17',
    title: '70mai A810 · 索尼 IMX678 旗舰海报',
    series: '70mai 车载影像',
    product: '70mai A810 行车记录仪',
    src: assetUrl('projects/poster-showcase/23-A810-行车记录仪.webp'),
    thumb: assetUrl('projects/poster-showcase/23-A810-行车记录仪.webp'),
  },
  {
    id: 'p18',
    title: '70mai A800SE · 海外版上市主视觉',
    series: '70mai 车载影像',
    product: '70mai A800SE（海外版）',
    src: assetUrl('projects/poster-showcase/70mai-a800se-01.webp'),
    thumb: assetUrl('projects/poster-showcase/70mai-a800se-01-thumb.webp'),
  },
];

export const WEBSITE_SHOWCASE: WebsiteItem[] = [
  {
    id: 'w1',
    title: '70mai 品牌首页与内容入口',
    subtitle: '主导国内官网信息架构重构，统筹品牌叙事、新品首发与内容矩阵分发。',
    src: assetUrl('projects/brand-website/images/homepage.webp'),
    preview: assetUrl('projects/brand-website/images/homepage.preview.webp'),
  },
  {
    id: 'w2',
    title: 'X200 产品专题与首创 4K 影像栏目',
    subtitle: '首创品牌 4K 影像内容平台，以真实无修路测视频承接高意向用户画质验证。',
    src: assetUrl('projects/brand-website/images/x200-and-4k-gallery.webp'),
    preview: assetUrl('projects/brand-website/images/x200-and-4k-gallery.preview.webp'),
  },
  {
    id: 'w3',
    title: 'M800 旗舰产品专题页',
    subtitle: '将 IMX 传感器、夜视算法与云南色彩之旅专题融合，提升高端机型转化效率。',
    src: assetUrl('projects/brand-website/images/m800.webp'),
    preview: assetUrl('projects/brand-website/images/m800.preview.webp'),
  },
];

export const A810_DECISIONS: ReviewDecision[] = [
  {
    id: 'd1',
    title: '影像定位被准确转述',
    tag: '协同',
    productSignal: '老用户集中点名夜视与明暗反差痛点，升级聚焦 IMX678 传感器与算法。',
    gtmSignal: '科技媒体把 IMX678 直接写进首发标题，品牌同步释出可供回看的实拍原片。',
    action: '固化“核心技术词 + 同场景动态实拍”组合拳，让媒体有记忆钩子、用户有实证依据。',
    reference: '品牌首发视频 · 首发报道',
  },
  {
    id: 'd2',
    title: '原片充足，判断成本还可再降',
    tag: '触达',
    productSignal: '披露 6,000 公里路测、13 项场景对比，深度核验素材储备扎实。',
    gtmSignal: '原片入口需跳转网盘，想 5 秒看懂夜间会车效果的用户面临流失阻力。',
    action: '在核心卖点旁直接嵌入高能短回放切片与拍摄条件标注，网盘原文件保留给极客深度核验。',
    reference: '品牌首发视频复盘',
  },
  {
    id: 'd3',
    title: '双录扩大覆盖，两路画质需透明说明',
    tag: '承诺',
    productSignal: '前摄 4K、后摄 1080P；海外实测提示后摄夜间色彩与对比度偏弱。',
    gtmSignal: '官网用事故回看解释双录价值，用户需要清楚前/后镜头各自的真实还原上限。',
    action: '展示同一事件的前后摄同屏原片，建立预期透明，降低售后落差与退货率。',
    reference: '70 迈国内产品页 · PCWorld 实测',
  },
  {
    id: 'd4',
    title: '首发价吸引关注，完整场景另有总价门槛',
    tag: '选购',
    productSignal: '后摄与停车监控线存在配件依赖，且涉及布线安装决策成本。',
    gtmSignal: '两次首发报道到手价分别为 848 元与 699 元，未对齐 SKU 易引起价格困惑。',
    action: '在套餐入口将“可实现场景 + 所需配件 + 安装总价”一屏写清，减少售前咨询流失。',
    reference: '4/25 首发报道 · 5/5 预售报道',
  },
];

export const A810_RESEARCH_SLIDES: StrategySlide[] = [
  {
    id: 'a1',
    stage: '用户与价格分层',
    title: '场景需求与价格容忍度洞察',
    summary: '拆解“谁在付溢价、真正买单的刚需 vs 伪需求”，避免营销资源错配。',
    src: assetUrl('projects/product-planning/a810-research/use-cases-and-pricing.webp'),
    preview: assetUrl('projects/product-planning/a810-research/use-cases-and-pricing.browse.webp'),
  },
  {
    id: 'a2',
    stage: '竞争格局诊断',
    title: '70 迈与核心竞品差异对标',
    summary: '对比盯盯拍（联网）、海康（安防）、360（AI），锁定 70mai 4K 影像主赛道。',
    src: assetUrl('projects/product-planning/a810-research/brand-comparison.webp'),
    preview: assetUrl('projects/product-planning/a810-research/brand-comparison.browse.webp'),
  },
  {
    id: 'a3',
    stage: '老客流失证伪',
    title: 'A800 存量用户痛点与升级意向',
    summary: '65% 受访老客愿升级，直指夜视与逆光表现；复盘提出需区分首购与换机人群。',
    src: assetUrl('projects/product-planning/a810-research/a800-customer-churn.webp'),
    preview: assetUrl('projects/product-planning/a810-research/a800-customer-churn.browse.webp'),
  },
  {
    id: 'a4',
    stage: '内容转化漏斗',
    title: '从媒体首发到电商成交的路径拆解',
    summary: '梳理先行指标（样片有效播放/商详访问）与滞后指标（净销量/毛利/退货率）独立验收。',
    src: assetUrl('projects/product-planning/a810-research/purchase-funnel.webp'),
    preview: assetUrl('projects/product-planning/a810-research/purchase-funnel.browse.webp'),
  },
  {
    id: 'a5',
    stage: '价值主张重构',
    title: 'A810 品牌定位与核心沟通话术',
    summary: '将传感器参数转化为“暗光下回看关键车牌细节”的可感知利益点。',
    src: assetUrl('projects/product-planning/a810-research/positioning-and-messaging.webp'),
    preview: assetUrl('projects/product-planning/a810-research/positioning-and-messaging.browse.webp'),
  },
  {
    id: 'a6',
    stage: '90 天推进节奏',
    title: '上市 90 天渠道与内容迭代排布',
    summary: '结合用户安装与回放反馈，持续迭代短视频与原片验证入口。',
    src: assetUrl('projects/product-planning/a810-research/90-day-rollout.webp'),
    preview: assetUrl('projects/product-planning/a810-research/90-day-rollout.browse.webp'),
  },
];

export const MARKETING_STRATEGY_SLIDES: StrategySlide[] = [
  {
    id: 's1',
    stage: '01 · 品牌定位与 CIS',
    title: '消费、渠道、生态三端定位与 CIS 校验',
    summary: '建立独立品牌认知，同时延续小米生态产研协同，设置月度复盘与半年度调研。',
    src: assetUrl('projects/marketing-strategy/brand-positioning.png'),
    preview: assetUrl('projects/marketing-strategy/brand-positioning.preview.webp'),
  },
  {
    id: 's2',
    stage: '02 · 全年脉冲式大事件',
    title: '四大季度品牌事件与线上线下触点',
    summary: '以季度大事件引爆声量，串联发布会、摄影季、粉丝季与冬季趣味出行主题。',
    src: assetUrl('projects/marketing-strategy/brand-events.png'),
    preview: assetUrl('projects/marketing-strategy/brand-events.preview.webp'),
  },
  {
    id: 's3',
    stage: '03 · 自媒体矩阵',
    title: '抖音 / 小红书 / 微博 / 公众号矩阵分层',
    summary: '围绕车载、储能与智能生活分阵地运营，平衡破圈种草、专业背书与私域沉淀。',
    src: assetUrl('projects/marketing-strategy/owned-media.png'),
    preview: assetUrl('projects/marketing-strategy/owned-media.preview.webp'),
  },
  {
    id: 's4',
    stage: '04 · 电商节点节奏',
    title: '17 场全年电商主题营销分级配资',
    summary: '按重要、次要、日常三档分配创意与投放资源，确保品效投入产出比。',
    src: assetUrl('projects/marketing-strategy/retail-calendar.png'),
    preview: assetUrl('projects/marketing-strategy/retail-calendar.preview.webp'),
  },
  {
    id: 's5',
    stage: '05 · 协同与十大品牌资产',
    title: '跨部门审校规范与长期品牌印记沉淀',
    summary: '用统一 Brief 模板、审校节点和数据复盘打通市场、设计与电商团队。',
    src: assetUrl('projects/marketing-strategy/workflow.png'),
    preview: assetUrl('projects/marketing-strategy/workflow.preview.webp'),
  },
  {
    id: 's6',
    stage: '06 · 策略复盘与风控',
    title: '核心战略亮点与落地产能风险研判',
    summary: '前置评估渠道过渡期与高频内容产能瓶颈，给出可执行的兜底预案。',
    src: assetUrl('projects/marketing-strategy/strategy-review.png'),
    preview: assetUrl('projects/marketing-strategy/strategy-review.preview.webp'),
  },
];

export const GTM_OPERATING_PHASES: OperatingPhase[] = [
  {
    index: 'Phase 01',
    title: '情绪洞察与市场研判',
    subtitle: '先找真情绪与真差价，再定传播方向',
    summary:
      '穿透行业同质化卖点与受众分层，结合用户调研、竞品格局拆解、价格带测算与海外评测交叉校验，锚定清晰且有情绪张力的破圈切口。',
    deliverables: [
      '竞品差异与社会情绪洞察诊断',
      '首购/换机客群分层与决策链拆解',
      '产品定位、价格锚点与卖点优先级对齐',
    ],
    riskControl: '前置证伪“伪需求”与参数自嗨，避免资源错配在用户无感的卖点上。',
    proofLabel: '查看《GTM 产品策划》',
    proofUrl: PORTFOLIO_LINKS.productPlanning,
  },
  {
    index: 'Phase 02',
    title: '创意转译与三端主张',
    subtitle: '把硬核能力翻译成让人想转发的内容',
    summary:
      '避免一套通稿打天下：以统一的产品关键信息指导文件（Key Message）为锚，面向大众情绪、行业渠道与专业极客定制分层叙事与高审美视觉主张。',
    deliverables: [
      '产品关键信息指导文件（Key Message）',
      '品牌战役核心创意、跨界话题与事件策划',
      'TVC 脚本、分镜调性与高水准视觉规范把控',
    ],
    riskControl: '守住「能演示 vs 能承诺」边界与审美底线，拒绝套模板的行业行活。',
    proofLabel: '查看《联合宣发》',
    proofUrl: PORTFOLIO_LINKS.jointPromotion,
  },
  {
    index: 'Phase 03',
    title: '全域节奏与并发攻坚',
    subtitle: '0–100 跨部门协同与红线排期交付',
    summary:
      '统筹产品、研发、设计、PR、电商及外部导演/摄影师/媒体资源，分阶段铺排蓄水、预热与爆发波次，在紧缩预算和突发抢跑排期下保证零断点交付。',
    deliverables: [
      'W1–W5 上市甘特节奏与 90 天迭代排布',
      '抖音 × 小红书达人、官号与电商开售联动',
      '多供应商制片调度、包材协同与质量验收',
    ],
    riskControl: '关键节点前置视觉兜底与审校机制，曾以 1.3× 预算提前 1 个月完成双品首发。',
    proofLabel: '查看《市场传播策略》',
    proofUrl: PORTFOLIO_LINKS.marketingStrategy,
  },
  {
    index: 'Phase 04',
    title: '效果归因与资产沉淀',
    subtitle: '对结果负责，让单次爆款变成长期复利',
    summary:
      '区分先行指标（样片有效播放、商详访问）与滞后指标（净销量、毛利、退货率）独立验收，诚实拆解信息缺口并沉淀品牌 IP、4K 内容阵地与可复用模板。',
    deliverables: [
      'A810 六维上市交叉复盘与优化清单',
      '可复用 Brief 模板、审校规范与品牌十大印记',
      '「MaiX 迈克斯」IP 与 70mai 4K 影像内容官网',
    ],
    riskControl: '不拿媒体转述声量替代销量归因，持续根据评论卡点与售后反馈迭代页面内容。',
    proofLabel: '查看《MaiX IP 营销》',
    proofUrl: PORTFOLIO_LINKS.ipMarketing,
  },
];

export const NARRATIVE_LAYERS: NarrativeLayer[] = [
  {
    id: 'mass',
    tier: '面向大众 · 情绪破圈',
    focus: '建立情感共鸣、社交话题与 3 秒记忆点',
    audienceQuestion: '这件事和我的真实生活、审美或安全感有什么关系？为什么值得看下去并转发？',
    strategy:
      '去参数化、强场景化：把 4K 暗光画质升维为「留住一路奔赴的光影与色彩」，借《云南色彩之旅》《南疆行》公路美学事件、M500《父女篇》家庭情绪与 MaiX 品牌 IP 激发大众自发扩散。',
    proofAssets: '电影级人文短片 + 云南/南疆极端地貌实拍视觉奇观 + 真实家庭与车主故事',
    channels: '抖音话题与短视频 · 小红书图文种草 · 品牌 TVC · 跨界文化媒体',
    keyLine: '「不只记录意外，更留住一路奔赴的光影与色彩。」',
  },
  {
    id: 'industry',
    tier: '面向行业与渠道 · 品牌溢价',
    focus: '强化品类标杆地位、专业信赖与确定性回报',
    audienceQuestion: '为什么这个品牌值得顶级资源合作、渠道主推与长期溢价信任？',
    strategy:
      '凸显品类领先与美学天花板：通过 CIS 品牌识别体系、摄影大师陈荣辉背书与影像上海艺术博览会展陈资源，为海内外渠道及合作方提供高端信任背书。',
    proofAssets: '品类热卖榜排名 + 摄影大师联名与艺术展陈 + 标准化国内/海外视觉物料包',
    channels: '影像上海艺博会等线下事件 · 科技财经媒体 · 官方品牌官网 · 渠道赋能物料',
    keyLine: '「以专业影像标准重塑品类天花板，把硬件参数升级为长期品牌资产。」',
  },
  {
    id: 'pro',
    tier: '面向极客与垂媒 · 硬核实证',
    focus: '提供透明基准、底层逻辑与无可挑剔的实测说服力',
    audienceQuestion: '底层传感器和算法究竟强在哪里？有没有未经修饰的同场景实测证据？',
    strategy:
      '克制宣传、开放原片：采用「暗光痛点回看 → 6,000 公里 13 项同场景动态原片 → Sony IMX678 传感器与算法拆解」顺序，配合官网 4K 平台与海外评测实现专业圈层信服。',
    proofAssets: '4K 无修饰实拍原片库 + 13 项同场景竞品对照 + 权威垂媒实测交叉验证',
    channels: '中关村在线 / 数字尾巴 / PCWorld 等垂媒 · 官网 4K 影像平台 · 专业评测 KOL',
    keyLine: '「Sony IMX678 硬件底气，全链路暗光原片直出对比验证。」',
  },
];

export const FLORA_AI_SHOWCASE = {
  title: 'FLORA · 用 AI 工作流一天做出的「3 秒上手」手势控花交互原型',
  subtitle:
    '个人日常 AI 实验项目（本人出镜实拍）：不解释“手部 21 关键点”等极客术语，只做“张手花开、捏指花合”的直觉交互，并前置加入无摄像头滑块兜底，让非科技圈朋友 3 秒上手并愿意录屏分享。',
  videoSrc: 'https://hxiaoxiao2026-del.github.io/aurora-C-portfolio/assets/opt/flora-fast.mp4',
  posterSrc: 'https://hxiaoxiao2026-del.github.io/aurora-C-portfolio/assets/opt/flora-poster.webp',
  demoPortfolioUrl: 'https://hxiaoxiao2026-del.github.io/aurora-C-portfolio/',
  chapters: [
    {
      id: 'peony',
      time: 0,
      timeLabel: '00:00',
      title: '牡丹 · 浅色画廊开场',
      desc: '启动摄像头手势追踪，呈现花苞初始态与极简底部控制坞。',
    },
    {
      id: 'chinese-peony',
      time: 1.5,
      timeLabel: '00:01',
      title: '芍药 · 五指张合实时控花',
      desc: '张开手掌花瓣瞬时绽放，指尖捏合平滑收拢，滑块同步实时反馈。',
    },
    {
      id: 'epiphyllum',
      time: 14,
      timeLabel: '00:14',
      title: '昙花 · 暗夜模式隔空绽放',
      desc: '切至昙花自动转入纯黑暗夜舞台，通过手势反复控制夜绽光影开合。',
    },
  ] as FloraChapter[],
  practiceNotes: [
    {
      index: '01',
      title: '日常主力 AI 工具链分工',
      meta: 'Claude · Gemini · Cursor · Codex',
      body: '不是停留在概念尝鲜，而是每天高频混用：Claude 辅助拆解定位逻辑与克制打磨文案，Gemini 处理多模态素材理解，Cursor / Codex 直接把脑中交互做成可点网页——FLORA 从定花型习性到调通手势追踪防抖，在日常工作流里一天跑完。',
    },
    {
      index: '02',
      title: '用重度用户体验反推传播门槛',
      meta: '授权摩擦 · 低门槛兜底 · 体验闭环',
      body: '高频使用海内外 AI 工具与 Agent 处理调研、素材拆解与日常任务，切身踩过授权弹窗劝退和交互中断的坑；因此做 FLORA 时第一时间加上“无摄像头滑块兜底”，把互动参与门槛压到最低。',
    },
    {
      index: '03',
      title: '把前沿技术翻译为“3 秒传播钩子”',
      meta: '3 秒上手 · 自然直觉 · 顺手录屏转发',
      body: '每玩透一个新能力，都会先拿给非科技圈朋友试玩：当张手即绽放的视觉反馈让对方 3 秒笑出来并顺手录屏发社交平台，这种低门槛的惊喜感，正是当下短视频时代做好品牌创意最核心的体感。',
    },
  ] as AiPracticeNote[],
};

export const AI_WORKFLOW_MODULES = [
  {
    step: '01',
    title: '热点洞察与脚本快速推演',
    tools: 'ChatGPT · Claude · Gemini',
    detail: '用于社会情绪话题发散、受众痛点模拟、短视频前 3 秒钩子测试与评论区语义聚类，缩短前期策略验证周期。',
  },
  {
    step: '02',
    title: '高审美视觉预演与分镜直出',
    tools: 'AI 图像生成 · AI 视频生成 · 提示词设计',
    detail: '在拍摄或设计排期启动前，直接产出高还原度 Moodboard、分镜关键帧与动态氛围样片，大幅降低与导演、供应商的沟通折损。',
  },
  {
    step: '03',
    title: '素材分析与复盘结构化提炼',
    tools: '素材分析 · 结构化复盘',
    detail: '辅助拆解高完播内容节奏、归类用户评论高频卡点，快速形成可复用的传播策略与落地页优化清单。',
  },
  {
    step: '04',
    title: 'Vibe Coding 活原型天级上线',
    tools: 'Cursor · Codex · Vibe Coding',
    detail: '不等排期，直接把创意策划案与互动构想转化为可交互网页原型与专题页，保持对前沿 AI 形态与流行趋势的一线手感。',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: '70mai',
    index: '01',
    period: '2020.11 — 2026.05',
    company: '七十迈数字科技有限公司（小米生态链）',
    role: '市场策划主管',
    tagline: '主导小米、米家及 70mai 自研品牌内容传播与新品 0–100 上市操盘',
    summary: '覆盖智能安防、智能养宠与车载影像三大消费科技品类，打通策略定位、爆款专题内容、TVC 影视制作、官方社媒矩阵与跨部门交付验收。',
    keywords: ['爆款联合宣发', '11 款 S 级新品', '抖音/小红书联动', '4K 影像官网', 'MaiX 品牌 IP', '跨部门统筹'],
    responsibilities: [
      {
        title: '爆款专题与跨界影像联合宣发',
        detail: '联合数字尾巴打造《云南色彩之旅》（复盘超 400 万 PV）、联合中关村在线及摄影师陈荣辉打造《南疆行》等联合宣发及合作（产出超 6,000 万 PV）；对接国家地理、影像上海艺术博览会等高审美资源，以内容力驱动口碑与销量。',
      },
      {
        title: '小米 / 米家 S 级新品 0–100 上市操盘',
        detail: '负责小米智能门铃 4/4Pro、室外摄像机 BW500、小米智能猫眼 2、米家智能宠物喂食器/饮水机 2 等国内外新品传播，统筹视频、电商详情、达人种草与小米宣发/大市场部协同，多款常居品类热卖榜第一。',
      },
      {
        title: '品牌官网、IP「MaiX」与官方内容矩阵',
        detail: '主导 70mai 国内官网建设并首创 4K 影像内容平台；从 0–1 建设企业 IP 形象「MaiX 迈克斯」；统筹抖音、小红书、微博、公众号官号内容输出及 BGC/平台内容审核，结合用户反馈持续迭代。',
      },
      {
        title: '70mai 自研产品 GTM 与全案交付把控',
        detail: '输出产品关键信息指导文件、创意策划案与上市排期，统筹平面拍摄、TVC 制片、供应商管理与成片质量验收，把控物料审美底线。',
      },
    ],
    outcomes: [
      {
        metric: '6,000万+ / 400万+ PV',
        desc: 'A810 联合宣发及合作与 M800《云南色彩之旅》项目声量',
        proofLabel: '查看《联合宣发》',
        proofUrl: PORTFOLIO_LINKS.jointPromotion,
      },
      {
        metric: '11 款 S 级新品',
        desc: '主导上市传播，多款进入品类热卖榜第一',
        proofLabel: '查看《GTM 策划》',
        proofUrl: PORTFOLIO_LINKS.productPlanning,
      },
      {
        metric: '52 份案 / 1,000+ 物料 / 16+ 长视频',
        desc: '全周期内容与高标准视觉物料持续产出',
        proofLabel: '查看《平面与策略》',
        proofUrl: PORTFOLIO_LINKS.posters,
      },
    ],
  },
  {
    id: 'shundong',
    index: '02',
    period: '2019.09 — 2020.11',
    company: '顺动国际传媒（4A 广告）',
    role: '创意策划',
    tagline: '服务国民快消、家电、物流与医疗大客户，操盘 30+ 品牌 TVC 与宣传片',
    summary: '深度历练 4A 创意方法论、现场提案竞标、影视脚本写作及导演制片协同，形成对商业影片节奏与画面的严苛审美把控。',
    keywords: ['4A 广告', '明星 TVC', '现场竞标提案', '影视脚本', '制片协同'],
    responsibilities: [
      {
        title: '大客户创意提案与竞标攻坚',
        detail: '独立提出创意方向，撰写 TVC 与品牌宣传片策划方案及核心文案，多次代表团队参与客户现场提案与比稿竞标。',
      },
      {
        title: '中标后脚本深化与拍摄执行',
        detail: '中标后负责深化执行脚本，协同导演、制片推进堪景、拍摄与后期调色剪辑验收，确保创意原汁原味落地。',
      },
    ],
    outcomes: [
      {
        metric: '30+ 创意项目',
        desc: '主导品牌 TVC 与企业宣传片创意方案及文案',
        proofLabel: '查看《视频 TVC》',
        proofUrl: PORTFOLIO_LINKS.videoTvc,
      },
      {
        metric: '国民级代表作',
        desc: '顺丰同城苏炳添 15s、德业海清 TVC、力士「沉醉星河」、奥妙、西门子、中联重科',
        proofLabel: '观看 TVC 展映',
        proofUrl: PORTFOLIO_LINKS.videoTvc,
      },
    ],
  },
  {
    id: 'frontop',
    index: '03',
    period: '2018.03 — 2019.07',
    company: '凡拓数创（A 股创业板）',
    role: '影视策划',
    tagline: '大型文旅与地产项目影视创意、解说词与分镜执行',
    summary: '夯实视听叙事基本功与三维/实拍结合的镜头语言表达，负责从项目卖点提炼到后期交付的全流程文案与分镜协同。',
    keywords: ['影视策划', '视听叙事', '解说词写作', '分镜脚本'],
    responsibilities: [
      {
        title: '头部客户影片策划与提案',
        detail: '为万科、中建、碧桂园、华侨城等客户撰写影片策划方案、核心文案与解说词，精准转译大型项目价值。',
      },
      {
        title: '执行分镜与后期质量推进',
        detail: '中标后输出执行脚本，协助导演细化分镜并跟进后期视效、配音与成片交付。',
      },
    ],
    outcomes: [
      { metric: '标杆项目落地', desc: '万科杭州汽车小镇、上阳集团天禧时代、碧桂园宜兴梅林、港中旅温泉小镇' },
    ],
  },
];

export const CLIENT_LOGOS = [
  { name: '小米 Xiaomi', src: assetUrl('images/experience/xiaomi.webp') },
  { name: '70mai 七十迈', src: assetUrl('images/experience/70mai.webp') },
  { name: '顺丰 SF', src: assetUrl('images/experience/sf.webp') },
  { name: '德业 Deye', src: assetUrl('images/experience/deye.webp') },
  { name: '联合利华 Unilever', src: assetUrl('images/experience/unilever.webp') },
  { name: '西门子 Siemens', src: assetUrl('images/experience/siemens.webp') },
  { name: '欧扎克 OCAK', src: assetUrl('images/experience/ocak.webp') },
  { name: '台铃 TAILG', src: assetUrl('images/experience/tailg.webp') },
  { name: '中远海运 COSCO', src: assetUrl('images/experience/cosco.webp') },
  { name: '林内 Rinnai', src: assetUrl('images/experience/rinnai.webp') },
  { name: '中联重科', src: assetUrl('images/experience/zoomlion.webp') },
  { name: '凡拓数创', src: assetUrl('images/experience/frontop.webp') },
];

export const EDUCATION = {
  period: '2014.09 — 2018.06',
  school: '南昌大学（211）',
  major: '广告学（传播学类）· 文学学士',
  logo: assetUrl('images/experience/nanchang-university.webp'),
  gpa: 'GPA 3.6 / 4.0（专业前 10%）',
  awardsCount: '近 16 项奖项与奖学金（其中国家级 6 项）',
  honor: '2018 届优秀毕业生',
  courses: [
    '广告策划与媒介战略',
    '影视与摄影美学',
    '视觉传达与平面创意',
    '传播学与媒体研究',
    '广告文案写作',
    '新闻学与社会网络心理',
  ],
};
