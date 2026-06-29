"use client";

import { AdminShell, AdmBadge, AdmPanel, AdmTable, ErrorState, LoadingState } from "@/components/admin/AdminShell";
import { useAdminStore } from "@/hooks/useAdminStore";

export default function AdminNodesPage() {
  const { store, loading, error, patchResource, saveStore } = useAdminStore();

  const review = async (id: string, status: "approved" | "rejected") => {
    const app = store?.nodeApplications.find((n) => n.id === id);
    if (!app) return;
    await patchResource("nodeApplications", { ...app, status });
    if (status === "approved" && store) {
      await saveStore({
        nodeStats: {
          ...store.nodeStats,
          activeNodes: store.nodeStats.activeNodes + 1,
        },
      });
    }
  };

  if (loading) return <AdminShell title="节点审核"><LoadingState /></AdminShell>;
  if (error || !store) return <AdminShell title="节点审核"><ErrorState message={error || "无数据"} /></AdminShell>;

  return (
    <AdminShell title="节点审核">
      <div className="adm-stats adm-stats-inline">
        <article className="adm-stat"><span>年化 APY</span><strong>{store.nodeStats.apy}%</strong></article>
        <article className="adm-stat"><span>活跃节点</span><strong>{store.nodeStats.activeNodes}</strong></article>
        <article className="adm-stat"><span>总质押</span><strong>{store.nodeStats.totalStaked}</strong></article>
      </div>
      <AdmPanel title="节点申请">
        <AdmTable
          headers={["用户", "钱包", "质押", "状态", "日期", "操作"]}
          rows={store.nodeApplications.map((n) => [
            n.user,
            n.wallet,
            `${n.stake.toLocaleString()} REL`,
            <AdmBadge key={n.id} status={n.status} />,
            n.appliedAt,
            n.status === "pending" ? (
              <span key={`a-${n.id}`} className="adm-actions">
                <button type="button" className="adm-btn adm-btn-sm adm-btn-primary" onClick={() => review(n.id, "approved")}>通过</button>
                <button type="button" className="adm-btn adm-btn-sm adm-btn-danger" onClick={() => review(n.id, "rejected")}>拒绝</button>
              </span>
            ) : "—",
          ])}
        />
      </AdmPanel>
    </AdminShell>
  );
}
