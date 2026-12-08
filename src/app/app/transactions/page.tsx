"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Transaction = {
  id: string;
  sig: string;
  wallet_label: string;
  recipient: string;
  recipient_addr: string;
  amount: number;
  status: string;
  block_number: number;
  fee: number;
  memo: string;
  created_at: string;
};

const STATUS_STYLES: Record<string, { badge: string; icon: string; iconColor: string; iconBg: string }> = {
  confirmed: {
    badge: "border-aqua/30 bg-aqua/10 text-aqua",
    icon: "M3 8.5l3 3 7-7",
    iconColor: "text-aqua",
    iconBg: "bg-aqua/10",
  },
  blocked: {
    badge: "border-red-400/30 bg-red-400/10 text-red-400",
    icon: "M8 5v4M8 11h.01",
    iconColor: "text-red-400",
    iconBg: "bg-red-400/10",
  },
};

function formatRelative(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function formatTimestamp(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    month: "short", day: "numeric", year: "numeric",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
  });
}

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Transaction | null>(null);
  const [filter, setFilter] = useState("all");
  const [walletFilter, setWalletFilter] = useState("all");

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("transactions")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setTransactions(data ?? []);
        setLoading(false);
      });
  }, []);

  const walletLabels = Array.from(new Set(transactions.map((t) => t.wallet_label)));

  const filtered = transactions.filter((t) => {
    const statusMatch = filter === "all" || t.status === filter;
    const walletMatch = walletFilter === "all" || t.wallet_label === walletFilter;
    return statusMatch && walletMatch;
  });

  return (
    <div className="flex h-full">
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Filters */}
        <div className="flex items-center justify-between border-b border-lumen/15 bg-night-2 px-6 py-4">
          <div className="flex items-center gap-2">
            {["all", "confirmed", "blocked"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-3 py-1 text-[13px] capitalize transition-colors ${
                  filter === f ? "bg-glow font-bold text-night" : "font-medium text-lumen/50 hover:bg-raised hover:text-lumen"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <select
              value={walletFilter}
              onChange={(e) => setWalletFilter(e.target.value)}
              className="rounded-sm border border-lumen/20 bg-night-2 px-2.5 py-1.5 text-[13px] text-lumen focus:border-glow focus:outline-none"
            >
              <option value="all">All wallets</option>
              {walletLabels.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
            <button
              className="rounded-full border border-lumen/25 px-3.5 py-1.5 text-[13px] font-semibold text-lumen transition-colors hover:bg-raised"
            >
              Export CSV
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-y-auto">
          <table className="w-full">
            <thead className="sticky top-0 z-10 border-b border-lumen/20 bg-night-2">
              <tr>
                {["", "Signature", "Agent", "Recipient", "Amount", "Status", "Time"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-lumen/50">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={7} className="h-[50vh] px-5 align-middle">
                    <div className="flex flex-col items-center justify-center gap-3">
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-lumen/10 border-t-glow" />
                      <p className="text-[13px] text-lumen/45">Loading transactions…</p>
                    </div>
                  </td>
                </tr>
              )}
              {!loading && filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-20 text-center text-[13px] text-lumen/45">
                    No transactions yet.
                  </td>
                </tr>
              )}
              {filtered.map((tx, i) => {
                const s = STATUS_STYLES[tx.status] ?? STATUS_STYLES.confirmed;
                return (
                  <tr
                    key={tx.id}
                    onClick={() => setSelected(tx)}
                    className={`cursor-pointer transition-colors hover:bg-raised ${selected?.id === tx.id ? "bg-raised" : ""} ${i !== filtered.length - 1 ? "border-b border-lumen/15" : ""}`}
                  >
                    <td className="w-8 pl-5 py-3.5">
                      <div className={`flex h-6 w-6 items-center justify-center rounded-full ${s.iconBg}`}>
                        <svg viewBox="0 0 16 16" fill="none" className={`h-3 w-3 ${s.iconColor}`}>
                          <path d={s.icon} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                          {tx.status === "blocked" && <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />}
                        </svg>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="font-mono text-[12px] text-lumen/70">{tx.sig.slice(0, 14)}…</span>
                    </td>
                    <td className="px-4 py-3.5 text-[13px] text-lumen/70">{tx.wallet_label}</td>
                    <td className="px-4 py-3.5">
                      <div>
                        <p className="text-[13px] font-medium text-lumen">{tx.recipient}</p>
                        <p className="font-mono text-[11px] text-lumen/40">{tx.recipient_addr}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`font-mono text-[13px] ${tx.status === "blocked" ? "text-red-400 line-through" : "text-aqua"}`}
                      >
                        ${Number(tx.amount).toFixed(2)}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${s.badge}`}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[11px] text-lumen/40">{formatRelative(tx.created_at)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail panel */}
      {selected && (
        <div className="w-[340px] shrink-0 overflow-y-auto border-l border-lumen/15 bg-receipt font-mono text-receipt-ink">
          <div className="flex items-center justify-between border-b border-dashed border-receipt-ink/25 px-5 py-4">
            <h3 className="text-[16px] text-receipt-ink">Transaction detail</h3>
            <button onClick={() => setSelected(null)} className="text-receipt-ink/50 transition-colors hover:text-receipt-ink">
              <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="p-5 space-y-5">
            <div
              className={`flex items-center gap-2.5 rounded-sm border border-dashed px-4 py-3 ${
                selected.status === "blocked" ? "border-red-600/40" : "border-receipt-ink/25"
              }`}
            >
              <span
                className={`text-[11px] uppercase tracking-[0.14em] ${
                  selected.status === "blocked" ? "text-red-600" : "text-receipt-ink"
                }`}
              >
                {selected.status === "blocked" ? "Blocked by policy" : "Confirmed on-chain"}
              </span>
            </div>

            <div className="text-center">
              <p className="text-[10px] uppercase tracking-[0.14em] text-receipt-ink/55">Amount</p>
              <p
                className={`mt-1 font-display text-[36px] leading-none ${
                  selected.status === "blocked" ? "text-red-600 line-through" : "text-receipt-ink"
                }`}
              >
                ${Number(selected.amount).toFixed(2)}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-receipt-ink/55">USDC</p>
            </div>

            <div className="space-y-3">
              {[
                { label: "Slot",         value: selected.block_number?.toLocaleString() },
                { label: "Timestamp",    value: formatTimestamp(selected.created_at) },
                { label: "Network fee",  value: `${selected.fee} SOL` },
                { label: "From",         value: selected.wallet_label },
                { label: "To",           value: selected.recipient },
                { label: "Memo",         value: selected.memo || "-" },
              ].map((row) => (
                <div key={row.label} className="border-b border-dashed border-receipt-ink/25 pb-3 last:border-0 last:pb-0">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-receipt-ink/55">{row.label}</p>
                  <p className="mt-0.5 break-all text-[12px] text-receipt-ink">{row.value}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="mb-1.5 text-[10px] uppercase tracking-[0.14em] text-receipt-ink/55">Transaction signature</p>
              <div className="rounded-sm border border-dashed border-receipt-ink/25 p-3">
                <p className="break-all text-[10px] text-receipt-ink/80">{selected.sig}</p>
              </div>
            </div>

            <a
              href={`https://solscan.io/tx/${selected.sig}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[12px] font-semibold text-[#6d28d9] underline decoration-dotted underline-offset-4 transition-colors hover:text-receipt-ink"
            >
              View on Solscan
              <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3">
                <path d="M5 3h8v8M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
