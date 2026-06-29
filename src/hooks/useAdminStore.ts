"use client";

import { useCallback, useEffect, useState } from "react";
import type { AdminStore } from "@/lib/admin/types";

export function useAdminStore() {
  const [store, setStore] = useState<AdminStore | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/store");
      if (!res.ok) throw new Error("加载失败");
      const data = await res.json();
      setStore(data.store);
    } catch (e) {
      setError(e instanceof Error ? e.message : "未知错误");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const saveStore = async (partial: Partial<AdminStore>) => {
    if (!store) return;
    const next = { ...store, ...partial };
    const res = await fetch("/api/admin/store", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next),
    });
    if (!res.ok) throw new Error("保存失败");
    setStore(next);
  };

  const patchResource = async <K extends keyof AdminStore>(
    resource: K,
    item: AdminStore[K] extends Array<infer T> ? T : never
  ) => {
    const res = await fetch(`/api/admin/${String(resource)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });
    if (!res.ok) throw new Error("更新失败");
    await refresh();
  };

  const deleteResource = async (resource: string, id: string) => {
    const res = await fetch(`/api/admin/${resource}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (!res.ok) throw new Error("删除失败");
    await refresh();
  };

  const addResource = async (resource: string, item: Record<string, unknown>) => {
    const res = await fetch(`/api/admin/${resource}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });
    if (!res.ok) throw new Error("添加失败");
    await refresh();
  };

  return { store, loading, error, refresh, saveStore, patchResource, deleteResource, addResource };
}
