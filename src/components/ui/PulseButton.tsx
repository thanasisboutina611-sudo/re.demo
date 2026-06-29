"use client";

import { useState, ReactNode } from "react";

interface PulseButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "gold" | "ghost";
  className?: string;
}

export function PulseButton({
  children,
  onClick,
  href,
  variant = "gold",
  className = "",
}: PulseButtonProps) {
  const [pulsing, setPulsing] = useState(false);

  const triggerPulse = () => {
    setPulsing(true);
    setTimeout(() => setPulsing(false), 600);
    onClick?.();
  };

  const base =
    "relative inline-flex items-center justify-center px-8 py-3 rounded-full text-sm font-medium overflow-hidden transition-all duration-300";
  const styles =
    variant === "gold"
      ? "text-[#0a0e1a] bg-gradient-to-r from-[#ffd54f] via-[#ffb300] to-[#ff8f00] hover:shadow-[0_0_40px_rgba(255,213,79,0.5)] hover:scale-105"
      : "text-white/90 glass-card hover:border-white/30";

  const cls = `${base} ${styles} ${className}`;

  const pulseRing = pulsing && (
    <span className="absolute inset-0 rounded-full animate-ping bg-[#448aff]/40" />
  );

  if (href) {
    return (
      <a href={href} className={cls} onClick={() => setPulsing(true)}>
        {pulseRing}
        <span className="relative z-10">{children}</span>
      </a>
    );
  }

  return (
    <button type="button" onClick={triggerPulse} className={cls}>
      {pulseRing}
      <span className="relative z-10">{children}</span>
    </button>
  );
}
