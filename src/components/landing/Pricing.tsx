const costs: { item: string; amount: string; setBy: string; goesTo: string; highlight?: boolean }[] = [
  { item: "The answer", amount: "Per million tokens", setBy: "Each node, in public", goesTo: "The node, 100%" },
  { item: "Protocol fee", amount: "0%", setBy: "Inversal", goesTo: "Nobody", highlight: true },
  { item: "Network fee", amount: "Per tab, not per answer", setBy: "Solana", goesTo: "Solana" },
  { item: "Unspent deposit", amount: "Whatever is left", setBy: "You", goesTo: "Back to your wallet" },
];

export function Pricing() {
  return (
    <section id="pricing" className="border-b border-lumen/15">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 lg:py-28">
        <h2 className="reveal max-w-[620px] text-4xl leading-[1.1] text-lumen sm:text-5xl">
          The node names a price. <em className="ribbon-text">You pay that price.</em>
        </h2>

        <div className="reveal mt-12 overflow-x-auto lg:mt-16">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-y border-lumen/20 font-mono text-[10.5px] tracking-[0.18em] text-lumen/50 uppercase">
                <th className="py-3 pr-4 font-medium">What you pay for</th>
                <th className="py-3 pr-4 font-medium">How much</th>
                <th className="py-3 pr-4 font-medium">Set by</th>
                <th className="py-3 font-medium">Goes to</th>
              </tr>
            </thead>
            <tbody>
              {costs.map((c) => (
                <tr
                  key={c.item}
                  className={`border-b border-lumen/15 ${c.highlight ? "bg-gradient-to-r from-glow/[0.13] via-glow/[0.04] to-transparent" : ""}`}
                >
                  <td className={`py-5 pr-4 font-display text-2xl text-lumen ${c.highlight ? "border-l-2 border-glow pl-4" : ""}`}>
                    {c.item}
                  </td>
                  <td className="py-5 pr-4">
                    {c.highlight ? (
                      <span className="ribbon-text font-display text-6xl leading-none italic">{c.amount}</span>
                    ) : (
                      <span className="font-mono text-[15px] text-lumen">{c.amount}</span>
                    )}
                  </td>
                  <td className="py-5 pr-4 text-[15px] font-medium text-lumen/70">{c.setBy}</td>
                  <td className="py-5 font-mono text-sm text-aqua">{c.goesTo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-8 max-w-[640px] text-[15px] leading-[1.65] font-medium text-lumen/65">
          No subscription and no seats. Your router compares prices on every
          request and stops at the daily limit you set. Network fees apply when
          you open, top up or close a tab. Signing for an answer is free.
        </p>
      </div>
    </section>
  );
}
