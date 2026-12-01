"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { AppSidebar } from "@/components/app/AppSidebar";
import { AppTopBar } from "@/components/app/AppTopBar";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Chat, Wallets, Transactions, and Policies manage their own full-height
  // panel layouts and span the full width; every other page renders in a
  // centered max-width container.
  const fullBleed = ["/app/chat", "/app/wallets", "/app/transactions", "/app/policies"].some(
    (p) => pathname.startsWith(p)
  );

  return (
    <div className="ledger-home dark flex h-screen overflow-hidden bg-night text-lumen">
      <AppSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <AppTopBar onMenuOpen={() => setSidebarOpen(true)} />
        <main className="min-h-0 flex-1 bg-night">
          <div className="h-full overflow-y-auto">
            <div className={cn("mx-auto w-full", fullBleed ? "h-full" : "max-w-6xl")}>
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
