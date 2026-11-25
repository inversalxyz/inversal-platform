import type { ComponentType } from "react";
import { ApiSpot, ChatSpot, GpuSpot, InfoIcon } from "./icons";
import { SectionTag } from "./ui";

interface FeatureCard {
  Spot: ComponentType<{ className?: string }>;
  tag: string;
  title: string;
  description: string;
  disclaimer?: string;
  wide?: boolean;
}

const features: FeatureCard[] = [
  {
    Spot: ChatSpot,
    tag: "chat",
    title: "Chat without a trace",
    description:
      "Ask anything of open models like Llama, Qwen, and DeepSeek. Prompts are encrypted before they leave your browser, and sessions vanish when you close the tab.",
    disclaimer: "No account, no logs, no filters.",
    wide: true,
  },
  {
    Spot: GpuSpot,
    tag: "earn",
    title: "Your GPU has a day job now",
    description:
      "Register your hardware from a browser tab or run the native node. Take inference jobs and watch USDC land in your wallet the moment each one settles.",
  },
  {
    Spot: ApiSpot,
    tag: "build",
    title: "Change one line, keep your code",
    description:
      "An OpenAI-compatible API served by the decentralized network. Point your client at api.inversal.xyz and every charge maps to a transaction you can audit.",
  },
];

export function FeaturesSection() {
  return (
    <section id="network" className="scroll-mt-16 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
        <SectionTag index="01" label="the open network" />

        <h2 className="mt-6 max-w-3xl font-heading text-3xl leading-[1.15] text-white md:text-5xl">
          One network. Three doors in.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-px bg-white/10 md:grid-cols-2">
          {features.map((feature) => (
            <article
              key={feature.title}
              className={`group relative flex flex-col justify-between bg-background p-8 transition-colors hover:bg-white/[0.03] ${
                feature.wide ? "md:col-span-2 md:flex-row md:items-center md:gap-12" : ""
              }`}
            >
              <div className={feature.wide ? "md:max-w-xl" : ""}>
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-neon">
                  /{feature.tag}
                </p>
                <h3 className="mt-4 font-heading text-xl text-white md:text-2xl">
                  {feature.title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-white/60">
                  {feature.description}
                </p>
                {feature.disclaimer && (
                  <p className="mt-4 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white/40">
                    <InfoIcon className="h-3 w-3 flex-shrink-0" />
                    {feature.disclaimer}
                  </p>
                )}
              </div>
              <feature.Spot
                className={`mt-8 h-28 w-28 shrink-0 text-neon opacity-80 transition-opacity group-hover:opacity-100 md:mt-0 ${
                  feature.wide ? "md:h-36 md:w-36" : "self-end"
                }`}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
