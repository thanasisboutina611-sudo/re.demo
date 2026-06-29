/**
 * @file ProfilePage.tsx
 * @description 个人中心 — 资产概览 / NFT / 邀请奖励
 */
"use client";

import Image from "next/image";
import Link from "next/link";
import { RelifePage } from "@/components/relife/RelifePage";
import { PROFILE_MENU, NFT_MARKET } from "@/lib/relife-data";

export function ProfilePage() {
  return (
    <RelifePage title="个人中心" subtitle="Hello, Player">
      <div className="rl-profile-layout">
        <aside className="rl-profile-side" data-reveal="left">
          <div className="rl-profile-user">
            <Image src="/assets/player/player-1.png" alt="头像" width={64} height={64} />
            <div><b>Player</b><small>0x7a3...f92e</small></div>
          </div>
          <nav>
            {PROFILE_MENU.map((item) => (
              <Link key={item.label} href={item.href}>{item.label}</Link>
            ))}
            <button type="button" className="rl-logout">退出登录</button>
          </nav>
        </aside>

        <div className="rl-profile-main">
          <div className="rl-profile-stats" data-reveal="up">
            <article><span>REL 余额</span><strong>12,345.678</strong></article>
            <article><span>我的 NFT</span><strong>3</strong></article>
            <article><span>我的节点</span><strong>2</strong></article>
          </div>

          <div className="rl-panel" id="nfts" data-reveal="up">
            <h2>我的 NFT</h2>
            <div className="rl-market-grid compact">
              {NFT_MARKET.slice(0, 3).map((item) => (
                <article key={item.name} className="rl-market-card hover-lift">
                  <div className="rl-market-image">
                    <Image src={item.image} alt={item.name} fill sizes="120px" />
                  </div>
                  <div className="rl-market-body"><b>{item.name}</b><span>{item.price} REL</span></div>
                </article>
              ))}
            </div>
          </div>

          <div className="rl-panel" id="referral" data-reveal="up">
            <h2>邀请奖励</h2>
            <p>已邀请 12 人 · 累计奖励 580 REL</p>
            <button type="button" className="rl-btn-outline">复制邀请链接</button>
          </div>
        </div>
      </div>
    </RelifePage>
  );
}
