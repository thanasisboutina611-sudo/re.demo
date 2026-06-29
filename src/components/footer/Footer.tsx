"use client";

import { SITE, FOOTER_LINKS } from "@/lib/constants";
import { FOOTER_STARS } from "@/lib/decorations";

export function Footer() {
  return (
    <footer className="relative py-20 px-6 md:px-12 overflow-hidden">
      {/* Cosmic background */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0520] to-transparent" />
      {FOOTER_STARS.map((star, i) => (
        <div
          key={i}
          className="absolute w-px h-px bg-white rounded-full"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            opacity: star.opacity,
          }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div>
            <h3 className="font-display text-xl text-white mb-4">联系方式</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.social.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/40 text-sm hover:text-[#7c4dff] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xl text-white mb-4">合作</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.business.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/40 text-sm hover:text-[#7c4dff] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xl text-white mb-4">法律</h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/40 text-sm hover:text-[#7c4dff] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="font-display text-white/30 text-sm tracking-wider">
            © {new Date().getFullYear()} {SITE.foundation}
          </p>
        </div>
      </div>
    </footer>
  );
}
