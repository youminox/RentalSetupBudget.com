"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { CLUSTERS } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-white/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-rsbink">
          <Link href="/#calculator" className="hover:text-rsbemerald transition-colors">
            Budget Calculator
          </Link>
          <Link href="/#top-gear" className="hover:text-rsbemerald transition-colors">
            Gear Reviews
          </Link>
          <Link href="/#guides" className="hover:text-rsbemerald transition-colors">
            Host Guides
          </Link>
          <Link href="/#clusters" className="hover:text-rsbemerald transition-colors">
            Room Categories
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openChat("How much does it cost to furnish a 2-bedroom Airbnb?")}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-rsbemerald/30 bg-rsbmist px-3.5 py-1.5 text-xs font-bold text-rsbdeep hover:bg-rsbemerald hover:text-white transition-colors cursor-pointer"
          >
            Ask AI Advisor
          </button>
          <Link href="/#calculator" className="btn btn-primary text-xs !py-2 !px-4">
            Start Budget →
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden rounded-lg border border-[var(--line)] p-2 text-rsbink"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--line)] bg-white px-5 py-4 space-y-3">
          <div className="flex flex-wrap gap-2">
            <Link
              href="/#calculator"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-rsbmist px-3 py-2 text-xs font-bold text-rsbdeep"
            >
              Budget Calculator
            </Link>
            <Link
              href="/#top-gear"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-rsbmist px-3 py-2 text-xs font-bold text-rsbdeep"
            >
              Gear Reviews
            </Link>
            <Link
              href="/#guides"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-rsbmist px-3 py-2 text-xs font-bold text-rsbdeep"
            >
              Host Guides
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-[var(--line)]">
            {CLUSTERS.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}/`}
                onClick={() => setMobileOpen(false)}
                className="text-xs text-[var(--muted)] hover:text-rsbemerald py-1"
              >
                {c.shortName}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
