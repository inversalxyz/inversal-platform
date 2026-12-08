"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";

type Model = {
  slug: string;
  name: string;
  tier: string;
  credits_per_request: number;
};

type Provider = {
  id: string;
  display_name: string;
  tier: string;
  gpu_model: string | null;
  vram_gb: number | null;
  status: string;
  reputation_score: number;
  total_jobs_completed: number;
  total_earned_usdc: number;
  inversal_staked: number;
  uptime_pct: number;
  hosted_models: string[];
  payout_wallet: string | null;
  created_at: string;
};

type RecentJob = {
  id: string;
  model_name: string;
  status: string;
  output_tokens: number;
  provider_payout: number;
  created_at: string;
};

const INPUT =
  "w-full rounded-sm border border-lumen/20 bg-night-2 px-3 py-2.5 text-[14px] text-lumen placeholder:text-lumen/30 focus:border-glow focus:outline-none";
const LABEL =
  "mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/50";

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  return h < 24 ? `${h}h ago` : `${Math.floor(h / 24)}d ago`;
}

const REPUTATION_TIERS = [
  { min: 800, label: "Elite",       color: "text-glow" },
  { min: 600, label: "Trusted",     color: "text-aqua" },
  { min: 400, label: "Established", color: "text-lumen/70" },
  { min: 0,   label: "New",         color: "text-lumen/45" },
];

function repTier(score: number) {
  return REPUTATION_TIERS.find(t => score >= t.min) ?? REPUTATION_TIERS[REPUTATION_TIERS.length - 1];
}

