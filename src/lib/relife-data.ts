/**
 * @file relife-data.ts
 * @description Re:Life 前台静态数据层
 *
 * 集中管理导航、首页卡片、NFT 列表、代币参数、质押档位等。
 * 后续可改为从 API / CMS 读取，前台组件无需改动 props 结构。
 */

/** 品牌与代币基础信息 */
export const RELIFE = {
  name: "Re:Life",
  tagline: "重现记忆 · 共建未来",
  subtitle: "区块链元宇宙 · AI 记忆重建 · 开放世界",
  token: "$REL",
  tokenPrice: 0.2456,
  tokenChange: 12.45,
} as const;

/** PC 顶栏导航链接 */
export const RELIFE_NAV = [
  { label: "首页", href: "/" },
  { label: "Reappear", href: "/reappear" },
  { label: "元宇宙", href: "/metaverse" },
  { label: "NFT 市场", href: "/market" },
  { label: "Tokenomics", href: "/tokenomics" },
  { label: "路线图", href: "/#roadmap" },
  { label: "节点", href: "/nodes" },
  { label: "社区", href: "/#community" },
] as const;

/** 移动端底部 Tab */
export const MOBILE_TABS = [
  { label: "首页", href: "/", icon: "home" },
  { label: "Reappear", href: "/reappear", icon: "heart" },
  { label: "元宇宙", href: "/metaverse", icon: "globe" },
  { label: "市场", href: "/market", icon: "cart" },
  { label: "我的", href: "/profile", icon: "user" },
] as const;

/** 首页双卡片：Reappear + 元宇宙入口 */
export const HOME_FEATURES = [
  {
    id: "reappear",
    badge: "Reappear",
    title: "重现",
    desc: "AI 技术重现亲人声音与影像，让记忆拥有新的载体。",
    image: "/assets/generated/team-priestess.png",
    href: "/reappear",
    cta: "开始创建",
  },
  {
    id: "metaverse",
    badge: "Metaverse",
    title: "元宇宙",
    desc: "开放世界探索、社交与自由职业，在镜相世界中生活。",
    image: "/assets/generated/env-castle.png",
    href: "/metaverse",
    cta: "进入世界",
  },
] as const;

/** 首页每日任务 checklist */
export const DAILY_TASKS = [
  { id: "login", label: "每日登录", reward: "+10 REL", done: true },
  { id: "game", label: "完成 3 局游戏", reward: "+25 REL", done: false },
  { id: "trade", label: "完成 1 笔交易", reward: "+15 REL", done: false },
  { id: "social", label: "邀请 1 位好友", reward: "+50 REL", done: false },
] as const;

/** 元宇宙页 — 五大玩法入口图标 */
export const METAVERSE_FEATURES = [
  { label: "探索冒险", icon: "🗺️" },
  { label: "种植养殖", icon: "🌱" },
  { label: "建造家园", icon: "🏠" },
  { label: "社交互动", icon: "💬" },
  { label: "职业系统", icon: "⚒️" },
] as const;

/** 元宇宙页 — 可选职业及解锁价格 (REL) */
export const METAVERSE_CLASSES = [
  { id: "farmer", name: "农民", price: 0.2, image: "/assets/characters/farmer.png" },
  { id: "fisher", name: "渔民", price: 0.2, image: "/assets/characters/explorer.png" },
  { id: "miner", name: "矿工", price: 0.25, image: "/assets/characters/blacksmith.png" },
  { id: "chef", name: "厨师", price: 0.18, image: "/assets/generated/team-blacksmith.png" },
  { id: "woodcutter", name: "伐木工", price: 0.15, image: "/assets/characters/knight.png" },
] as const;

/** NFT 市场分类 Tab（含「全部」） */
export const NFT_CATEGORIES = ["全部", "土地", "房屋", "道具", "坐骑"] as const;

/** NFT 市场商品列表 */
export const NFT_MARKET = [
  { name: "Land #4826", price: 2.35, image: "/assets/generated/nft-land.png", category: "土地" },
  { name: "Small Garden", price: 1.89, image: "/assets/generated/env-farm.png", category: "土地" },
  { name: "Exquisite Fishing Rod", price: 0.45, image: "/assets/generated/nft-fishing.png", category: "道具" },
  { name: "Magic Kettle", price: 0.32, image: "/assets/generated/nft-watering.png", category: "道具" },
  { name: "Forest Villa", price: 1.89, image: "/assets/generated/nft-cottage.png", category: "房屋" },
  { name: "Golden Hammer", price: 1.89, image: "/assets/generated/nft-pickaxe.png", category: "道具" },
  { name: "Pet House", price: 0.45, image: "/assets/generated/nft-pet.png", category: "房屋" },
  { name: "Flying Pegasus", price: 1.32, image: "/assets/generated/nft-unicorn.png", category: "坐骑" },
] as const;

/** 代币页 — 市场数据展示 */
export const TOKEN_STATS = {
  marketCap: "$24,560,000",
  circulating: "100,000,000 REL",
  totalSupply: "1,000,000,000 REL",
} as const;

/** 代币页 — 四大用途 */
export const TOKEN_USES_UI = [
  { label: "游戏消费", icon: "🎮" },
  { label: "治理投票", icon: "🗳️" },
  { label: "质押奖励", icon: "💎" },
  { label: "购地", icon: "🏞️" },
] as const;

/** 代币页 — 分配比例（饼图） */
export const TOKEN_ALLOCATION = [
  { name: "生态奖励", value: 40, color: "#64b5f6" },
  { name: "团队", value: 15, color: "#5c6bc0" },
  { name: "投资者", value: 20, color: "#ffb300" },
  { name: "社区", value: 15, color: "#ff8a65" },
  { name: "储备", value: 10, color: "#81c784" },
] as const;

/** 质押页 — 当前用户质押概览（演示数据） */
export const STAKING_STATUS = {
  staked: "12,345.678",
  stakedCny: "≈ ¥3,032.56",
  estimatedCny: "≈ ¥576.32",
  apy: 28.5,
  lockDays: 30,
} as const;

/** 质押页 — 三档锁仓计划 */
export const STAKING_TIERS = [
  { days: 30, apy: 28.5, label: "30 天" },
  { days: 90, apy: 36.7, label: "90 天" },
  { days: 180, apy: 45.2, label: "180 天" },
] as const;

/** 节点页 — 网络统计 */
export const NODE_INFO = {
  apy: 35.2,
  activeNodes: 1248,
  totalStaked: "45,678,901",
  requirements: [
    { title: "最低质押", value: "10,000 REL" },
    { title: "推荐硬件", value: "4 核 / 8GB / 100GB" },
    { title: "网络要求", value: "稳定带宽 10Mbps+" },
  ],
} as const;

/** Reappear 页 — 创建流程与表单选项 */
export const REAPPEAR_FORM = {
  steps: ["上传资料", "AI 生成数字人", "开始对话"],
  tones: ["温柔", "沉稳", "活泼", "正式"],
  styles: ["口语化", "书面化", "幽默", "简洁"],
} as const;

/** 个人中心 — 侧边栏菜单 */
export const PROFILE_MENU = [
  { label: "资产概览", href: "/profile" },
  { label: "我的 NFT", href: "/profile#nfts" },
  { label: "我的节点", href: "/profile#nodes" },
  { label: "邀请奖励", href: "/profile#referral" },
  { label: "安全设置", href: "/profile#security" },
] as const;

/** 首页 / 代币页 — REL 价格折线数据点 */
export const TOKEN_CHART = [0.18, 0.19, 0.21, 0.2, 0.22, 0.23, 0.2456] as const;
