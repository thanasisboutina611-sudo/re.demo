/**
 * 根布局 — 全局 HTML 结构、SEO metadata、globals.css
 */
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Re:Life · 重现记忆 · 共建未来",
  description: "区块链元宇宙 · AI 记忆重建 · 开放世界。Reappear、Mirror World、NFT 市场与 $REL 代币生态。",
  keywords: ["Re:Life", "Mirror World", "Reappear", "Web3", "NFT", "AI 数字人", "元宇宙"],
  openGraph: {
    title: "Re:Life · 重现记忆 · 共建未来",
    description: "区块链元宇宙 · AI 记忆重建 · 开放世界",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}
