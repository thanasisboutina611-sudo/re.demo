export const SITE = {
  name: "Mirror World",
  tagline: "镜相世界",
  taglineEn: "Mirror World",
  subtitle: "基于现实物理世界数字孪生技术的开放世界元宇宙",
  typewriter: "Mirror the World. Live Beyond Reality.",
  foundation: "Mirror World Foundation",
} as const;

export const HERO_TAGS = [
  "Game",
  "Economy",
  "AI",
  "Blockchain",
  "Infinite Possibilities",
] as const;

export const NAV_LINKS = [
  { label: "首页", href: "#hero" },
  { label: "世界", href: "#mirror-world" },
  { label: "链上经济", href: "#economy" },
  { label: "重现", href: "#reappear" },
  { label: "代币经济", href: "#tokenomics" },
  { label: "生态", href: "#open-world" },
  { label: "路线图", href: "#roadmap" },
  { label: "团队", href: "#team" },
  { label: "社区", href: "#community" },
] as const;

export const FEATURE_CARDS = [
  {
    titleEn: "Build Anything",
    titleCn: "自由创造",
    desc: "从零建造你的领地与城市",
    image: "/assets/generated/feature-build.png",
  },
  {
    titleEn: "Be Anything",
    titleCn: "职业系统",
    desc: "钓鱼、采矿、贸易…选择你的人生",
    image: "/assets/generated/feature-career.png",
  },
  {
    titleEn: "Own Everything",
    titleCn: "资产确权",
    desc: "链上 NFT · 永久所有权",
    image: "/assets/generated/feature-own.png",
  },
  {
    titleEn: "Trade Freely",
    titleCn: "开放交易",
    desc: "全球自由市场 · 资产流通",
    image: "/assets/generated/feature-trade.png",
  },
  {
    titleEn: "Play Together",
    titleCn: "全球同服",
    desc: "与全球玩家共建文明",
    image: "/assets/generated/feature-play.png",
  },
] as const;

export const VISION_PILLARS = [
  { label: "数字孪生", icon: "🌐", color: "#7c4dff" },
  { label: "AI 驱动", icon: "🤖", color: "#e040fb" },
  { label: "区块链确权", icon: "⛓️", color: "#00e5ff" },
  { label: "开放经济", icon: "💰", color: "#ffd54f" },
  { label: "去中心化", icon: "🔗", color: "#69f0ae" },
] as const;

export const LIVE_STATS = [
  { label: "注册玩家", value: 1248567, format: "number" as const },
  { label: "在线玩家", value: 89456, format: "number" as const, live: true },
  { label: "链上资产", value: 5678901, format: "number" as const },
  { label: "24H 交易量", value: 12456789, format: "currency" as const },
  { label: "覆盖国家", value: 156, format: "number" as const },
] as const;

export const SOCIAL_LINKS = [
  { label: "Discord", href: "#", icon: "discord" },
  { label: "Twitter", href: "#", icon: "twitter" },
  { label: "Telegram", href: "#", icon: "telegram" },
  { label: "GitHub", href: "#", icon: "github" },
] as const;

export const ACTIVITY_CAROUSEL = [
  {
    id: "fishing",
    label: "钓鱼",
    labelEn: "Fishing",
    desc: "鱼跃出水面，稀有鱼竿发光",
    scene: "/assets/generated/activity-fishing.png",
  },
  {
    id: "farming",
    label: "种植",
    labelEn: "Farming",
    desc: "植物成长、施肥、收获",
    scene: "/assets/generated/activity-farming.png",
  },
  {
    id: "mining",
    label: "采矿",
    labelEn: "Mining",
    desc: "矿石爆裂，稀有矿脉闪耀",
    scene: "/assets/generated/activity-mining.png",
  },
  {
    id: "trading",
    label: "贸易",
    labelEn: "Trading",
    desc: "开放市场，全球自由定价",
    scene: "/assets/generated/activity-trading.png",
  },
  {
    id: "building",
    label: "建造",
    labelEn: "Building",
    desc: "从零搭建你的领地与城市",
    scene: "/assets/generated/activity-building.png",
  },
] as const;

