import { PixelButton, SectionTag } from "./ui";

const tiers = [
  { tier: "Lite", models: "1B-3B quantized", price: "2 credits", usd: "$0.02" },
  { tier: "Standard", models: "7B-8B", price: "8 credits", usd: "$0.08" },
  { tier: "Pro", models: "13B-27B", price: "18 credits", usd: "$0.18" },
  { tier: "Max", models: "70B and up", price: "40 credits", usd: "$0.40" },
];

export function PricingSection() {
  return (
    <section id="pricing" className="scroll-mt-16 border-b border-white/10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-24">
        {/* Left: pitch */}
        <div>
          <SectionTag index="02" label="pricing" />
          <h2 className="mt-6 font-heading text-3xl leading-[1.15] text-white md:text-5xl">
            Inference from 2&nbsp;credits a&nbsp;job
          </h2>
          <p className="mt-6 text-base leading-7 text-white/70">
            1 credit = $0.01, paid in USDC. Credits never expire, and long-form
            streaming completions bill per 1,000 output tokens.
          </p>
          <p className="mt-4 text-sm leading-6 text-white/50">
            Workers receive 75% of each job&apos;s value, rising to 85% when
            staked. The rest funds the treasury, and every settlement is a
            public transaction on Solana.
          </p>
          <div className="mt-8">
            <PixelButton href="/app/wallets">Buy credits</PixelButton>
          </div>
        </div>

        {/* Right: rate card */}
        <div className="self-center border border-white/15">
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
              rate card
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neon">
              1 credit = $0.01
            </span>
          </div>
          <table className="w-full text-left">
            <tbody>
              {tiers.map((row) => (
                <tr key={row.tier} className="border-b border-white/10 last:border-b-0">
                  <td className="px-5 py-5 font-heading text-lg text-neon">{row.tier}</td>
                  <td className="px-5 py-5 text-sm text-white/80">{row.models}</td>
                  <td className="px-5 py-5 text-right font-mono text-sm text-white">
                    {row.price}{" "}
                    <span className="text-white/40">({row.usd})</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
