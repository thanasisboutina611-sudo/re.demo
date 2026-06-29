import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin/auth";
import { getDashboardStats } from "@/lib/admin/stats";
import { readStore, updateStore } from "@/lib/admin/store";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }
  const store = await readStore();
  return NextResponse.json({ stats: getDashboardStats(store), store });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }
  const body = await request.json();
  const { updateStore } = await import("@/lib/admin/store");
  const next = await updateStore(() => body as Awaited<ReturnType<typeof readStore>>);
  return NextResponse.json(next);
}