export const WORLD_REGIONS = [
  {
    category: "生态",
    locations: [
      { name: "浮空森林", nameEn: "Floating Forest", image: "/assets/generated/env-forest.png" },
      { name: "深蓝海湾", nameEn: "Deep Blue Bay", image: "/assets/generated/env-beach.png" },
      { name: "雪山秘境", nameEn: "Snow Peak", image: "/assets/generated/env-snow.png" },
    ],
  },
  {
    category: "城市",
    locations: [
      { name: "镜相之都", nameEn: "Mirror City", image: "/assets/generated/env-cyber.png" },
      { name: "港口贸易区", nameEn: "Harbor District", image: "/assets/generated/env-harbor.png" },
      { name: "天空之城", nameEn: "Sky Citadel", image: "/assets/generated/env-castle.png" },
    ],
  },
  {
    category: "职业",
    locations: [
      { name: "矿工聚落", nameEn: "Mining Camp", image: "/assets/generated/env-volcano.png" },
      { name: "农场谷地", nameEn: "Farm Valley", image: "/assets/generated/env-farm.png" },
      { name: "渔人码头", nameEn: "Fisherman's Wharf", image: "/assets/generated/env-mountain.png" },
    ],
  },
] as const;

export const REAPPEAR_STEPS = [
  { step: 1, title: "上传资料", desc: "照片、视频、声音与文字" },
  { step: 2, title: "AI 学习", desc: "深度学习性格与记忆" },
  { step: 3, title: "生成数字人", desc: "创建数字化生命体" },
  { step: 4, title: "开始对话", desc: "聊天、语音与陪伴" },
] as const;

export const VISION_PIPELINE = [
  "现实世界",
  "扫描",
  "数字世界",
  "镜相世界",
  "AI",
  "区块链",
  "开放文明",
] as const;

export const VISION_KEYWORDS = [
  "数字孪生",
  "AI",
  "区块链",
  "Web3",
  "开放经济",
  "自由职业",
  "数字身份",
  "数字资产",
  "永久所有权",
] as const;

export const MIRROR_ACTIVITIES = [
  { id: "fishing", label: "钓鱼", desc: "鱼跃出水面，稀有鱼竿发光" },
  { id: "farming", label: "种菜", desc: "植物成长、施肥、收获" },
  { id: "mining", label: "采矿", desc: "矿石爆裂，稀有矿脉闪耀" },
  { id: "transport", label: "运输", desc: "飞艇掠过天空" },
  { id: "build", label: "建造", desc: "从零搭建你的领地" },
  { id: "trade", label: "贸易", desc: "开放市场自由定价" },
  { id: "guild", label: "工会", desc: "组建团队共同经营" },
  { id: "city", label: "经营城市", desc: "规划与管理数字城邦" },
  { id: "freelance", label: "自由职业", desc: "选择你的数字人生" },
  { id: "npc", label: "AI 角色", desc: "智能 NPC 共建生态" },
] as const;

export const NFT_ASSETS = [
  "鱼竿",
  "镐子",
  "船",
  "化肥",
  "土地",
  "房屋",
  "宠物",
  "载具",
  "武器",
] as const;

export const ECONOMY_CYCLE = [
  "玩家",
  "职业",
  "生产",
  "NFT 资产",
  "市场交易",
  "获得 Token",
] as const;

export const REAPPEAR_FEATURES = [
  "聊天",
  "语音",
  "记忆",
  "性格",
  "口吻",
  "习惯",
  "成长",
] as const;

export const TOKEN_USES = [
  "交易",
  "治理",
  "手续费",
  "质押",
  "DAO",
  "游戏奖励",
  "NFT 购买",
  "市场流通",
  "节点奖励",
  "生态激励",
] as const;

export const TOKEN_DISTRIBUTION = [
  { name: "生态激励", value: 40 },
  { name: "社区治理", value: 20 },
  { name: "团队", value: 15 },
  { name: "投资者", value: 10 },
  { name: "流动性", value: 10 },
  { name: "储备", value: 5 },
] as const;

export const OPEN_WORLD_BIOMES = [
  "森林",
  "火山",
  "海洋",
  "沙漠",
  "冰川",
  "天空城",
] as const;

export const PLAYER_CREATES = [
  "城市",
  "国家",
  "文明",
  "企业",
  "学校",
  "医院",
  "DAO",
] as const;

