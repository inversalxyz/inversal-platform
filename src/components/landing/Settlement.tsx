const steps = [
  { n: "1", title: "Open", copy: "Your wallet opens a tab with a node and deposits USDC. The Solana program holds it, not the node and not us." },
  { n: "2", title: "Ask", copy: "Your router sends the request straight to the node, and the answer streams back." },
  { n: "3", title: "Sign", copy: "Your computer signs the new running total. That is your receipt. No transaction, no network fee." },
  { n: "4", title: "Redeem", copy: "The node submits the latest total whenever it likes, and the program pays it in full." },
  { n: "5", title: "Close", copy: "Close the tab and what you did not spend returns to your wallet within about 24 hours." },
];

export function Settlement() {
  return (
    <section className="grain relative overflow-hidden border-b border-lumen/15 bg-abyss text-lumen">
      <div aria-hidden className="absolute top-1/2 left-1/2 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow/15 blur-[150px]" />

      <div className="relative z-[2] mx-auto max-w-6xl px-5 py-20 md:px-8 lg:py-28">
        <h2 className="reveal max-w-[680px] text-4xl leading-[1.1] sm:text-5xl">
          One deposit, many answers,{" "}
          <em className="text-lumen/70">one settlement.</em>
        </h2>

        <ol className="reveal relative mt-14 grid grid-cols-1 gap-10 lg:mt-20 lg:grid-cols-5 lg:gap-6">
          {/* the route: horizontal on wide screens, vertical on narrow ones */}
          <div aria-hidden className="route-track absolute top-7 right-[calc((100%-96px)/5-28px)] left-7 hidden h-px overflow-hidden lg:block">
            <span className="route-pulse" />
          </div>
          <div aria-hidden className="route-track absolute top-7 bottom-7 left-7 w-px overflow-hidden lg:hidden">
            <span className="route-pulse route-pulse--down" />
          </div>

          {steps.map((step) => (
            <li key={step.n} className="relative grid grid-cols-[56px_1fr] gap-5 lg:block">
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-glow/60 bg-abyss font-display text-2xl text-lumen shadow-[0_0_28px_-4px_rgb(168_85_247/0.7)]">
                {step.n}
              </span>
              <div>
                <h3 className="text-2xl lg:mt-6">{step.title}</h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] font-medium text-lumen/65 lg:text-[13.5px]">
                  {step.copy}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-14 max-w-[640px] text-[15px] leading-[1.65] font-medium text-lumen/65">
          You risk only what you deposit. The node risks one unpaid answer.
          Opening, redeeming and closing are public Solana transactions.
        </p>
      </div>
    </section>
  );
}
