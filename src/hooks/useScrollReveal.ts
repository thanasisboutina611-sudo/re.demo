/**
 * @file useScrollReveal.ts
 * @description 滚动触发动效 Hook（GSAP ScrollTrigger）
 *
 * 用法：在页面根组件调用 useScrollReveal()，
 * 子元素添加 data-reveal 属性即可：
 *
 *   data-reveal="up"     — 淡入上移（默认）
 *   data-reveal="scale"  — 缩放渐显
 *   data-reveal="left"   — 从左滑入
 *   data-reveal="right"  — 从右滑入
 *   data-reveal="rotate" — 3D 旋转进入
 *   data-delay="0.1"     — 延迟秒数（可选）
 */
"use client";

import { useEffect } from "react";
import { gsap, registerGSAP } from "@/lib/gsap";

export function useScrollReveal(selector = "[data-reveal]") {
  useEffect(() => {
    registerGSAP();
    const items = document.querySelectorAll(selector);
    if (!items.length) return;

    items.forEach((el) => {
      const type = el.getAttribute("data-reveal") || "up";
      const delay = Number(el.getAttribute("data-delay") || 0);
      const from: Record<string, unknown> = { opacity: 0 };
      const to: Record<string, unknown> = { opacity: 1, duration: 0.7, delay, ease: "power2.out" };

      if (type === "up") from.y = 40;
      if (type === "scale") from.scale = 0.92;
      if (type === "left") from.x = -50;
      if (type === "right") from.x = 50;
      if (type === "rotate") {
        from.rotationY = -18;
        from.transformPerspective = 800;
      }

      to.y = 0;
      to.x = 0;
      to.scale = 1;
      to.rotationY = 0;

      gsap.fromTo(el, from, {
        ...to,
        scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
      });
    });
  }, [selector]);
}
