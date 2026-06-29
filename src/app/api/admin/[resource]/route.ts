import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin/auth";
import { readStore, updateStore } from "@/lib/admin/store";
import type { AdminStore } from "@/lib/admin/types";

type Resource = keyof Pick<
  AdminStore,
  "users" | "nfts" | "tasks" | "classes" | "stakingTiers" | "nodeApplications" | "reappearProfiles"
>;

export async function GET(_: Request, ctx: { params: Promise<{ resource: string }> }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }
  const { resource } = await ctx.params;
  const store = await readStore();
  const data = store[resource as Resource];
  if (!data) return NextResponse.json({ error: "资源不存在" }, { status: 404 });
  return NextResponse.json(data);
}

export async function POST(request: Request, ctx: { params: Promise<{ resource: string }> }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }
  const { resource } = await ctx.params;
  const item = await request.json();
  const key = resource as Resource;

  const next = await updateStore((store) => {
    const list = store[key] as unknown[];
    if (!Array.isArray(list)) throw new Error("invalid resource");
    return { ...store, [key]: [...list, { ...item, id: item.id || `${resource}-${Date.now()}` }] };
  });

  return NextResponse.json((next[key] as unknown[]).at(-1));
}

export async function PATCH(request: Request, ctx: { params: Promise<{ resource: string }> }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }
  const { resource } = await ctx.params;
  const item = await request.json();
  const key = resource as Resource;

  const next = await updateStore((store) => {
    const list = store[key] as Array<{ id: string }>;
    return {
      ...store,
      [key]: list.map((row) => (row.id === item.id ? { ...row, ...item } : row)),
    };
  });

  return NextResponse.json(item);
}

export async function DELETE(request: Request, ctx: { params: Promise<{ resource: string }> }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }
  const { resource } = await ctx.params;
  const { id } = await request.json();
  const key = resource as Resource;

  await updateStore((store) => {
    const list = store[key] as Array<{ id: string }>;
    return { ...store, [key]: list.filter((row) => row.id !== id) };
  });

  return NextResponse.json({ ok: true });
}
