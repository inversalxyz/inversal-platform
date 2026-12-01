"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

type NavItem = { label: string; href: string; icon: React.ReactNode };

const NETWORK_NAV: NavItem[] = [
  {
    label: "Overview",
    href: "/app",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
        <rect x="2" y="2" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.6" />
        <rect x="11" y="2" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.6" />
        <rect x="2" y="11" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.6" />
        <rect x="11" y="11" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    label: "Chat",
    href: "/app/chat",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
        <path d="M3 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H7l-4 3V4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M7 8h6M7 11h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Earn",
    href: "/app/earn",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
        <rect x="2.5" y="4" width="15" height="12" rx="1" stroke="currentColor" strokeWidth="1.6" />
        <path d="M2.5 8h15" stroke="currentColor" strokeWidth="1.6" />
        <path d="M6 12.5h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Jobs",
    href: "/app/jobs",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
        <rect x="3" y="3" width="14" height="14" rx="1" stroke="currentColor" strokeWidth="1.6" />
        <path d="M7 7h6M7 10h6M7 13h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
];

const ACCOUNT_NAV: NavItem[] = [
  {
    label: "Wallets",
    href: "/app/wallets",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
        <rect x="2.5" y="5" width="15" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M13 10.5h2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M5 5V4.2A1.2 1.2 0 0 1 6.2 3h8.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Transactions",
    href: "/app/transactions",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
        <path d="M4 7h11l-3-3M16 13H5l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Policies",
    href: "/app/policies",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
        <path d="M10 2.5l6 2.5v4.5c0 3.6-2.6 6.5-6 8-3.4-1.5-6-4.4-6-8V5l6-2.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M7.5 10l1.8 1.8L12.8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Settings",
    href: "/app/settings",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
        <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.22 4.22l1.42 1.42M14.36 14.36l1.42 1.42M4.22 15.78l1.42-1.42M14.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
];

function isActive(pathname: string, href: string) {
  return href === "/app" ? pathname === "/app" : pathname.startsWith(href);
}

function NavSection({
  title,
  items,
  pathname,
  onNavigate,
}: {
  title: string;
  items: NavItem[];
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <div>
      <p className="mb-1.5 px-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-lumen/35">
        {title}
      </p>
      <ul className="space-y-0.5">
        {items.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                className={cn(
                  "flex items-center gap-3 rounded-sm px-2.5 py-2 text-[13.5px] transition-colors",
                  active
                    ? "bg-glow/10 font-semibold text-glow"
                    : "font-medium text-lumen/55 hover:bg-lumen/5 hover:text-lumen"
                )}
              >
                <span className={active ? "text-glow" : "text-lumen/35"}>{item.icon}</span>
                {item.label}
                {active && <span className="ml-auto h-1 w-1 rounded-full bg-glow" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function AppSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    onClose();
    router.push("/app/login");
    router.refresh();
  }

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[240px] flex-col border-r border-lumen/15 bg-night transition-transform duration-200",
          "md:static md:z-auto md:translate-x-0 md:transition-none",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="flex h-16 shrink-0 items-center gap-2.5 border-b border-lumen/15 px-4">
          <Link href="/app" className="flex items-center gap-2.5" onClick={onClose}>
            <Image
              src="/images/logo.png"
              alt="Inversal logo"
              width={36}
              height={36}
              className="h-9 w-9"
              priority
            />
            <span className="font-display text-[22px] leading-none text-lumen">Inversal</span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="ml-auto flex h-8 w-8 items-center justify-center rounded-md text-lumen/40 transition hover:bg-raised hover:text-lumen/80 md:hidden"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
          <NavSection title="Network" items={NETWORK_NAV} pathname={pathname} onNavigate={onClose} />
          <NavSection title="Account" items={ACCOUNT_NAV} pathname={pathname} onNavigate={onClose} />
        </nav>

        {/* Sign out */}
        <div className="shrink-0 border-t border-lumen/15 p-3">
          <button
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 rounded-sm px-2.5 py-2 text-[13.5px] font-medium text-lumen/40 transition-colors hover:bg-lumen/5 hover:text-lumen/80"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
              <path d="M7 3H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M13 14l3-4-3-4M16 10H8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Sign out
          </button>
        </div>
      </aside>
    </>
  );
}
