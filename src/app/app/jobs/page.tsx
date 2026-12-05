"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";

type Job = {
  id: string;
  model_name: string;
  model_slug: string;
  tier: string;
  status: string;
  input_tokens: number;
  output_tokens: number;
  credits_charged: number;
  usdc_value: number;
  latency_ms: number | null;
  tx_hash: string | null;
  block_number: number | null;
  created_at: string;
  completed_at: string | null;
};

const STATUS_OPTIONS = ["all", "completed", "running", "pending", "failed", "disputed"] as const;

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  return h < 24 ? `${h}h ago` : `${Math.floor(h / 24)}d ago`;
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; cls: string }> = {
    completed: { label: "Completed", cls: "border-aqua/30 bg-aqua/10 text-aqua" },
    running:   { label: "Running",   cls: "border-glow/30 bg-glow/10 text-glow" },
    pending:   { label: "Pending",   cls: "border-amber-400/30 bg-amber-400/10 text-amber-400" },
    failed:    { label: "Failed",    cls: "border-red-400/30 bg-red-400/10 text-red-400" },
    disputed:  { label: "Disputed",  cls: "border-red-400/30 bg-red-400/10 text-red-400" },
  };
  const s = map[status] ?? map.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] whitespace-nowrap ${s.cls}`}>
      <span className="h-1 w-1 rounded-full bg-current" />
      {s.label}
    </span>
  );
}

function TierBadge({ tier }: { tier: string }) {
  const colors: Record<string, string> = {
    lite:     "text-aqua",
    standard: "text-lumen/70",
    pro:      "text-glow",
    max:      "text-glow",
  };
  return (
    <span className={`inline-block rounded-full border border-lumen/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${colors[tier] ?? "text-lumen/45"}`}>
      {tier}
    </span>
  );
}

export default function JobsPage() {
  const supabase = createClient();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedHash, setCopiedSig] = useState<string | null>(null);

  const load = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    let query = supabase.from("jobs")
      .select("id, model_name, model_slug, tier, status, input_tokens, output_tokens, credits_charged, usdc_value, latency_ms, tx_hash, block_number, created_at, completed_at")
      .eq("user_id", user.id).order("created_at", { ascending: false }).limit(50);
    if (statusFilter !== "all") query = query.eq("status", statusFilter);
    const { data } = await query;
    setJobs(data ?? []);
    setLoading(false);
  }, [supabase, statusFilter]);

  useEffect(() => {
    load();
    const channel = supabase.channel("jobs-realtime")
      .on("postgres_changes", { event: "*", schema: "public", table: "jobs" }, load)
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [load, supabase]);

  async function copyHash(sig: string) {
    await navigator.clipboard.writeText(sig);
    setCopiedSig(sig);
    setTimeout(() => setCopiedSig(null), 2000);
  }

  const totalCredits = jobs.reduce((sum, j) => sum + (j.credits_charged ?? 0), 0);
  const completedCount = jobs.filter(j => j.status === "completed").length;

  return (
    <div className="mx-auto p-6 space-y-5 max-w-[1100px]">

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total jobs",    value: jobs.length.toString() },
          { label: "Completed",     value: completedCount.toString() },
          { label: "USDC spent", value: `$${(totalCredits * 0.01).toFixed(2)}` },
        ].map((s) => (
          <div key={s.label} className="rounded-sm border border-lumen/15 bg-night-2 p-4">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/45">{s.label}</p>
            <p className="mt-1.5 font-display text-[28px] leading-none text-lumen">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-sm border border-lumen/15 bg-night-2 overflow-hidden">

        {/* Filters */}
        <div className="flex items-center gap-2 border-b border-lumen/15 px-4 py-3">
          <span className="mr-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/45">Status</span>
          {STATUS_OPTIONS.map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`rounded-full px-3 py-1 text-[12px] capitalize transition-colors ${statusFilter === s
                ? "bg-glow font-bold text-night"
                : "font-medium text-lumen/45 hover:bg-raised hover:text-lumen/70"}`}>
              {s}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex min-h-[50vh] items-center justify-center">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-lumen/10 border-t-glow" />
          </div>
        ) : jobs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center px-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-raised">
              <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5 text-lumen/30">
                <rect x="3" y="3" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
                <path d="M7 7h6M7 10h6M7 13h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-[14px] font-medium text-lumen/45">
              {statusFilter !== "all" ? `No ${statusFilter} jobs` : "No jobs yet"}
            </p>
            <p className="mt-1 text-[12px] text-lumen/30">
              {statusFilter !== "all" ? "Try a different filter." : "Start a chat to submit your first inference job."}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-lumen/15">
            {/* Header */}
            <div className="grid grid-cols-[1fr_80px_80px_80px_100px_90px] gap-3 border-b border-lumen/20 px-5 py-2.5">
              {["Model", "Status", "Tokens", "Cost", "Sig", "Time"].map((h) => (
                <span key={h} className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/50">{h}</span>
              ))}
            </div>

            {jobs.map((job) => (
              <div key={job.id}>
                <button
                  onClick={() => setExpandedId(expandedId === job.id ? null : job.id)}
                  className="grid w-full grid-cols-[1fr_80px_80px_80px_100px_90px] gap-3 px-5 py-3 text-left transition-colors hover:bg-raised">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="truncate text-[13px] font-medium text-lumen/90">{job.model_name}</span>
                    <TierBadge tier={job.tier} />
                  </div>
                  <div><StatusBadge status={job.status} /></div>
                  <div className="flex items-center font-mono text-[12px] text-lumen/45">
                    {(job.input_tokens + job.output_tokens).toLocaleString()}
                  </div>
                  <div className="flex items-center font-mono text-[13px] text-lumen">
                    ${(job.credits_charged * 0.01).toFixed(2)}
                  </div>
                  <div className="flex items-center">
                    {job.tx_hash ? (
                      <span className="truncate font-mono text-[11px] text-lumen/45">
                        {job.tx_hash.slice(0, 10)}...
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] text-lumen/30">Pending</span>
                    )}
                  </div>
                  <div className="flex items-center justify-end font-mono text-[11px] text-lumen/30">
                    {timeAgo(job.created_at)}
                  </div>
                </button>

                {/* Expanded row */}
                {expandedId === job.id && (
                  <div className="space-y-3 border-t border-lumen/15 bg-receipt px-5 py-4 font-mono text-receipt-ink">
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                      {[
                        { label: "Job ID",        value: job.id.slice(0, 16) + "..." },
                        { label: "Input tokens",  value: job.input_tokens.toLocaleString() },
                        { label: "Output tokens", value: job.output_tokens.toLocaleString() },
                        { label: "Latency",       value: job.latency_ms ? `${job.latency_ms}ms` : "-" },
                        { label: "USDC value",    value: `$${Number(job.usdc_value).toFixed(4)}` },
                        { label: "Slot",          value: job.block_number ? job.block_number.toLocaleString() : "-" },
                        { label: "Submitted",     value: new Date(job.created_at).toLocaleString() },
                        { label: "Completed",     value: job.completed_at ? new Date(job.completed_at).toLocaleString() : "-" },
                      ].map((row) => (
                        <div key={row.label}>
                          <p className="text-[10px] uppercase tracking-[0.14em] text-receipt-ink/55">{row.label}</p>
                          <p className="mt-0.5 text-[12px] text-receipt-ink">{row.value}</p>
                        </div>
                      ))}
                    </div>

                    {job.tx_hash && (
                      <div className="flex items-center gap-3 border-t border-dashed border-receipt-ink/25 px-0 pt-3">
                        <div className="flex-1 min-w-0">
                          <p className="mb-1 text-[10px] uppercase tracking-[0.14em] text-receipt-ink/55">
                            Transaction signature
                          </p>
                          <p className="truncate text-[12px] text-receipt-ink/80">{job.tx_hash}</p>
                        </div>
                        <button onClick={() => copyHash(job.tx_hash!)}
                          className="shrink-0 rounded-full border border-receipt-ink/25 px-3 py-1.5 text-[11px] font-semibold text-receipt-ink transition-colors hover:bg-receipt-ink/10">
                          {copiedHash === job.tx_hash ? "Copied" : "Copy"}
                        </button>
                        <a href={`https://solscan.io/tx/${job.tx_hash}`} target="_blank" rel="noopener noreferrer"
                          className="flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#6d28d9] underline decoration-dotted underline-offset-2 transition-colors hover:text-receipt-ink">
                          Solscan
                          <svg viewBox="0 0 12 12" fill="none" className="h-2.5 w-2.5">
                            <path d="M2 10L10 2M10 2H5M10 2v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                          </svg>
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
