"use client";

import { ReactNode } from "react";

interface NeonButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  href?: string;
  className?: string;
}

export function NeonButton({
  children,
  variant = "primary",
  onClick,
  href,
  className = "",
}: NeonButtonProps) {
  const base =
    "inline-flex items-center justify-center px-8 py-3.5 rounded-full font-medium text-sm tracking-wide transition-all duration-400 cursor-pointer font-en";
  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-[#7c4dff] to-[#9c27b0] text-white shadow-[0_0_30px_rgba(124,77,255,0.4)] hover:shadow-[0_0_50px_rgba(224,64,251,0.5)] hover:scale-105"
      : "glass text-white/90 hover:text-white hover:border-[#e040fb]/50 glow-hover";

  const cls = `${base} ${styles} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
