"use client";

import Link from "next/link";
import { RelifeShell } from "@/components/relife/RelifeShell";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function RelifePage({
  title,
  subtitle,
  children,
  backHref = "/",
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  backHref?: string;
}) {
  useScrollReveal();

  return (
    <RelifeShell>
      <main className="rl-main rl-subpage">
        <div className="rl-page-head" data-reveal="up">
          <Link href={backHref} className="rl-back">← 返回</Link>
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {children}
      </main>
    </RelifeShell>
  );
}
