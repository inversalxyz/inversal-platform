import Link from "next/link";
import { XLogo } from "@/components/icons";

const networkLinks = [
  { label: "Chat", href: "/app/chat" },
  { label: "Earn", href: "/app/earn" },
  { label: "Explorer", href: "/app/jobs" },
  { label: "Wallets", href: "/app/wallets" },
];

const developerLinks = [
  { label: "Documentation", href: "https://docs.inversal.xyz" },
  { label: "API reference", href: "https://docs.inversal.xyz/api-reference" },
  { label: "@inversal/sdk", href: "https://docs.inversal.xyz/integrations/javascript-sdk" },
  { label: "OpenAI-compatible API", href: "https://docs.inversal.xyz/integrations/openai-compatible" },
  { label: "Webhooks", href: "https://docs.inversal.xyz/api-reference/webhooks" },
];

const socialLinks = [
  { label: "X", href: "https://x.com/inversaldotxyz", Icon: XLogo },
];

export function Footer() {
  return (
    <footer className="bg-background text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.2fr_0.9fr_0.9fr]">
          {/* Brand column */}
          <div>
            <span className="font-heading text-lg tracking-wide text-white">
              INVERSAL
            </span>
            <p className="mt-4 max-w-xs font-mono text-[11px] uppercase leading-5 tracking-[0.15em] text-white/40">
              decentralized ai inference
              <br />
              settled on solana
            </p>
            <div className="mt-6 flex items-center gap-4">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-white/70 transition-colors hover:text-neon"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Network */}
          <div>
            <h3 className="mb-5 font-mono text-[11px] uppercase tracking-[0.25em] text-neon">
              / network
            </h3>
            <nav className="flex flex-col gap-3">
              {networkLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-white/60 transition-colors hover:text-neon"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Developers */}
          <div>
            <h3 className="mb-5 font-mono text-[11px] uppercase tracking-[0.25em] text-neon">
              / developers
            </h3>
            <nav className="flex flex-col gap-3">
              {developerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-white/60 transition-colors hover:text-neon"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom rule */}
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-white/35 md:flex-row md:items-center md:justify-between">
          <span>© 2026 inversal</span>
          <span>
            open beta · solana · <span className="text-neon">mainnet-beta</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
