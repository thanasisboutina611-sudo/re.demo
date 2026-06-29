# Re:Life Demo — 镜相世界前台

区块链元宇宙 + AI 记忆重建（Reappear）+ NFT 市场 + 质押/节点生态的 Next.js 演示站点。

## 在线预览

```bash
npm install
npm run dev
# 打开 http://localhost:3000
```

## 前台页面结构

| 路由 | 路由文件 | 页面组件 |
|------|----------|----------|
| `/` | `src/app/page.tsx` | `components/relife/RelifeHome.tsx` |
| `/reappear` | `src/app/reappear/page.tsx` | `pages/ReappearPage.tsx` |
| `/metaverse` | `src/app/metaverse/page.tsx` | `pages/MetaversePage.tsx` |
| `/market` | `src/app/market/page.tsx` | `pages/MarketPage.tsx` |
| `/tokenomics` | `src/app/tokenomics/page.tsx` | `pages/TokenomicsPage.tsx` |
| `/staking` | `src/app/staking/page.tsx` | `pages/StakingPage.tsx` |
| `/nodes` | `src/app/nodes/page.tsx` | `pages/NodesPage.tsx` |
| `/profile` | `src/app/profile/page.tsx` | `pages/ProfilePage.tsx` |

## 核心目录

```
src/
├── app/                    # Next.js App Router 路由
│   ├── page.tsx            # 首页入口
│   ├── layout.tsx          # 根布局 + SEO
│   └── globals.css         # 前台全局样式（紫色主题）
├── components/relife/      # 前台 UI 组件
│   ├── RelifeShell.tsx     # Header + 底部 Tab
│   ├── ScreenLayout.tsx    # 子页卡片布局 (Screen 03–07)
│   └── pages/              # 各子页面实现
├── lib/relife-data.ts      # 静态数据（导航/NFT/代币等）
└── hooks/useScrollReveal.ts # GSAP 滚动动效
public/assets/              # 游戏素材图片
```

## 管理后台（可选）

- 地址：`/admin/login`
- 默认密码：`admin123`（环境变量 `ADMIN_PASSWORD` 可改）

## 技术栈

- Next.js 16 · React 19 · TypeScript
- GSAP ScrollTrigger · ECharts · Lenis

## 仓库

https://github.com/thanasisboutina611-sudo/re.demo