export const ROADMAP = [
  { year: "2024 Q4", label: "概念验证", items: ["数字孪生架构", "核心团队组建"] },
  { year: "2025 Q1", label: "Alpha 测试", items: ["封闭内测", "职业系统原型"] },
  { year: "2025 Q2", label: "NFT 市场", items: ["链上资产上线", "开放交易"] },
  { year: "2025 Q3", label: "DAO 治理", items: ["社区治理", "Token 发行"] },
  { year: "2026+", label: "全球开放", items: ["Mirror World Alpha", "跨链互通"] },
] as const;

export const TEAM = [
  {
    name: "Alex Chen",
    role: "创始人 / CEO",
    skills: ["数字孪生", "UE5", "区块链"],
    bio: "15 年游戏与虚拟世界架构经验",
    avatar: "/assets/generated/team-knight.png",
  },
  {
    name: "Sarah Lin",
    role: "CTO",
    skills: ["Three.js", "WebGL", "AI"],
    bio: "前 Epic Games 技术负责人",
    avatar: "/assets/generated/team-mage.png",
  },
  {
    name: "Marcus Wu",
    role: "艺术总监",
    skills: ["概念设计", "Shader", "叙事"],
    bio: "参与多款 3A 级开放世界视觉设计",
    avatar: "/assets/generated/team-blacksmith.png",
  },
  {
    name: "Yuki Tanaka",
    role: "生态负责人",
    skills: ["Tokenomics", "DAO", "DeFi"],
    bio: "Web3 开放经济模型设计专家",
    avatar: "/assets/generated/team-priestess.png",
  },
] as const;

export const NFT_ITEMS = [
  { label: "鱼竿", image: "/assets/generated/nft-fishing.png" },
  { label: "镐子", image: "/assets/generated/nft-pickaxe.png" },
  { label: "船", image: "/assets/generated/nft-airship.png" },
  { label: "化肥", image: "/assets/generated/nft-watering.png" },
  { label: "土地", image: "/assets/generated/nft-land.png" },
  { label: "房屋", image: "/assets/generated/nft-cottage.png" },
  { label: "宠物", image: "/assets/generated/nft-pet.png" },
  { label: "载具", image: "/assets/generated/nft-unicorn.png" },
  { label: "武器", image: "/assets/generated/nft-sword.png" },
] as const;

export const PARTNERS = [
  "Polygon",
  "Binance",
  "Unreal Engine",
  "AWS",
  "Chainlink",
  "Ethereum",
] as const;

export const FAQ_ITEMS = [
  {
    q: "Mirror World 是什么？",
    a: "Mirror World 是基于现实物理世界数字孪生技术打造的开放文明。现实世界的一切都将在这里拥有数字镜像，玩家可自由职业、建造、贸易并真正拥有数字资产。",
  },
  {
    q: "数字资产如何确权？",
    a: "所有资产均为链上 NFT，交易记录在区块链上公开透明。玩家拥有永久所有权，资产可全球流通、自由定价。",
  },
  {
    q: "「重现」功能是什么？",
    a: "「重现 (Reappear)」是基于用户合法授权创建的 AI 数字人服务，用于数字化纪念与陪伴。我们严格遵守隐私、伦理与适用法律，不宣传为「真正复活」。",
  },
  {
    q: "如何参与测试？",
    a: "请关注官网公告或加入 Discord / Telegram 社区获取 Alpha 测试资格。2026 年将逐步开放全球测试。",
  },
  {
    q: "支持哪些平台？",
    a: "Mirror World 计划支持 PC、VR 及移动端。官网展示为 WebGL 预览，完整体验需客户端。",
  },
] as const;

export const FOOTER_LINKS = {
  social: [
    { label: "Email", href: "mailto:contact@mirrorworld.foundation" },
    { label: "Telegram", href: "#" },
    { label: "Discord", href: "#" },
    { label: "Twitter (X)", href: "#" },
    { label: "GitHub", href: "#" },
    { label: "微信公众号", href: "#" },
  ],
  business: [
    { label: "商务合作", href: "#" },
    { label: "媒体合作", href: "#" },
    { label: "开发者中心", href: "#" },
    { label: "白皮书", href: "#" },
  ],
  legal: [
    { label: "隐私政策", href: "#" },
    { label: "服务协议", href: "#" },
  ],
} as const;
