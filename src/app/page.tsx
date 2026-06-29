/**
 * 首页路由入口 (/)
 *
 * Next.js App Router 约定：此文件对应网站根路径。
 * 实际 UI 由 RelifeHome 组件渲染，便于将路由与页面逻辑分离。
 */
import { RelifeHome } from "@/components/relife/RelifeHome";

export default function HomePage() {
  return <RelifeHome />;
}
