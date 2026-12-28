import Link from "next/link";

type FooterLink = { label: string; href: string; external?: boolean };

const columns: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "Product",
    links: [
      { label: "Chat", href: "/app/chat" },
      { label: "Run a node", href: "/app/earn" },
      { label: "Pricing", href: "/#pricing" },
      { label: "Sealed", href: "/#privacy" },
    ],
  },
  {
    heading: "Developers",
    links: [
      { label: "Documentation", href: "https://docs.inversal.xyz", external: true },
      { label: "Quickstart", href: "https://docs.inversal.xyz/quickstart", external: true },
      { label: "API reference", href: "https://docs.inversal.xyz/api-reference", external: true },
    ],
  },
  {
    heading: "Follow",
    links: [{ label: "X / @inversaldotxyz", href: "https://x.com/inversaldotxyz", external: true }],
  },
];

export function Footer() {
  return (
    <footer className="relative bg-night-2 text-lumen">
      <div aria-hidden className="ribbon-rule absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-10 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl">
              Inversal
            </p>
            <p className="mt-4 max-w-[300px] font-display text-lg leading-[1.5] text-lumen/60 italic">
              Pay the machine, not the middleman.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <p className="font-mono text-[10.5px] tracking-[0.2em] text-lumen/40 uppercase">
                {col.heading}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) =>
                  link.external ? (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[14.5px] font-semibold text-lumen/75 transition-colors hover:text-glow"
                      >
                        {link.label} <span aria-hidden>↗</span>
                      </a>
                    </li>
                  ) : (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[14.5px] font-semibold text-lumen/75 transition-colors hover:text-glow"
                      >
                        {link.label}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-lumen/15 pt-6">
          <p className="mt-4 font-mono text-[10.5px] tracking-[0.14em] text-lumen/30 uppercase">
            © 2026 Inversal · inversal.xyz
          </p>
        </div>
      </div>
    </footer>
  );
}
