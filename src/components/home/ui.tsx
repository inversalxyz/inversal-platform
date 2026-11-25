import Link from "next/link";
import type { ReactNode } from "react";

/* Shared visual vocabulary for the rebranded homepage:
   mono section tags, sharp rectangular buttons, hairline rules. */

export function SectionTag({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em]">
      <span className="text-neon">{index}</span>
      <span className="h-px w-10 bg-white/20" />
      <span className="text-white/45">{label}</span>
    </div>
  );
}

interface PixelButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "dark";
  external?: boolean;
}

export function PixelButton({ href, children, variant = "primary", external = false }: PixelButtonProps) {
  const base =
    "inline-flex items-center gap-2 px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-150";
  const styles = {
    primary: "bg-neon text-neon-foreground hover:bg-gold-deep",
    outline: "border border-white/25 text-white hover:border-neon hover:text-neon",
    dark: "bg-[#00050e] text-white hover:bg-black",
  }[variant];

  const inner = (
    <>
      {children}
      <span aria-hidden>▸</span>
    </>
  );

  if (external || !href.startsWith("/")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${styles}`}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${styles}`}>
      {inner}
    </Link>
  );
}

/* Corner "+" marks that pin a panel to the layout grid */
export function CornerMarks() {
  return (
    <>
      <span aria-hidden className="pointer-events-none absolute -top-[7px] -left-[5px] font-mono text-xs text-neon/70">+</span>
      <span aria-hidden className="pointer-events-none absolute -top-[7px] -right-[5px] font-mono text-xs text-neon/70">+</span>
      <span aria-hidden className="pointer-events-none absolute -bottom-[7px] -left-[5px] font-mono text-xs text-neon/70">+</span>
      <span aria-hidden className="pointer-events-none absolute -bottom-[7px] -right-[5px] font-mono text-xs text-neon/70">+</span>
    </>
  );
}
