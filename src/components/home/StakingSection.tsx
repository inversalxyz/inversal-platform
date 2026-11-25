import Link from "next/link";

export function StakingSection() {
  return (
    <section className="border-b border-white/10 bg-neon">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-16 lg:flex-row lg:items-center lg:justify-between lg:py-20">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/80">
            06 — staking
          </p>
          <h2 className="mt-5 font-heading text-3xl leading-[1.15] text-white md:text-4xl">
            Stake $INVERSAL and earn a share of every job the network settles
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-6 text-white/85">
            Half of protocol fees pay stakers in USDC. The other half buys back
            and burns $INVERSAL every week, in public. You don&apos;t need a GPU
            to stake — lock 30, 90, or 180 days for up to a 1.5x multiplier.
          </p>
        </div>
        <Link
          href="/app/earn"
          className="inline-flex shrink-0 items-center gap-2 bg-[#00050e] px-8 py-4 font-mono text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-black"
        >
          Start staking <span aria-hidden>▸</span>
        </Link>
      </div>
    </section>
  );
}
