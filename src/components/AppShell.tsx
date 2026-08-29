"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/create", label: "Create" },
  { href: "/characters", label: "My Characters" },
  { href: "/story/new", label: "New Story" },
  { href: "/stories", label: "My Stories" },
];

export function AppShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  return (
    <div className="story-sky relative min-h-full overflow-hidden">
      <div className="cloud left-[8%] top-16 h-24 w-40" />
      <div className="cloud right-[10%] top-28 h-20 w-36" />
      <header className="sticky top-0 z-20 border-b border-gold/30 bg-black/55 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="font-display text-2xl text-gold">
            🌈 StoryVerse
          </Link>
          <nav className="flex flex-wrap gap-2" aria-label="Main">
            {LINKS.map((link) => {
              const active = path === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-3 py-2 text-sm font-extrabold ${
                    active ? "bg-gold text-black" : "border border-gold/35 bg-black/40 text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
