/* Static, production-styled UI mockups for the homepage. Pure JSX, no client JS. */

const kw = "text-neon";
const str = "text-gold-100";
const fn = "text-white";
const pr = "text-white/80";
const pun = "text-white/50";

const codeLines: React.ReactNode[] = [
  <>
    <span className={kw}>import</span> <span className={pun}>{"{ "}</span>
    <span className={fn}>InversalClient</span> <span className={pun}>{"}"}</span>{" "}
    <span className={kw}>from</span> <span className={str}>&apos;@inversal/sdk&apos;</span>
  </>,
  <>&nbsp;</>,
  <>
    <span className={kw}>const</span> <span className={fn}>client</span>{" "}
    <span className={pun}>=</span> <span className={kw}>new</span>{" "}
    <span className={fn}>InversalClient</span>
    <span className={pun}>({"{"}</span> <span className={pr}>wallet</span>{" "}
    <span className={pun}>{"})"}</span>
  </>,
  <>&nbsp;</>,
  <>
    <span className={kw}>const</span> <span className={fn}>stream</span>{" "}
    <span className={pun}>=</span> <span className={kw}>await</span>{" "}
    <span className={fn}>client</span>
    <span className={pun}>.</span>
    <span className={fn}>chat</span>
    <span className={pun}>({"{"}</span>
  </>,
  <>
    {"  "}
    <span className={pr}>model</span>
    <span className={pun}>:</span> <span className={str}>&apos;llama-3.3-70b&apos;</span>
    <span className={pun}>,</span>
  </>,
  <>
    {"  "}
    <span className={pr}>messages</span>
    <span className={pun}>: [{"{"}</span> <span className={pr}>role</span>
    <span className={pun}>:</span> <span className={str}>&apos;user&apos;</span>
    <span className={pun}>,</span> <span className={pr}>content</span>
    <span className={pun}>:</span> <span className={str}>&apos;Explain proof of history&apos;</span>{" "}
    <span className={pun}>{"}],"}</span>
  </>,
  <>
    {"  "}
    <span className={pr}>stream</span>
    <span className={pun}>:</span> <span className={kw}>true</span>
    <span className={pun}>,</span>
  </>,
  <>
    <span className={pun}>{"})"}</span>
  </>,
  <>&nbsp;</>,
  <>
    <span className={kw}>for await</span> <span className={pun}>(</span>
    <span className={kw}>const</span> <span className={fn}>chunk</span>{" "}
    <span className={kw}>of</span> <span className={fn}>stream</span>
    <span className={pun}>)</span> <span className={fn}>process</span>
    <span className={pun}>.</span>
    <span className={fn}>stdout</span>
    <span className={pun}>.</span>
    <span className={fn}>write</span>
    <span className={pun}>(</span>
    <span className={fn}>chunk</span>
    <span className={pun}>.</span>
    <span className={pr}>delta</span>
    <span className={pun}>)</span>
  </>,
  <>&nbsp;</>,
  <>
    <span className={kw}>const</span> <span className={fn}>receipt</span>{" "}
    <span className={pun}>=</span> <span className={kw}>await</span>{" "}
    <span className={fn}>client</span>
    <span className={pun}>.</span>
    <span className={fn}>jobs</span>
    <span className={pun}>.</span>
    <span className={fn}>getReceipt</span>
    <span className={pun}>(</span>
    <span className={fn}>stream</span>
    <span className={pun}>.</span>
    <span className={pr}>jobId</span>
    <span className={pun}>)</span>
  </>,
];

export function SdkMockup() {
  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-[#0c0410] text-left shadow-[0_24px_80px_rgba(139,92,246,0.08)]">
      {/* Window chrome */}
      <div className="flex items-center gap-3 border-b border-white/10 bg-black/60 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex items-center gap-1">
          <span className="rounded-md bg-white/10 px-3 py-1 font-mono text-[11px] text-white">
            quickstart.ts
          </span>
          <span className="px-3 py-1 font-mono text-[11px] text-white/35">
            package.json
          </span>
        </div>
        <span className="ml-auto font-mono text-[11px] text-white/30">TypeScript 5.6</span>
      </div>

      {/* Code pane */}
      <div className="overflow-x-auto px-4 py-4">
        <pre className="font-mono text-[12.5px] leading-[1.7]">
          {codeLines.map((line, i) => (
            <div key={i} className="flex">
              <span className="w-8 shrink-0 select-none pr-4 text-right text-white/20">
                {i + 1}
              </span>
              <code className="whitespace-pre">{line}</code>
            </div>
          ))}
        </pre>
      </div>

      {/* Terminal pane */}
      <div className="border-t border-white/10 bg-black px-4 py-3 font-mono text-[12px] leading-relaxed">
        <p className="text-white/40">
          <span className="text-neon">$</span> npx tsx quickstart.ts
        </p>
        <p className="mt-1 text-white/80">
          Proof of history is a verifiable clock: each validator hashes a
          sequence that timestamps transactions before consensus, so the
          network agrees on ordering without waiting on each other...
        </p>
        <p className="mt-1.5 text-[#5fd68b]">
          ✓ settled · sig 5xGh3a...pQ2Nvf · slot 287,472,913 · 8 credits
        </p>
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between border-t border-white/10 bg-black/60 px-4 py-1.5 font-mono text-[10px] text-white/30">
        <span>main · inversal-quickstart</span>
        <span>UTF-8 · TS · Prettier</span>
      </div>
    </div>
  );
}

const explorerStats = [
  { label: "Active jobs", value: "1,284" },
  { label: "Workers online", value: "3,407" },
  { label: "Settled today", value: "$12,480" },
  { label: "$INVERSAL burned", value: "214,006" },
];

const explorerRows = [
  { job: "job_8fx2kq", model: "llama-3.3-70b", worker: "GvW7...TiwM", credits: 40, status: "settled", tx: "5xGh...pQ2N", time: "2s ago" },
  { job: "job_p03mvt", model: "qwen3-8b", worker: "9bDf...Xk7c", credits: 8, status: "streaming", tx: "pending", time: "4s ago" },
  { job: "job_66dhw1", model: "deepseek-r1", worker: "Bq3M...Zw51", credits: 18, status: "settled", tx: "3yTc...N8vA", time: "9s ago" },
  { job: "job_r51xnd", model: "mistral-7b", worker: "F4dR...m9Qe", credits: 8, status: "settled", tx: "2Wku...eH6t", time: "12s ago" },
  { job: "job_zk8p2m", model: "llama-3.3-70b", worker: "Ej81...94Dz", credits: 40, status: "queued", tx: "awaiting", time: "14s ago" },
  { job: "job_ta97cf", model: "qwen3-8b", worker: "AzC7...b6Ex", credits: 8, status: "settled", tx: "4qDd...9e1Z", time: "17s ago" },
];

function StatusBadge({ status }: { status: string }) {
  if (status === "settled") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5fd68b]/10 px-2 py-0.5 text-[10px] font-medium text-[#5fd68b]">
        <span className="h-1 w-1 rounded-full bg-[#5fd68b]" />
        settled
      </span>
    );
  }
  if (status === "streaming") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-neon/10 px-2 py-0.5 text-[10px] font-medium text-neon">
        <span className="h-1 w-1 animate-pulse rounded-full bg-neon" />
        streaming
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-medium text-white/40">
      <span className="h-1 w-1 rounded-full bg-white/30" />
      queued
    </span>
  );
}

