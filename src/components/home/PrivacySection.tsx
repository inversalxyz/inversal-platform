import type { ComponentType } from "react";
import { KeyIcon, LockIcon, NoLogsIcon, WalletIcon } from "./icons";
import { SectionTag } from "./ui";

const privacyFeatures: {
  Icon: ComponentType<{ className?: string }>;
  title: string;
  text: string;
}[] = [
  {
    Icon: LockIcon,
    title: "Encrypted at the source",
    text: "Prompts are encrypted with AES-256-GCM before they leave your browser. Nobody on the network can read them. Including us.",
  },
  {
    Icon: KeyIcon,
    title: "One key per job",
    text: "Every job gets its own one-time session key. Workers decrypt in memory, only for the duration of inference.",
  },
  {
    Icon: NoLogsIcon,
    title: "Nothing written down",
    text: "No participant writes logs to persistent storage: not workers, not orchestrators, not the protocol.",
  },
  {
    Icon: WalletIcon,
    title: "A wallet, nothing else",
    text: "To the network you are a wallet address and nothing else. No email, no phone number, no KYC.",
  },
];

export function PrivacySection() {
  return (
    <section id="privacy" className="scroll-mt-16 border-b border-white/10 bg-surface-violet">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
        <SectionTag index="05" label="privacy by architecture" />

        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-xl font-heading text-3xl leading-[1.15] text-white md:text-5xl">
            How Inversal keeps you private
          </h2>
          <p className="max-w-md text-sm leading-6 text-white/55">
            Most products treat privacy as a setting. Inversal treats it as
            a guarantee enforced by the architecture, because a setting can be
            removed in a terms update and an architecture cannot.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px bg-white/10 md:grid-cols-2">
          {privacyFeatures.map((feature, i) => (
            <div key={feature.title} className="flex gap-6 bg-surface-violet p-8">
              <div className="flex flex-col items-center gap-4">
                <span className="font-mono text-[11px] tracking-[0.2em] text-neon">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="w-px flex-1 bg-white/10" />
              </div>
              <div>
                <feature.Icon className="h-10 w-10 text-neon" />
                <h3 className="mt-5 font-heading text-lg text-white">{feature.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-white/60">
                  {feature.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
