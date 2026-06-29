"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-dark py-3 shadow-lg shadow-black/20"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href="#hero" className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#7c4dff] to-[#448aff] flex items-center justify-center shadow-lg shadow-[#7c4dff]/30">
            <span className="font-display font-bold text-white text-sm">M</span>
          </div>
          <div className="hidden sm:block">
            <p className="font-display text-[11px] tracking-[0.2em] text-white/90 leading-none">
              MIRROR WORLD
            </p>
            <p className="text-[10px] text-white/50 mt-0.5">镜相世界</p>
          </div>
        </Link>

        {/* Nav */}
        <nav className="hidden xl:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 text-[13px] text-white/70 hover:text-white transition-colors rounded-lg hover:bg-white/5"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-[13px] text-white/60 hover:text-white transition-colors"
          >
            <span>🌐</span>
            <span>中文</span>
          </button>
          <Link
            href="#mirror-world"
            className="px-5 py-2 rounded-full text-sm font-medium text-[#0a0e1a] bg-gradient-to-r from-[#ffd54f] to-[#ffb300] hover:shadow-[0_0_24px_rgba(255,213,79,0.4)] transition-shadow"
          >
            进入世界
          </Link>
        </div>
      </div>
    </header>
  );
}
