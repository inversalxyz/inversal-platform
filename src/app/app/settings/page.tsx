"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useCredits } from "@/context/CreditsContext";

const ROUTER_URL = "http://127.0.0.1:4480/v1";

const OUTLINE_BTN = "rounded-full border border-lumen/25 px-4 py-2 text-[13px] font-semibold text-lumen transition-colors hover:bg-raised";
const DESTRUCTIVE_BTN = "rounded-full border border-red-400/30 bg-red-400/10 px-2.5 py-1 text-[12px] font-semibold text-red-400 transition-colors hover:bg-red-400/20";
const MONO_LABEL = "font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/50";

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-lumen/15">
      <div className="pt-5 pb-4">
        <h2 className="font-display text-xl text-lumen">{title}</h2>
        {description && <p className="mt-1 text-[12.5px] text-lumen/45">{description}</p>}
      </div>
      <div className="pb-8">{children}</div>
    </div>
  );
}

const ROUTER_STEPS = [
  { label: "Install", command: "npm install -g inversal" },
  { label: "Start with a $5 daily limit", command: "inversal router --daily-limit 5" },
];

export default function SettingsPage() {
  const supabase = createClient();
  const { credits, totalSpent } = useCredits();

  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) return;
      setUserId(user.id);
      setUserEmail(user.email ?? "");
    });
  }, [supabase]);

  async function copyRouterUrl() {
    await navigator.clipboard.writeText(ROUTER_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="mx-auto max-w-[720px] p-6 space-y-2">

      {/* Account */}
      <Section title="Account" description="The basics of your Inversal account.">
        <div className="space-y-3">
          {[
            { label: "Email",   value: userEmail || "-" },
            { label: "User ID", value: userId ?? "-", mono: true },
          ].map(row => (
            <div key={row.label}>
              <label className={`mb-1.5 block ${MONO_LABEL}`}>{row.label}</label>
              <div className="flex items-center rounded-sm border border-lumen/15 bg-night-2 px-3.5 py-2.5">
                <span className={`flex-1 truncate text-lumen/60 ${row.mono ? "font-mono text-[12px]" : "text-[13px]"}`}>
                  {row.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Balance */}
      <Section title="Balance" description="What you have available and what you have spent, in USDC.">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-lumen/15 bg-lumen/15">
          {[
            { label: "Available", value: credits },
            { label: "Spent", value: totalSpent },
          ].map((row) => (
            <div key={row.label} className="bg-night-2 px-5 py-4">
              <p className={MONO_LABEL}>{row.label}</p>
              <p className="mt-2 font-display text-[32px] leading-none text-aqua">${(row.value * 0.01).toFixed(2)}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Router */}
      <Section title="Router" description="Runs on your computer and gives your tools one OpenAI-compatible address.">
        <div className="space-y-3">
          {ROUTER_STEPS.map((step) => (
            <div key={step.command}>
              <p className={`mb-1.5 ${MONO_LABEL}`}>{step.label}</p>
              <code className="block overflow-x-auto rounded-sm border border-lumen/15 bg-night-2 px-3.5 py-2.5 font-mono text-[12.5px] whitespace-nowrap text-lumen/70">
                {step.command}
              </code>
            </div>
          ))}
          <div>
            <p className={`mb-1.5 ${MONO_LABEL}`}>Point your tools here</p>
            <div className="flex items-center gap-3 rounded-sm border border-lumen/15 bg-night-2 px-3.5 py-2">
              <span className="flex-1 truncate font-mono text-[12.5px] text-aqua">{ROUTER_URL}</span>
              <button type="button" onClick={copyRouterUrl} className={OUTLINE_BTN}>
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        </div>
      </Section>

      {/* Danger zone */}
      <Section title="Danger zone">
        <div className="flex items-center justify-between rounded-sm border border-red-400/20 bg-red-400/5 px-4 py-3">
          <div>
            <p className="text-[13px] font-semibold text-lumen/80">Delete account</p>
            <p className="text-[12px] text-lumen/45">Erase this account for good.</p>
          </div>
          <button className={DESTRUCTIVE_BTN}>
            Delete
          </button>
        </div>
      </Section>
    </div>
  );
}
