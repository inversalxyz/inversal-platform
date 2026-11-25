"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HamburgerIcon } from "./icons";

const navLinks = [
  { label: "Network", href: "/#network" },
  { label: "Pricing", href: "/#pricing" },
  { label: "SDK", href: "/#sdk" },
  { label: "Privacy", href: "/#privacy" },
  { label: "Docs", href: "https://docs.inversal.xyz" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Left side: logo */}
        <Link href="/" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
          <Image
            src="/images/logo.png"
            alt="Inversal logo"
            width={32}
            height={32}
            className="h-8 w-8"
            priority
          />
          <span className="font-heading text-sm tracking-wide text-white">
            INVERSAL
          </span>
        </Link>

        {/* Center: desktop links */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) =>
            link.href.startsWith("/") ? (
              <Link
                key={link.label}
                href={link.href}
                className="font-mono text-xs uppercase tracking-[0.18em] text-white/60 transition-colors hover:text-neon"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-[0.18em] text-white/60 transition-colors hover:text-neon"
              >
                {link.label}
              </a>
            )
          )}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <Link
            href="/app"
            className="hidden h-9 items-center gap-2 bg-neon px-5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-neon-foreground transition-colors hover:bg-gold-deep sm:flex"
          >
            Launch app <span aria-hidden>▸</span>
          </Link>

          <button
            className="text-white lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <HamburgerIcon className="h-[30px] w-[30px]" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-background px-6 pb-6 pt-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) =>
              link.href.startsWith("/") ? (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-3 font-mono text-sm uppercase tracking-[0.18em] text-white/80 transition-colors hover:bg-white/5 hover:text-neon"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-3 font-mono text-sm uppercase tracking-[0.18em] text-white/80 transition-colors hover:bg-white/5 hover:text-neon"
                >
                  {link.label}
                </a>
              )
            )}
            <Link
              href="/app"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex h-11 items-center justify-center gap-2 bg-neon px-6 font-mono text-xs font-medium uppercase tracking-[0.18em] text-neon-foreground"
            >
              Launch app <span aria-hidden>▸</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