export default function EarnPage() {
  const supabase = createClient();

  const [provider, setProvider] = useState<Provider | null>(null);
  const [models, setModels] = useState<Model[]>([]);
  const [recentJobs, setRecentJobs] = useState<RecentJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [toggling, setToggling] = useState(false);
  const [saving, setSaving] = useState(false);
  const [registrationError, setRegistrationError] = useState<string | null>(null);

  const [form, setForm] = useState({
    display_name: "",
    tier: "native",
    gpu_model: "",
    vram_gb: "",
    hosted_models: [] as string[],
    payout_wallet: "",
  });

  const load = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    setUserId(user.id);

    const [providerRes, modelsRes] = await Promise.all([
      supabase.from("providers")
        .select("id, display_name, tier, gpu_model, vram_gb, status, reputation_score, total_jobs_completed, total_earned_usdc, inversal_staked, uptime_pct, hosted_models, payout_wallet, created_at")
        .eq("user_id", user.id).single(),
      supabase.from("models").select("slug, name, tier, credits_per_request")
        .eq("is_active", true).order("credits_per_request"),
    ]);

    setProvider(providerRes.data ?? null);
    setModels(modelsRes.data ?? []);

    if (providerRes.data) {
      const jobsRes = await supabase.from("jobs")
        .select("id, model_name, status, output_tokens, provider_payout, created_at")
        .eq("provider_id", providerRes.data.id)
        .order("created_at", { ascending: false }).limit(5);
      setRecentJobs(jobsRes.data ?? []);
    }
    setLoading(false);
  }, [supabase]);

  useEffect(() => { load(); }, [load]);

  function toggleModel(slug: string) {
    setForm(prev => ({
      ...prev,
      hosted_models: prev.hosted_models.includes(slug)
        ? prev.hosted_models.filter(s => s !== slug)
        : [...prev.hosted_models, slug],
    }));
  }

  async function register() {
    if (!userId) return;
    if (!form.display_name.trim()) { setRegistrationError("Give your node a name."); return; }
    if (form.hosted_models.length === 0) { setRegistrationError("Pick at least one model to serve."); return; }
    setSaving(true);
    setRegistrationError(null);
    const { error } = await supabase.from("providers").insert({
      user_id: userId, display_name: form.display_name.trim(), tier: form.tier,
      gpu_model: form.gpu_model.trim() || null, vram_gb: form.vram_gb ? parseInt(form.vram_gb) : null,
      hosted_models: form.hosted_models, payout_wallet: form.payout_wallet.trim() || null, status: "offline",
    });
    if (error) { setRegistrationError(error.message); } else { await load(); }
    setSaving(false);
  }

  async function toggleStatus() {
    if (!provider || toggling) return;
    setToggling(true);
    const newStatus = provider.status === "online" ? "offline" : "online";
    const { error } = await supabase.from("providers")
      .update({ status: newStatus, updated_at: new Date().toISOString() }).eq("id", provider.id);
    if (!error) setProvider(prev => prev ? { ...prev, status: newStatus } : null);
    setToggling(false);
  }

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-lumen/15 border-t-aqua" />
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="mx-auto p-6 max-w-[680px] space-y-6">
        <div>
          <h1 className="text-3xl text-lumen">Run a node</h1>
          <p className="mt-2 text-[14px] text-lumen/70 leading-relaxed">
            Put your GPU on the network, set your own prices and get paid in USDC. You keep everything
            you charge; the protocol fee is 0%.
          </p>
        </div>

        {/* Form */}
        <div className="rounded-sm border border-lumen/15 bg-raised overflow-hidden">
          <div className="border-b border-lumen/15 px-5 py-3.5">
            <h2 className="text-lg text-lumen">Node details</h2>
          </div>
          <div className="p-5 space-y-4">
            <div>
              <label className={LABEL}>Display name</label>
              <input value={form.display_name} onChange={e => setForm(p => ({ ...p, display_name: e.target.value }))}
                placeholder="e.g. RTX-4090-Berlin"
                className={INPUT} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={LABEL}>GPU model (optional)</label>
                <input value={form.gpu_model} onChange={e => setForm(p => ({ ...p, gpu_model: e.target.value }))}
                  placeholder="RTX 4090"
                  className={INPUT} />
              </div>
              <div>
                <label className={LABEL}>VRAM (GB)</label>
                <input type="number" value={form.vram_gb} onChange={e => setForm(p => ({ ...p, vram_gb: e.target.value }))}
                  placeholder="24"
                  className={INPUT} />
              </div>
            </div>

            <div>
              <label className={`${LABEL} mb-2`}>Models you&apos;ll serve</label>
              <div className="grid grid-cols-2 gap-2">
                {models.map(m => {
                  const checked = form.hosted_models.includes(m.slug);
                  return (
                    <label key={m.slug}
                      className={`flex items-center gap-2.5 cursor-pointer rounded-sm border p-2.5 transition-colors ${checked
                        ? "border-glow bg-glow/10"
                        : "border-lumen/15 hover:bg-night-2"}`}>
                      <input type="checkbox" checked={checked} onChange={() => toggleModel(m.slug)} className="accent-glow" />
                      <div>
                        <p className="text-[12px] font-medium text-lumen">{m.name}</p>
                        <p className="font-mono text-[10px] text-lumen/45">{m.tier}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <label className={LABEL}>Payout wallet (Solana)</label>
              <input value={form.payout_wallet} onChange={e => setForm(p => ({ ...p, payout_wallet: e.target.value }))}
                placeholder="e.g. GvW7yQeVh4t9c2LXK1mZpDnR8sBqUxAoE5fJdN3kTiwM"
                className={`${INPUT} font-mono text-[13px]`} />
              <p className="mt-1 text-[11px] text-lumen/45">Your USDC is paid to this address.</p>
            </div>

            {registrationError && (
              <div className="rounded-sm border border-red-400/30 bg-red-400/10 px-3 py-2.5">
                <p className="text-[12px] text-red-400">{registrationError}</p>
              </div>
            )}

            <button onClick={register} disabled={saving}
              className="w-full rounded-full bg-glow px-6 py-3 text-[14px] font-bold text-night transition-colors hover:bg-lumen disabled:opacity-50 disabled:cursor-not-allowed">
              {saving ? "Setting up..." : "Add node"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const tier = repTier(provider.reputation_score);

  return (
    <div className="mx-auto p-6 space-y-6 max-w-[1000px]">

      {/* Provider header */}
      <div className="rounded-sm border border-lumen/15 bg-night-2 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl text-lumen">{provider.display_name}</h1>
              <span className={`rounded-full border border-lumen/25 bg-night px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${tier.color}`}>
                {tier.label}
              </span>
            </div>
            <p className="mt-1.5 font-mono text-[11px] text-lumen/45">
              {`Inversal node${provider.gpu_model ? ` · ${provider.gpu_model}` : ""}${provider.vram_gb ? ` · ${provider.vram_gb}GB VRAM` : ""}`}
            </p>
          </div>

          <button onClick={toggleStatus} disabled={toggling}
            className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] transition-colors ${provider.status === "online"
              ? "border border-lumen/25 font-semibold text-lumen hover:bg-raised"
              : "bg-glow font-bold text-night hover:bg-lumen"}`}>
            <span className={`h-2 w-2 rounded-full ${provider.status === "online" ? "animate-pulse bg-aqua" : "bg-night/50"}`} />
            {toggling ? "Updating..." : provider.status === "online" ? "Online · Click to pause" : "Offline · Click to go live"}
          </button>
        </div>

        {/* Key metrics */}
        <div className="mt-6 grid grid-cols-2 border-t border-lumen/15 sm:grid-cols-4 sm:divide-x sm:divide-lumen/15">
          {[
            { label: "Track record",     value: `${provider.reputation_score}/1000`, accent: false },
            { label: "Jobs served",    value: provider.total_jobs_completed.toLocaleString(), accent: false },
            { label: "Total earned",   value: `$${Number(provider.total_earned_usdc).toFixed(2)} USDC`, accent: true },
            { label: "Uptime",         value: `${Number(provider.uptime_pct).toFixed(1)}%`, accent: true },
          ].map((row) => (
            <div key={row.label} className="py-4 sm:px-5 sm:first:pl-0">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/50">{row.label}</p>
              <p className={`mt-1.5 font-display text-3xl leading-none ${row.accent ? "text-aqua" : "text-lumen"}`}>{row.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        {/* Recent jobs */}
        <div className="lg:col-span-2 rounded-sm border border-lumen/15 bg-raised overflow-hidden">
          <div className="border-b border-lumen/15 px-5 py-3.5">
            <h2 className="text-lg text-lumen">Recent requests</h2>
          </div>
          {recentJobs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center px-6">
              <p className="text-[13px] text-lumen/45">
                {provider.status === "online"
                  ? "Waiting for the next request..."
                  : "You're offline. Go live to receive requests."}
              </p>
              {provider.status === "offline" && (
                <button onClick={toggleStatus} className="mt-4 rounded-full bg-glow px-5 py-2 text-[13px] font-bold text-night transition-colors hover:bg-lumen">
                  Go live
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-lumen/15">
              {recentJobs.map((job) => (
                <div key={job.id} className="flex items-center justify-between px-5 py-3 hover:bg-night-2 transition-colors">
                  <div>
                    <p className="text-[13px] font-medium text-lumen">{job.model_name}</p>
                    <p className="mt-0.5 font-mono text-[10.5px] text-lumen/45">{timeAgo(job.created_at)}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[11px] text-lumen/45">{job.output_tokens} tok</span>
                    <span className="font-mono text-[13px] text-aqua">
                      +${Number(job.provider_payout).toFixed(4)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info panel */}
        <div className="space-y-4">

          {/* Staking */}
          <div className="rounded-sm border border-lumen/15 bg-raised overflow-hidden">
            <div className="border-b border-lumen/15 px-5 py-3.5">
              <h2 className="text-lg text-lumen">Earnings and bond</h2>
            </div>
            <div className="p-5 space-y-3">
              <div className="flex justify-between border-b border-lumen/10 pb-3">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/50">Bonded</span>
                <span className="font-mono text-[13px] text-lumen">
                  {Number(provider.inversal_staked).toLocaleString()} $INVERSAL
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/50">You keep</span>
                <span className="font-mono text-[13px] text-lumen">
                  100%
                </span>
              </div>
              {Number(provider.inversal_staked) === 0 && (
                <div className="rounded-sm border border-glow/25 bg-glow/10 px-3 py-2.5">
                  <p className="text-[12px] text-lumen/70 leading-relaxed">
                    A bond is optional. It counts toward your track record and never changes what you keep.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Hosted models */}
          <div className="rounded-sm border border-lumen/15 bg-raised overflow-hidden">
            <div className="border-b border-lumen/15 px-5 py-3.5">
              <h2 className="text-lg text-lumen">Models you host</h2>
            </div>
            <div className="p-3 space-y-1">
              {provider.hosted_models.length === 0 ? (
                <p className="px-2 py-2 text-[12px] text-lumen/45">Nothing selected yet.</p>
              ) : (
                provider.hosted_models.map(slug => {
                  const m = models.find(x => x.slug === slug);
                  return (
                    <div key={slug} className="flex items-center justify-between rounded-sm bg-night-2 px-3 py-2">
                      <span className="text-[12px] font-medium text-lumen">{m?.name ?? slug}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-lumen/45">{m?.tier}</span>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Wallet */}
          <div className="rounded-sm border border-lumen/15 bg-raised overflow-hidden">
            <div className="border-b border-lumen/15 px-5 py-3.5">
              <h2 className="text-lg text-lumen">Payout wallet</h2>
            </div>
            <div className="p-5">
              {provider.payout_wallet ? (
                <p className="font-mono text-[12px] text-aqua break-all">{provider.payout_wallet}</p>
              ) : (
                <p className="text-[12px] text-lumen/45">No wallet on file. Add one so your USDC has somewhere to land.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
