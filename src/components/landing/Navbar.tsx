"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "How it works", href: "/#network" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Run a node", href: "/#earn" },
  { label: "Privacy", href: "/#privacy" },
  { label: "Docs", href: "https://docs.inversal.xyz", external: true },
];

function NavLink({
  label,
  href,
  external,
  onClick,
  className,
}: {
  label: string;
  href: string;
  external?: boolean;
  onClick?: () => void;
  className: string;
}) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>
        {label} <span aria-hidden>↗</span>
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClick} className={className}>
      {label}
    </Link>
  );
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-3 right-3 left-3 z-50 sm:top-4 sm:right-5 sm:left-5">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-lumen/15 bg-night/70 shadow-[0_18px_50px_-20px_rgb(0_0_0/0.9),0_0_0_1px_rgb(168_85_247/0.06)] backdrop-blur-xl">
      <div className="flex h-14 items-center justify-between pr-2.5 pl-4 md:pl-5">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setMenuOpen(false)}>
          <Image
            src="/images/logo.png"
            alt="Inversal logo"
            width={30}
            height={30}
            className="h-[30px] w-[30px]"
            priority
          />
          <span className="font-display text-[26px] leading-none text-lumen">
            Inversal
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              {...link}
              className="text-[13.5px] font-semibold text-lumen/70 underline-offset-4 transition-colors hover:text-glow hover:underline"
            />
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/app"
            className="btn-glow hidden h-9 items-center rounded-xl px-5 text-[13.5px] font-bold sm:flex"
          >
            Launch app
          </Link>

          <button
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 text-lumen lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={`h-px w-6 bg-current transition-transform ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-current transition-transform ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-lumen/15 px-5 pt-2 pb-5 lg:hidden">
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                {...link}
                onClick={() => setMenuOpen(false)}
                className="border-b border-lumen/10 py-3.5 font-display text-2xl text-lumen transition-colors hover:text-glow"
              />
            ))}
            <Link
              href="/app"
              onClick={() => setMenuOpen(false)}
              className="btn-glow mt-5 flex h-11 items-center justify-center rounded-xl text-[15px] font-bold"
            >
              Launch app
            </Link>
          </div>
        </div>
      )}
      </div>
    </nav>
  );
}