export function ExplorerMockup() {
  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-[#0c0410] text-left shadow-[0_24px_80px_rgba(139,92,246,0.08)]">
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b border-white/10 bg-black/60 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex flex-1 items-center gap-2 rounded-md bg-white/5 px-3 py-1">
          <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 text-white/40" fill="none">
            <rect x="2" y="5" width="8" height="5.5" rx="1" stroke="currentColor" />
            <path d="M4 5V3.5a2 2 0 0 1 4 0V5" stroke="currentColor" />
          </svg>
          <span className="font-mono text-[11px] text-white/60">explorer.inversal.xyz</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-neon/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-neon">
          <span className="h-1 w-1 animate-pulse rounded-full bg-neon" />
          Live
        </span>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-2 border-b border-white/10 px-4 py-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-2 rounded-lg border border-white/10 bg-black px-3 py-2">
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-white/30" fill="none">
            <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.4" />
            <path d="m13.5 13.5-3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <span className="font-mono text-[11px] text-white/30">
            Search by wallet, job ID, or transaction signature
          </span>
        </div>
        <span className="shrink-0 font-mono text-[11px] text-white/50">
          Slot <span className="text-white">287,472,913</span>
          <span className="ml-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-neon align-middle" />
        </span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-px border-b border-white/10 bg-white/10 sm:grid-cols-4">
        {explorerStats.map((stat) => (
          <div key={stat.label} className="bg-[#0c0410] px-4 py-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/35">
              {stat.label}
            </p>
            <p className="mt-1 font-mono text-lg text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Jobs table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left">
          <thead>
            <tr className="border-b border-white/10">
              {["Job", "Model", "Worker", "Credits", "Status", "Sig", "Age"].map((h) => (
                <th
                  key={h}
                  className="px-4 py-2.5 font-mono text-[10px] font-normal uppercase tracking-widest text-white/35"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {explorerRows.map((row) => (
              <tr key={row.job} className="border-b border-white/5 last:border-b-0">
                <td className="px-4 py-2.5 font-mono text-[11px] text-neon">{row.job}</td>
                <td className="px-4 py-2.5 font-mono text-[11px] text-white/80">{row.model}</td>
                <td className="px-4 py-2.5 font-mono text-[11px] text-white/50">{row.worker}</td>
                <td className="px-4 py-2.5 font-mono text-[11px] text-white/80">{row.credits}</td>
                <td className="px-4 py-2.5"><StatusBadge status={row.status} /></td>
                <td className="px-4 py-2.5 font-mono text-[11px] text-white/50">{row.tx}</td>
                <td className="px-4 py-2.5 font-mono text-[11px] text-white/35">{row.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-white/10 bg-black/60 px-4 py-2 font-mono text-[10px] text-white/30">
        <span>Live feed · new settlements every slot</span>
        <span>
          Page <span className="text-white/60">1</span> of 41,209
        </span>
      </div>
    </div>
  );
}
