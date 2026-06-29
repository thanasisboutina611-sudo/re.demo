"use client";

import { AdminShell, AdmBadge, AdmPanel, AdmTable, ErrorState, LoadingState } from "@/components/admin/AdminShell";
import { useAdminStore } from "@/hooks/useAdminStore";

export default function AdminUsersPage() {
  const { store, loading, error, patchResource } = useAdminStore();

  const toggleStatus = async (id: string, status: "active" | "banned") => {
    const user = store?.users.find((u) => u.id === id);
    if (!user) return;
    await patchResource("users", { ...user, status });
  };

  if (loading) return <AdminShell title="用户管理"><LoadingState /></AdminShell>;
  if (error || !store) return <AdminShell title="用户管理"><ErrorState message={error || "无数据"} /></AdminShell>;

  return (
    <AdminShell title="用户管理">
      <AdmPanel title={`共 ${store.users.length} 位用户`}>
        <AdmTable
          headers={["昵称", "钱包", "REL 余额", "NFT", "节点", "状态", "注册", "操作"]}
          rows={store.users.map((u) => [
            u.name,
            u.wallet,
            u.relBalance.toLocaleString(),
            u.nftCount,
            u.nodeCount,
            <AdmBadge key={u.id} status={u.status} />,
            u.joinedAt,
            u.status === "active" ? (
              <button key={`b-${u.id}`} type="button" className="adm-btn adm-btn-sm adm-btn-danger" onClick={() => toggleStatus(u.id, "banned")}>封禁</button>
            ) : (
              <button key={`u-${u.id}`} type="button" className="adm-btn adm-btn-sm" onClick={() => toggleStatus(u.id, "active")}>解封</button>
            ),
          ])}
        />
      </AdmPanel>
    </AdminShell>
  );
}
