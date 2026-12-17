import Link from "next/link";

const surfaces = [
  {
    title: "Router",
    tagline: "One address for every tool.",
    description:
      "A small program on your computer with an OpenAI-compatible address. It compares nodes on price, speed and track record, pays the one it picks, and stops at your daily limit.",
    href: "https://docs.inversal.xyz/quickstart",
    cta: "Set it up",
  },
  {
    title: "Node",
    tagline: "Your GPU, your price.",
    description:
      "Put the Inversal node in front of the model server you already run. Customers connect to you directly and pay you in USDC.",
    href: "/app/earn",
    cta: "Run a node",
  },
  {
    title: "Sealed",
    tagline: "Verified hardware, or no request.",
    description:
      "For work you cannot share. Prompts are encrypted to secure hardware your router has checked, so the machine's owner cannot read them.",
    href: "/#privacy",
    cta: "See how",
  },
  {
    title: "Network",
    tagline: "Every node, in the open.",
    description:
      "Models, prices, track records and settled USDC for each listed node, drawn from signed listings and the chain.",
    href: "/app",
    cta: "Look around",
  },
];

export function Surfaces() {
  return (
    <section id="network" className="relative overflow-hidden border-b border-lumen/15">
      <div aria-hidden className="absolute -top-32 left-[-15%] h-[480px] w-[480px] rounded-full bg-glow/10 blur-[120px]" />
      <div className="reveal relative mx-auto max-w-6xl px-5 pt-20 pb-0 md:px-8 lg:pt-28">
        <h2 className="max-w-[640px] text-4xl leading-[1.1] text-lumen sm:text-5xl">
          Your computer. Their GPU. <em className="ribbon-text">Nothing in between.</em>
        </h2>
      </div>

      <div className="relative mx-auto mt-12 max-w-6xl lg:mt-16">
        {surfaces.map((s) => (
          <Link
            key={s.title}
            href={s.href}
            className="sheen reveal group grid grid-cols-1 items-baseline gap-x-6 border-t border-lumen/15 px-5 py-8 outline-none md:grid-cols-[260px_1fr_auto] md:px-8 lg:py-10"
          >
            <h3 className="text-4xl text-lumen transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl">
              {s.title}
            </h3>
            <div className="mt-4 md:mt-0">
              <p className="font-display text-xl text-lumen/85 italic">{s.tagline}</p>
              <p className="mt-2 max-w-[520px] text-[15px] leading-[1.6] font-medium text-lumen/65">
                {s.description}
              </p>
            </div>
            <span className="hidden text-[15px] font-bold text-lumen/50 transition-all group-hover:translate-x-1.5 group-hover:text-glow md:block">
              {s.cta} →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
