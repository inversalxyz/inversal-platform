"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useCredits } from "@/context/CreditsContext";

type Job = {
  id: string;
  model_name: string;
  tier: string;
  status: string;
  output_tokens: number;
  credits_charged: number;
  tx_hash: string | null;
  created_at: string;
};

type Provider = {
  id: string;
  display_name: string;
  tier: string;
  status: string;
  reputation_score: number;
  total_jobs_completed: number;
  total_earned_usdc: number;
  gpu_model: string | null;
};

type NetworkStats = {
  active_providers: number;
  total_jobs_today: number;
  jobs_per_hour: number;
  avg_latency_ms: number;
  total_usdc_paid_today: number;
};

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; classes: string }> = {
    completed: { label: "Completed", classes: "bg-aqua/10 text-aqua" },
    running:   { label: "Running",   classes: "bg-glow/15 text-glow" },
    pending:   { label: "Pending",   classes: "bg-lumen/10 text-lumen/50" },
    failed:    { label: "Failed",    classes: "bg-red-400/10 text-red-400" },
    disputed:  { label: "Disputed",  classes: "bg-red-400/10 text-red-400" },
  };
  const s = map[status] ?? map.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${s.classes}`}>
      <span className="h-1 w-1 rounded-full bg-current" />
      {s.label}
    </span>
  );
}

export default function DashboardPage() {
  const supabase = createClient();
  const { credits, loading: creditsLoading } = useCredits();

  const [jobs, setJobs] = useState<Job[]>([]);
  const [provider, setProvider] = useState<Provider | null>(null);
  const [networkStats, setNetworkStats] = useState<NetworkStats | null>(null);
  const [jobsToday, setJobsToday] = useState(0);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const [jobsRes, countRes, providerRes, statsRes] = await Promise.all([
      supabase.from("jobs")
        .select("id, model_name, tier, status, output_tokens, credits_charged, tx_hash, created_at")
        .eq("user_id", user.id).order("created_at", { ascending: false }).limit(6),
      supabase.from("jobs")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id).gte("created_at", todayStart.toISOString()),
      supabase.from("providers")
        .select("id, display_name, tier, status, reputation_score, total_jobs_completed, total_earned_usdc, gpu_model")
        .eq("user_id", user.id).single(),
      supabase.from("network_stats")
        .select("active_providers, total_jobs_today, jobs_per_hour, avg_latency_ms, total_usdc_paid_today").single(),
    ]);

    setJobs(jobsRes.data ?? []);
    setJobsToday(countRes.count ?? 0);
    setProvider(providerRes.data ?? null);
    setNetworkStats(statsRes.data ?? null);
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    load();
    const channel = supabase.channel("dashboard-realtime")
      .on("postgres_changes", { event: "*", schema: "public", table: "jobs" }, load)
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [load, supabase]);

  const statsLoading = loading || creditsLoading;

  return (
    <div className="mx-auto p-4 sm:p-6 space-y-4 sm:space-y-6 max-w-[1200px]">

      {/* Stats row */}
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-lumen/15 bg-lumen/15 min-[420px]:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Balance",
            value: statsLoading ? "-" : `$${(credits * 0.01).toFixed(2)}`,
            sub: "USDC",
            dot: "bg-glow",
          },
          {
            label: "Jobs today",
            value: statsLoading ? "-" : jobsToday.toString(),
            sub: jobs.length > 0 ? `Last: ${timeAgo(jobs[0].created_at)}` : "None yet",
            dot: "bg-lumen/40",
          },
          {
            label: "USDC earned",
            value: statsLoading ? "-" : provider ? `$${Number(provider.total_earned_usdc).toFixed(2)}` : "-",
            sub: provider ? `${provider.total_jobs_completed.toLocaleString()} jobs completed` : "No node yet",
            dot: "bg-aqua",
          },
          {
            label: "Nodes online",
            value: statsLoading ? "-" : (networkStats?.active_providers ?? 0).toLocaleString(),
            sub: `${(networkStats?.jobs_per_hour ?? 0).toLocaleString()} jobs per hour`,
            dot: "bg-aqua",
          },
        ].map((s) => (
          <div key={s.label} className="bg-night-2 p-5">
            <div className="flex items-center gap-1.5 mb-3">
              <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/50">{s.label}</p>
            </div>
            <p className="font-display text-3xl leading-none text-lumen">{s.value}</p>
            <p className="mt-2 text-[12px] text-lumen/45">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Quick start */}
      {!loading && jobs.length === 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Link href="/app/chat"
            className="group flex flex-col gap-3 rounded-sm bg-glow p-6 transition-colors hover:bg-lumen">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-night/15">
              <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5 text-night">
                <path d="M3 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H7l-4 3V4z"
                  stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p className="text-[15px] font-bold text-night">Start a chat</p>
              <p className="mt-0.5 text-[13px] font-medium text-night/70">
                Pick an open-weight model and see the price before you send.
              </p>
            </div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-night/50 transition-colors group-hover:text-night">
              Open Chat
            </p>
          </Link>

          <Link href="/app/earn"
            className="group flex flex-col gap-3 rounded-sm border border-lumen/15 bg-night-2 p-6 transition-colors hover:bg-raised">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-aqua/10">
              <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5 text-aqua">
                <rect x="2" y="6" width="16" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="13.5" cy="11" r="1.5" stroke="currentColor" strokeWidth="1.4" />
                <path d="M6 11h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <p className="text-[15px] font-semibold text-lumen">Run a node</p>
              <p className="mt-0.5 text-[13px] text-lumen/45">
                Set your own prices, get paid in USDC and keep all of it.
              </p>
            </div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/30 group-hover:text-lumen/70 transition-colors">
              Go to Earn
            </p>
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        {/* Recent jobs */}
        <div className="lg:col-span-2 rounded-sm border border-lumen/15 bg-night-2 overflow-hidden">
          <div className="flex items-baseline justify-between border-b border-lumen/15 px-5 py-3.5">
            <h2 className="text-lg leading-none text-lumen">Recent jobs</h2>
            <Link href="/app/jobs" className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/45 hover:text-lumen transition-colors">
              View all
            </Link>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-16">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-lumen/10 border-t-lumen/45" />
            </div>
          ) : jobs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center px-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-lumen/5">
                <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5 text-lumen/30">
                  <rect x="3" y="3" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M7 7h6M7 10h6M7 13h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </div>
              <p className="text-[13px] font-medium text-lumen/45">No jobs yet</p>
              <p className="mt-1 text-[12px] text-lumen/30">Send a message in Chat to make your first request.</p>
            </div>
          ) : (
            <div className="divide-y divide-lumen/10">
              {jobs.map((job) => (
                <div key={job.id} className="flex flex-col gap-2 px-4 py-3 transition-colors hover:bg-raised sm:flex-row sm:items-center sm:gap-3 sm:px-5">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] font-medium text-lumen truncate">{job.model_name}</span>
                      <span className="rounded-full border border-lumen/15 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-lumen/50">
                        {job.tier}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-lumen/30">
                      {job.tx_hash ? `tx: ${job.tx_hash.slice(0, 14)}...` : "Awaiting settlement"}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 shrink-0 sm:gap-4">
                    <span className="font-mono text-[12px] text-lumen/45">{job.output_tokens} tok</span>
                    <span className="font-mono text-[12px] text-lumen/70">${(job.credits_charged * 0.01).toFixed(2)}</span>
                    <StatusBadge status={job.status} />
                    <span className="font-mono text-[11px] text-lumen/30 sm:w-14 sm:text-right">{timeAgo(job.created_at)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="space-y-4">

          {/* Node status */}
          <div className="rounded-sm border border-lumen/15 bg-night-2 overflow-hidden">
            <div className="border-b border-lumen/15 px-5 py-3.5">
              <h2 className="text-lg leading-none text-lumen">Node status</h2>
            </div>
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-lumen/10 border-t-lumen/45" />
              </div>
            ) : provider ? (
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-medium text-lumen">{provider.display_name}</p>
                    <p className="font-mono text-[11px] text-lumen/45 mt-0.5">
                      {provider.gpu_model ?? "Inversal node"}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`h-2 w-2 rounded-full ${provider.status === "online" ? "bg-aqua" : "bg-lumen/25"}`} />
                    <span className={`font-mono text-[11px] uppercase tracking-[0.08em] ${provider.status === "online" ? "text-aqua" : "text-lumen/45"}`}>
                      {provider.status}
                    </span>
                  </div>
                </div>
                <div className="divide-y divide-lumen/10">
                  {[
                    { label: "Track record",     value: `${provider.reputation_score}/1000` },
                    { label: "Jobs completed", value: provider.total_jobs_completed.toLocaleString() },
                    { label: "Total earned",   value: `$${Number(provider.total_earned_usdc).toFixed(2)}` },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between py-1.5">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/50">{row.label}</span>
                      <span className="font-mono text-[12px] text-lumen/80">{row.value}</span>
                    </div>
                  ))}
                </div>
                <Link href="/app/earn"
                  className="block w-full rounded-full border border-lumen/25 py-2 text-center text-[13px] font-semibold text-lumen transition-colors hover:bg-raised">
                  Manage node
                </Link>
              </div>
            ) : (
              <div className="p-5 text-center">
                <p className="text-[13px] text-lumen/45">You have not set up a node.</p>
                <Link href="/app/earn"
                  className="mt-3 block rounded-full border border-lumen/25 py-2 text-[13px] font-semibold text-lumen transition-colors hover:bg-raised">
                  Run a node
                </Link>
              </div>
            )}
          </div>

          {/* Network stats */}
          <div className="rounded-sm border border-lumen/15 bg-night-2 overflow-hidden">
            <div className="border-b border-lumen/15 px-5 py-3.5">
              <h2 className="text-lg leading-none text-lumen">Network</h2>
            </div>
            <div className="p-5 space-y-3">
              {loading || !networkStats ? (
                <div className="flex justify-center py-4">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-lumen/10 border-t-lumen/45" />
                </div>
              ) : (
                <>
                  {[
                    { label: "Nodes online", value: networkStats.active_providers.toLocaleString() },
                    { label: "Jobs today",        value: networkStats.total_jobs_today.toLocaleString() },
                    { label: "Avg latency",       value: `${(networkStats.avg_latency_ms / 1000).toFixed(1)}s` },
                    { label: "USDC paid today",   value: `$${Number(networkStats.total_usdc_paid_today).toFixed(0)}` },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/50">{row.label}</span>
                      <span className="font-mono text-[12px] text-aqua">{row.value}</span>
                    </div>
                  ))}
                  <div className="pt-1 flex items-center gap-1.5 border-t border-lumen/10">
                    <span className="h-1.5 w-1.5 rounded-full animate-pulse bg-aqua" />
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/45">All settlements on Solana</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
