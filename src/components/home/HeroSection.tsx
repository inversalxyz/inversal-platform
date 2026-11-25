import { CornerMarks, PixelButton } from "./ui";

const stats = [
  { label: "workers online", value: "62", detail: "12 countries" },
  { label: "jobs settled", value: "211", detail: "on-chain" },
  { label: "median latency", value: "192ms", detail: "first token" },
  { label: "paid to workers", value: "$600+", detail: "USDC" },
];

export function HeroSection() {
  return (
    <section className="px-dot-grid relative border-b border-white/10">
      {/* Violet glow bleeding up from the grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 70% 100%, rgba(139,92,246,0.14), transparent 70%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 pb-20 pt-24 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20 lg:pb-28 lg:pt-32">
        {/* Left: statement */}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/45">
            <span className="text-neon">[</span> open beta · solana · mainnet-beta{" "}
            <span className="text-neon">]</span>
          </p>

          <h1 className="mt-8 font-heading text-4xl leading-[1.08] text-white sm:text-5xl lg:text-[64px]">
            AI on everyone&apos;s GPUs,
            <br />
            <span className="text-neon">settled on-chain.</span>
          </h1>

          <p className="mt-8 max-w-[560px] text-base leading-7 text-white/70">
            Five companies currently decide what you can ask an AI, keep a copy
            of everything you say, and set the price. We built Inversal
            because none of that is necessary. Chat with open-weight models, pay
            per job from any Solana wallet, and audit every settlement on
            Solana.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <PixelButton href="/app/chat">Start chatting</PixelButton>
            <PixelButton href="/app/earn" variant="outline">
              Plug in your GPU
            </PixelButton>
          </div>
        </div>

        {/* Right: network snapshot panel */}
        <div className="relative self-center border border-white/15 bg-background/80">
          <CornerMarks />
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
              network / snapshot
            </span>
            <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-neon">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon" />
              live
            </span>
          </div>

          <dl>
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex items-baseline justify-between border-b border-white/10 px-5 py-4 last:border-b-0"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
                  {s.label}
                </dt>
                <dd className="text-right">
                  <span className="font-heading text-2xl text-white">{s.value}</span>
                  <span className="ml-3 font-mono text-[11px] uppercase tracking-[0.15em] text-neon">
                    {s.detail}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="px-5 py-3 font-mono text-[11px] text-white/35">
            <span className="text-neon">$</span> every number resolves to an
            on-chain receipt<span className="px-blink text-neon">▌</span>
          </div>
        </div>
      </div>
    </section>
  );
}
