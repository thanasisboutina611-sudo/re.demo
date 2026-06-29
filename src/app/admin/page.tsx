"use client";

import { AdminShell, AdmPanel, AdmTable, ErrorState, LoadingState, StatCards } from "@/components/admin/AdminShell";
import { useAdminStore } from "@/hooks/useAdminStore";
import { getDashboardStats } from "@/lib/admin/stats";

export default function AdminDashboardPage() {
  const { store, loading, error } = useAdminStore();

  if (loading) return <AdminShell title="概览"><LoadingState /></AdminShell>;
  if (error || !store) return <AdminShell title="概览"><ErrorState message={error || "无数据"} /></AdminShell>;

  const stats = getDashboardStats(store);

  const statCards: Record<string, string | number> = {
    "注册用户": stats.totalUsers,
    "活跃用户": stats.activeUsers,
    "上架 NFT": stats.listedNfts,
    "待审节点": stats.pendingNodes,
    "REL 价格": `$${stats.tokenPrice}`,
    "活跃节点": stats.activeNodes,
  };

  return (
    <AdminShell title="概览">
      <StatCards stats={statCards} />

      <div className="adm-grid-2">
        <AdmPanel title="最近节点申请">
          <AdmTable
            headers={["用户", "质押", "状态", "日期"]}
            rows={store.nodeApplications.slice(0, 5).map((n) => [
              n.user,
              `${n.stake.toLocaleString()} REL`,
              n.status,
              n.appliedAt,
            ])}
          />
        </AdmPanel>
        <AdmPanel title="Reappear 档案">
          <AdmTable
            headers={["名称", "所有者", "状态", "创建"]}
            rows={store.reappearProfiles.map((r) => [
              r.name,
              r.owner,
              r.status,
              r.createdAt,
            ])}
          />
        </AdmPanel>
      </div>

      <AdmPanel title="系统状态">
        <div className="adm-kv-grid">
          <div><span>站点名称</span><b>{store.site.siteName}</b></div>
          <div><span>维护模式</span><b>{store.site.maintenance ? "开启" : "关闭"}</b></div>
          <div><span>代币符号</span><b>{store.token.symbol}</b></div>
          <div><span>24H 涨跌</span><b className="adm-up">+{store.token.change24h}%</b></div>
        </div>
      </AdmPanel>
    </AdminShell>
  );
}
