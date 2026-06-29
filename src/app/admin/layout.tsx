import type { Metadata } from "next";
import "./admin.css";

export const metadata: Metadata = {
  title: "Re:Life 管理后台",
  robots: "noindex, nofollow",
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
