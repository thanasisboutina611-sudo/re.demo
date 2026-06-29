/**
 * @file RelifeShell.tsx
 * @description Re:Life 前台全局布局壳
 *
 * 包含：
 * - RelifeHeader：PC 顶栏导航 + 登录/连接钱包
 * - MobileTabBar：H5 底部五 Tab（首页/Reappear/元宇宙/市场/我的）
 * - RelifeShell：组合 Header + 页面内容 + TabBar
 *
 * 所有前台页面通过 RelifeShell 或 ScreenLayout 包裹，保证导航一致。
 */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { RELIFE, RELIFE_NAV, MOBILE_TABS } from "@/lib/relife-data";

/** 底部 Tab 栏 SVG 图标映射 */
function TabIcon({ type }: { type: string }) {
  const paths: Record<string, string> = {
    home: "M3 10.5 12 4l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z",
    heart: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10Z",
    globe: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 0v20M2 12h20",
    cart: "M6 6h15l-2 9H8L6 6Zm0 0L5 3H2M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
    user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0",
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d={paths[type] || paths.home} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** 顶部导航：滚动后添加 is-scrolled 毛玻璃效果 */
export function RelifeHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`rl-header ${scrolled ? "is-scrolled" : ""}`}>
      <Link href="/" className="rl-logo" onClick={() => setMenuOpen(false)}>
        <span className="rl-logo-mark">R</span>
        <span>{RELIFE.name}</span>
      </Link>

      {/* PC 主导航 — 数据来自 relife-data.ts RELIFE_NAV */}
      <nav className={`rl-nav ${menuOpen ? "is-open" : ""}`}>
        {RELIFE_NAV.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href.replace("/#", "/"))) ? "is-active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="rl-header-actions">
        <button type="button" className="rl-btn-ghost">登录</button>
        <button type="button" className="rl-btn-primary">连接钱包</button>
        <button type="button" className="rl-menu-btn" aria-label="菜单" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}

/** 移动端底部 Tab — 仅在 CSS @media 下显示 */
export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav className="rl-tabbar" aria-label="移动端导航">
      {MOBILE_TABS.map((tab) => (
        <Link key={tab.href} href={tab.href} className={pathname === tab.href ? "is-active" : ""}>
          <TabIcon type={tab.icon} />
          <span>{tab.label}</span>
        </Link>
      ))}
    </nav>
  );
}

/** 前台页面最外层容器 */
export function RelifeShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="rl-site">
      <RelifeHeader />
      {children}
      <MobileTabBar />
    </div>
  );
}
