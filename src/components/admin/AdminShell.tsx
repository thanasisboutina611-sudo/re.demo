"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV = [
  { href: "/admin", label: "概览", icon: "📊" },
  { href: "/admin/users", label: "用户管理", icon: "👥" },
  { href: "/admin/nfts", label: "NFT 市场", icon: "🖼️" },
  { href: "/admin/metaverse", label: "元宇宙职业", icon: "🌍" },
  { href: "/admin/tasks", label: "每日任务", icon: "✅" },
  { href: "/admin/staking", label: "质押配置", icon: "💎" },
  { href: "/admin/nodes", label: "节点审核", icon: "🖥️" },
  { href: "/admin/reappear", label: "Reappear", icon: "💜" },
  { href: "/admin/token", label: "代币经济", icon: "🪙" },
  { href: "/admin/settings", label: "站点设置", icon: "⚙️" },
];

export function AdminShell({ children, title }: { children: React.ReactNode; title: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const logout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="adm-layout">
      <aside className="adm-sidebar">
        <div className="adm-brand">
          <span className="adm-brand-mark">R</span>
          <div>
            <b>Re:Life</b>
            <small>管理后台</small>
          </div>
        </div>
        <nav className="adm-nav">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname === item.href ? "is-active" : ""}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="adm-sidebar-foot">
          <Link href="/" target="_blank">↗ 查看前台</Link>
          <button type="button" onClick={logout}>退出登录</button>
        </div>
      </aside>
      <div className="adm-main">
        <header className="adm-topbar">
          <h1>{title}</h1>
        </header>
        <div className="adm-content">{children}</div>
      </div>
    </div>
  );
}

export function StatCards({ stats }: { stats: Record<string, string | number> }) {
  return (
    <div className="adm-stats">
      {Object.entries(stats).map(([label, value]) => (
        <article key={label} className="adm-stat">
          <span>{label}</span>
          <strong>{value}</strong>
        </article>
      ))}
    </div>
  );
}

export function AdmTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: React.ReactNode[][];
}) {
  return (
    <div className="adm-table-wrap">
      <table className="adm-table">
        <thead>
          <tr>{headers.map((h) => <th key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((cells, i) => (
            <tr key={i}>{cells.map((cell, j) => <td key={j}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AdmBadge({ status }: { status: string }) {
  const cls =
    status === "active" || status === "approved" || status === "ready" || status === "listed"
      ? "ok"
      : status === "pending" || status === "training"
        ? "warn"
        : status === "banned" || status === "rejected" || status === "paused"
          ? "bad"
          : "neutral";
  return <span className={`adm-badge adm-badge-${cls}`}>{status}</span>;
}

export function AdmPanel({ title, children, actions }: { title: string; children: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <section className="adm-panel">
      <div className="adm-panel-head">
        <h2>{title}</h2>
        {actions}
      </div>
      {children}
    </section>
  );
}

export function LoadingState() {
  return <div className="adm-loading">加载中...</div>;
}

export function ErrorState({ message }: { message: string }) {
  return <div className="adm-error">{message}</div>;
}
