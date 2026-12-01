"use client";

import { usePathname } from "next/navigation";
import { useCredits } from "@/context/CreditsContext";

const TITLES: Record<string, { title: string; description: string }> = {
  "/app":              { title: "Overview",     description: "Your balance, your jobs, and the state of the network." },
  "/app/chat":         { title: "Chat",         description: "Talk to open models." },
  "/app/earn":         { title: "Earn",         description: "Run a node, set your price and get paid in USDC." },
  "/app/jobs":         { title: "Jobs",         description: "Every request you have made and what it cost." },
  "/app/settings":     { title: "Settings",     description: "Your router, balance and account." },
  "/app/wallets":      { title: "Wallets",      description: "Wallets connected to your account." },
  "/app/transactions": { title: "Transactions", description: "Your settlement history on Solana." },
  "/app/policies":     { title: "Policies",     description: "Spending limits for your connected wallets." },
};

export function AppTopBar({ onMenuOpen }: { onMenuOpen: () => void }) {
  const pathname = usePathname();
  const { credits, loading } = useCredits();
  const meta = TITLES[pathname];

  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-lumen/15 bg-night px-4 md:px-6">
      {/* Mobile: open sidebar */}
      <button
        type="button"
        aria-label="Open menu"
        onClick={onMenuOpen}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-lumen/60 transition hover:bg-raised hover:text-lumen md:hidden"
      >
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
          <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>

      {/* Page title */}
      {meta && (
        <div className="min-w-0">
          <h1 className="truncate font-display text-[20px] leading-none text-lumen">{meta.title}</h1>
          <p className="mt-1 hidden truncate text-[12px] font-medium text-lumen/45 sm:block">
            {meta.description}
          </p>
        </div>
      )}

      {/* Right side */}
      <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
        <div className="flex items-center rounded-full border border-lumen/15 bg-night-2 px-3 py-1.5">
          <span className="font-mono text-[12px] tracking-[0.08em] text-aqua">
            {loading ? "-" : `$${(credits * 0.01).toFixed(2)} USDC`}
          </span>
        </div>

        <button
          type="button"
          aria-label="Notifications"
          className="hidden h-8 w-8 items-center justify-center rounded-md text-lumen/30 transition hover:bg-raised hover:text-lumen/70 sm:flex"
        >
          <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
            <path d="M10 2a5 5 0 0 1 5 5v2l1.5 3H3.5L5 9V7a5 5 0 0 1 5-5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <path d="M8 16a2 2 0 0 0 4 0" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>
    </header>
  );
}
