/**
 * @file RelifeHome.tsx
 * @description Re:Life 首页 — 设计稿主屏
 *
 * 区块结构：
 * 1. Hero — 全屏背景 + 标语 + CTA
 * 2. 双卡片 — Reappear / 元宇宙入口
 * 3. Dashboard — 代币/NFT/质押/节点/每日任务
 * 4. Banners — 邀请 + 社区
 * 5. Roadmap — 四阶段路线图
 */
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  RELIFE,
  HOME_FEATURES,
  DAILY_TASKS,
  TOKEN_CHART,
  NFT_MARKET,
} from "@/lib/relife-data";
import { RelifeShell } from "@/components/relife/RelifeShell";
import { useScrollReveal } from "@/hooks/useScrollReveal";

/** 首页 REL 迷你折线图（SVG polyline，数据来自 TOKEN_CHART） */
function MiniChart() {
  const max = Math.max(...TOKEN_CHART);
  const min = Math.min(...TOKEN_CHART);
  const points = TOKEN_CHART.map((v, i) => {
    const x = (i / (TOKEN_CHART.length - 1)) * 100;
    const y = 100 - ((v - min) / (max - min)) * 80 - 10;
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg viewBox="0 0 100 40" className="rl-mini-chart" aria-hidden="true">
      <polyline points={points} fill="none" stroke="url(#chartGrad)" strokeWidth="2" strokeLinecap="round" />
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9c6bff" />
          <stop offset="100%" stopColor="#6b8cff" />
        </linearGradient>
      </defs>
    </svg>
  );
}

type TaskItem = { id: string; label: string; reward: string; done: boolean };

export function RelifeHome() {
  useScrollReveal();
  const [tasks, setTasks] = useState<TaskItem[]>(
    DAILY_TASKS.map((t) => ({ ...t, done: t.done }))
  );

  return (
    <RelifeShell>
      <main className="rl-main">
        <section className="rl-hero" id="home">
          <Image src="/images/hero-bg.png" alt="Re:Life 元宇宙" fill priority className="rl-hero-bg" sizes="100vw" />
          <div className="rl-hero-overlay" />
          <div className="rl-hero-content" data-reveal="up">
            <p className="rl-hero-badge">区块链元宇宙 · AI 记忆重建</p>
            <h1>{RELIFE.tagline}</h1>
            <p className="rl-hero-sub">{RELIFE.subtitle}</p>
            <div className="rl-hero-actions">
              <Link href="/metaverse" className="rl-btn-primary rl-btn-lg">开始游戏</Link>
              <button type="button" className="rl-btn-outline rl-btn-lg">
                <span className="rl-play-icon" /> 观看视频
              </button>
            </div>
          </div>
        </section>

        <section className="rl-section">
          <div className="rl-feature-grid">
            {HOME_FEATURES.map((card, i) => (
              <Link key={card.id} href={card.href} className="rl-feature-card hover-lift" data-reveal="scale" data-delay={i * 0.1}>
                <div className="rl-feature-image">
                  <Image src={card.image} alt={card.title} fill sizes="(max-width:768px) 100vw, 50vw" />
                </div>
                <div className="rl-feature-body">
                  <span className="rl-badge">{card.badge}</span>
                  <h2>{card.title}</h2>
                  <p>{card.desc}</p>
                  <span className="rl-link">{card.cta} →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="rl-section">
          <div className="rl-dashboard">
            <article className="rl-dash-card hover-lift" data-reveal="up">
              <div className="rl-dash-head"><span>{RELIFE.token} 代币</span><small className="rl-up">+{RELIFE.tokenChange}%</small></div>
              <strong>${RELIFE.tokenPrice}</strong>
              <MiniChart />
            </article>

            <article className="rl-dash-card hover-lift" data-reveal="up" data-delay="0.08">
              <div className="rl-dash-head"><span>NFT 市场</span><Link href="/market">查看更多</Link></div>
              <div className="rl-nft-preview">
                <Image src={NFT_MARKET[0].image} alt={NFT_MARKET[0].name} width={64} height={64} />
                <div><b>{NFT_MARKET[0].name}</b><small>{NFT_MARKET[0].price} REL</small></div>
              </div>
            </article>

            <article className="rl-dash-card hover-lift" data-reveal="up" data-delay="0.12">
              <div className="rl-dash-head"><span>质押</span><Link href="/staking">去质押</Link></div>
              <strong className="rl-purple">28.5%</strong>
              <p>年化收益率 APY</p>
            </article>

            <article className="rl-dash-card hover-lift" data-reveal="up" data-delay="0.16">
              <div className="rl-dash-head"><span>节点计划</span><Link href="/nodes">了解详情</Link></div>
              <strong className="rl-purple">35.2%</strong>
              <p>节点年化 APY</p>
            </article>

            <article className="rl-dash-card rl-dash-wide hover-lift" data-reveal="right">
              <div className="rl-dash-head"><span>每日任务</span><small>4 项任务</small></div>
              <ul className="rl-task-list">
                {tasks.map((task) => (
                  <li key={task.id}>
                    <label>
                      <input
                        type="checkbox"
                        checked={task.done}
                        onChange={() =>
                          setTasks((prev) =>
                            prev.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t))
                          )
                        }
                      />
                      <span>{task.label}</span>
                    </label>
                    <small>{task.reward}</small>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="rl-section rl-banners">
          <div className="rl-banner rl-banner-gold" data-reveal="left">
            <div><b>邀请好友，共享奖励</b><p>每邀请 1 位好友注册，获得 50 REL 奖励</p></div>
            <button type="button" className="rl-btn-dark">立即邀请</button>
          </div>
          <div className="rl-banner rl-banner-purple" id="community" data-reveal="right">
            <div><b>加入 Re:Life 社区</b><p>Discord · Twitter · Telegram</p></div>
            <div className="rl-socials">
              <a href="#">Discord</a>
              <a href="#">Twitter</a>
              <a href="#">Telegram</a>
            </div>
          </div>
        </section>

        <section className="rl-section" id="roadmap">
          <div className="rl-section-head" data-reveal="up">
            <h2>路线图</h2>
            <p>从 AI 记忆重建到开放元宇宙，Re:Life 生态逐步展开。</p>
          </div>
          <div className="rl-roadmap">
            {[
              { q: "2025 Q1", t: "Reappear Alpha", d: "AI 数字人创建与对话" },
              { q: "2025 Q2", t: "元宇宙内测", d: "职业系统与开放世界" },
              { q: "2025 Q3", t: "NFT 市场", d: "链上资产交易上线" },
              { q: "2025 Q4", t: "节点网络", d: "去中心化节点计划" },
            ].map((item, i) => (
              <article key={item.q} className="rl-road-item hover-lift" data-reveal="up" data-delay={i * 0.08}>
                <span>{item.q}</span>
                <h3>{item.t}</h3>
                <p>{item.d}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="rl-footer">
        <p>© 2026 Re:Life. 重现记忆 · 共建未来</p>
      </footer>
    </RelifeShell>
  );
}
