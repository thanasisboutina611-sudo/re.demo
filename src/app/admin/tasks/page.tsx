"use client";

import { AdminShell, AdmPanel, AdmTable, ErrorState, LoadingState } from "@/components/admin/AdminShell";
import { useAdminStore } from "@/hooks/useAdminStore";

export default function AdminTasksPage() {
  const { store, loading, error, patchResource } = useAdminStore();

  if (loading) return <AdminShell title="每日任务"><LoadingState /></AdminShell>;
  if (error || !store) return <AdminShell title="每日任务"><ErrorState message={error || "无数据"} /></AdminShell>;

  return (
    <AdminShell title="每日任务">
      <AdmPanel title="任务列表">
        <AdmTable
          headers={["任务", "奖励", "启用", "操作"]}
          rows={store.tasks.map((t) => [
            t.label,
            t.reward,
            t.enabled ? "✓" : "✗",
            <button key={t.id} type="button" className="adm-btn adm-btn-sm" onClick={() => patchResource("tasks", { ...t, enabled: !t.enabled })}>
              {t.enabled ? "禁用" : "启用"}
            </button>,
          ])}
        />
      </AdmPanel>
    </AdminShell>
  );
}
