/**
 * @file ScreenLayout.tsx
 * @description 子页面统一卡片布局（设计稿 Screen 03–07）
 *
 * 结构：返回链接 + 白色圆角卡片
 *   ├── 顶部场景图 Hero（screenNo / title / subtitle）
 *   └── rl-screen-body 插槽（各 Page 组件内容）
 *
 * 自动挂载 useScrollReveal，子元素可用 data-reveal 触发滚动动效。
 */
"use client";

import Image from "next/image";
import Link from "next/link";
import { RelifeShell } from "@/components/relife/RelifeShell";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function ScreenLayout({
  screenNo,
  title,
  subtitle,
  heroImage,
  children,
}: {
  screenNo?: string;
  title: string;
  subtitle: string;
  heroImage: string;
  children: React.ReactNode;
}) {
  useScrollReveal();

  return (
    <RelifeShell>
      <main className="rl-main rl-screen-page">
        <Link href="/" className="rl-back">← 返回首页</Link>
        <article className="rl-screen-card">
          <div className="rl-screen-hero">
            <Image src={heroImage} alt="" fill sizes="(max-width:900px) 100vw, 720px" priority />
            <div className="rl-screen-hero-shade" />
            <div className="rl-screen-hero-text">
              {screenNo && <span className="rl-screen-no">{screenNo}</span>}
              <h1>{title}</h1>
              <p>{subtitle}</p>
            </div>
          </div>
          <div className="rl-screen-body">{children}</div>
        </article>
      </main>
    </RelifeShell>
  );
}
