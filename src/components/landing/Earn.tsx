import Link from "next/link";
import { Art } from "./Art";

const paths = [
  {
    label: "Set it up",
    sub: "Works with your model server",
    steps: [
      "Keep the model server you use: vLLM, SGLang, Ollama or llama.cpp",
      "Run inversal node init to give the node its own key",
      "Run inversal node list to publish your models and prices",
    ],
    note: "Your main wallet stays offline.",
  },
  {
    label: "Get paid",
    sub: "USDC · straight to your wallet",
    steps: [
      "Requests arrive directly from customers' computers",
      "Each answer adds to a signed total only you can redeem",
      "Redeem whenever you like; the program pays it in full",
    ],
    note: "You carry the risk of one unpaid answer at most.",
  },
];

export function Earn() {
  return (
    <section id="earn" className="grain relative overflow-hidden border-b border-lumen/15 bg-night-2">
      <Art name="earn" imgClassName="opacity-50" />
      <div aria-hidden className="absolute -right-40 bottom-[-20%] h-[560px] w-[560px] rounded-full bg-aqua/10 blur-[140px]" />
      <div aria-hidden className="absolute -top-20 left-1/3 h-[420px] w-[420px] rounded-full bg-glow/15 blur-[130px]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-night-2 via-night-2/60 to-night-2" />
      <div className="relative z-[2] mx-auto max-w-6xl px-5 py-20 md:px-8 lg:py-28">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.12em] text-aqua uppercase">
              For GPU owners
            </p>
            <h2 className="mt-4 max-w-[560px] text-4xl leading-[1.1] text-lumen sm:text-5xl">
              Set your price. <em className="ribbon-text">Keep all of it.</em>
            </h2>
          </div>
          <Link
            href="/app/earn"
            className="btn-glow flex h-12 items-center rounded-full px-7 text-[15px] font-bold"
          >
            Set up a node
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2">
          {paths.map((path) => (
            <div key={path.label} className="glass-card reveal p-7 lg:p-9">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h3 className="text-3xl text-lumen">{path.label}</h3>
                <p className="font-mono text-[10.5px] tracking-[0.08em] text-aqua uppercase">
                  {path.sub}
                </p>
              </div>
              <ol className="mt-6 space-y-4">
                {path.steps.map((step, i) => (
                  <li key={step} className="flex gap-4 border-t border-dashed border-lumen/20 pt-4">
                    <span className="font-display text-xl text-glow">{i + 1}.</span>
                    <span className="text-[15px] leading-[1.6] font-medium text-lumen/75">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 font-display text-lg text-lumen/60 italic">{path.note}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-[720px] text-[15px] leading-[1.65] font-medium text-lumen/65">
          You choose the models, the prices and the hours. There is no minimum
          stake, no approval step and no revenue share. A steady track record
          brings you more requests.
        </p>
      </div>
    </section>
  );
}
