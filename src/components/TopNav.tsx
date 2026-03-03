"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/builder", label: "Builder" },
  { href: "/preview", label: "Preview" },
  { href: "/proof", label: "Proof" },
];

export default function TopNav() {
  const pathname = usePathname();

  // Don't show nav on /rb/* routes (Build Track system)
  if (pathname.startsWith("/rb")) return null;

  const isHome = pathname === "/";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-100">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-sm font-semibold tracking-widest text-neutral-900 uppercase"
        >
          AI Resume Builder
        </Link>

        {/* Nav links */}
        <nav className="flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? "bg-neutral-900 text-white"
                    : "text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA on home */}
        {isHome && (
          <Link
            href="/builder"
            className="px-4 py-2 bg-neutral-900 text-white text-sm font-medium rounded-md hover:bg-neutral-700 transition-colors"
          >
            Start Building
          </Link>
        )}
      </div>
    </header>
  );
}
