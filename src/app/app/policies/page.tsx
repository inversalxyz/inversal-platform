"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { Modal } from "@/components/app/Modal";

type Policy = {
  id: string;
  user_id: string;
  name: string;
  description: string;
  max_per_tx: number;
  max_per_day: number;
  max_per_month: number;
  velocity_cap: number;
  require_co_sign: number;
  expiry: string | null;
  allowed_recipients: string[];
  blocked_categories: string[];
  created_at: string;
  updated_at: string;
};

const PARAM_ROWS: { key: keyof Policy; label: string; prefix: string; suffix: string }[] = [
  { key: "max_per_tx", label: "Max per transaction", prefix: "$", suffix: " USDC" },
  { key: "max_per_day", label: "Max per day (rolling 24h)", prefix: "$", suffix: " USDC" },
  { key: "max_per_month", label: "Max per month", prefix: "$", suffix: " USDC" },
  { key: "velocity_cap", label: "Velocity cap (txs/hr)", prefix: "", suffix: " txs" },
  { key: "require_co_sign", label: "Co-sign threshold", prefix: "$", suffix: " USDC" },
];

const CATEGORY_OPTIONS = ["EXCH", "GAMB", "EXT", "P2P", "NFT", "DeFi"];

const inputClass = "w-full rounded-sm border border-lumen/20 bg-night-2 px-3 py-2 text-[13px] text-lumen placeholder:text-lumen/30 focus:border-glow focus:outline-none";
const monoLabel = "font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/50";
const secondaryBtn = "rounded-full border border-lumen/25 px-4 py-2 text-[13px] font-semibold text-lumen transition-colors hover:bg-raised";
const primaryBtn = "rounded-full bg-glow font-bold text-night transition-colors hover:bg-lumen";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function PoliciesPage() {
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Policy | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editValues, setEditValues] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [newForm, setNewForm] = useState({
    name: "", description: "", max_per_tx: "", max_per_day: "", max_per_month: "",
    velocity_cap: "", require_co_sign: "", expiry: "", blocked_categories: [] as string[],
  });
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  const supabase = createClient();

  const fetchPolicies = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from("policies").select("*").order("created_at", { ascending: true });
    if (!error && data) {
      setPolicies(data);
      if (!selected && data.length > 0) setSelected(data[0]);
    }
    setLoading(false);
  }, []);

  useEffect(() => { fetchPolicies(); }, [fetchPolicies]);

  function startEditing() {
    if (!selected) return;
    setEditValues({
      max_per_tx: String(selected.max_per_tx), max_per_day: String(selected.max_per_day),
      max_per_month: String(selected.max_per_month), velocity_cap: String(selected.velocity_cap),
      require_co_sign: String(selected.require_co_sign),
    });
    setSaveError(null);
    setEditing(true);
  }

  async function handleSave() {
    if (!selected) return;
    setSaving(true);
    setSaveError(null);
    const updates = {
      max_per_tx: parseFloat(editValues.max_per_tx) || 0,
      max_per_day: parseFloat(editValues.max_per_day) || 0,
      max_per_month: parseFloat(editValues.max_per_month) || 0,
      velocity_cap: parseInt(editValues.velocity_cap) || 0,
      require_co_sign: parseFloat(editValues.require_co_sign) || 0,
    };
    const { data, error } = await supabase.from("policies").update(updates).eq("id", selected.id).select().single();
    if (error) { setSaveError(error.message); setSaving(false); return; }
    setPolicies((prev) => prev.map((p) => (p.id === selected.id ? data : p)));
    setSelected(data);
    setEditing(false);
    setSaving(false);
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    setCreateError(null);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setCreateError("Not authenticated."); setCreating(false); return; }
    const { data, error } = await supabase.from("policies").insert({
      user_id: user.id, name: newForm.name,
      description: newForm.description || "Custom policy.",
      max_per_tx: parseFloat(newForm.max_per_tx) || 25,
      max_per_day: parseFloat(newForm.max_per_day) || 500,
      max_per_month: parseFloat(newForm.max_per_month) || 5000,
      velocity_cap: parseInt(newForm.velocity_cap) || 50,
      require_co_sign: parseFloat(newForm.require_co_sign) || 500,
      expiry: newForm.expiry || null, allowed_recipients: [],
      blocked_categories: newForm.blocked_categories,
    }).select().single();
    if (error) { setCreateError(error.message); setCreating(false); return; }
    setPolicies((prev) => [...prev, data]);
    setSelected(data);
    setNewForm({ name: "", description: "", max_per_tx: "", max_per_day: "", max_per_month: "", velocity_cap: "", require_co_sign: "", expiry: "", blocked_categories: [] });
    setShowNew(false);
    setCreating(false);
  }

  function toggleCategory(cat: string) {
    setNewForm((f) => ({
      ...f,
      blocked_categories: f.blocked_categories.includes(cat)
        ? f.blocked_categories.filter((c) => c !== cat)
        : [...f.blocked_categories, cat],
    }));
  }

  return (
    <div className="flex h-full">
      {/* Policy list */}
      <div className="w-[260px] shrink-0 overflow-y-auto border-r border-lumen/15 bg-night-2">
        <div className="border-b border-lumen/15 px-4 py-4">
          <button onClick={() => setShowNew(true)} className={`${primaryBtn} w-full px-4 py-2 text-[13px]`}>
            + New policy
          </button>
        </div>
        <div className="p-3 space-y-1.5">
          {loading && (
            <div className="flex h-[50vh] items-center justify-center">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-lumen/10 border-t-glow" />
            </div>
          )}
          {!loading && policies.length === 0 && (
            <p className="px-2 py-4 text-[13px] text-lumen/45">No policies yet. Create one above.</p>
          )}
          {!loading && policies.map((p) => (
            <button
              key={p.id}
              onClick={() => { setSelected(p); setEditing(false); }}
              className={`w-full rounded-sm border p-3 text-left transition-colors hover:bg-raised ${
                selected?.id === p.id ? "border-lumen/15 bg-raised" : "border-transparent"
              }`}
            >
              <span className={`font-display text-[16px] ${selected?.id === p.id ? "text-lumen" : "text-lumen/70"}`}>
                {p.name}
              </span>
              <p className="mt-1 text-[12px] leading-snug text-lumen/45">{p.description || "No description."}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Policy detail */}
      {selected ? (
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[22px] text-lumen">{selected.name}</h2>
              <p className="font-mono text-[12px] text-lumen/45">Updated {formatDate(selected.updated_at)}</p>
            </div>
            <div className="flex gap-2">
              {editing ? (
                <>
                  <button onClick={() => { setEditing(false); setSaveError(null); }} className={secondaryBtn}>
                    Cancel
                  </button>
                  <button onClick={handleSave} disabled={saving} className={`${primaryBtn} px-4 py-2 text-[13px] disabled:opacity-60`}>
                    {saving ? "Saving..." : "Save changes"}
                  </button>
                </>
              ) : (
                <button onClick={startEditing} className={secondaryBtn}>
                  Edit
                </button>
              )}
            </div>
          </div>

          {saveError && (
            <div className="rounded-sm border border-red-400/30 bg-red-400/10 px-4 py-3">
              <p className="text-[13px] text-red-400">{saveError}</p>
            </div>
          )}

          {/* Spend limits */}
          <div className="overflow-hidden rounded-sm border border-lumen/15 bg-raised">
            <div className="border-b border-lumen/15 px-5 py-3.5">
              <h3 className="font-display text-xl text-lumen">Spend limits</h3>
              <p className="text-[12px] text-lumen/45">Enforced on-chain before any transaction fires.</p>
            </div>
            <div>
              {PARAM_ROWS.map((row, i) => {
                const val = selected[row.key];
                return (
                  <div key={row.key} className={`flex items-center justify-between px-5 py-4 ${i !== PARAM_ROWS.length - 1 ? "border-b border-lumen/10" : ""}`}>
                    <span className="text-[13px] text-lumen/50">{row.label}</span>
                    {editing ? (
                      <input
                        value={editValues[row.key] ?? String(val)}
                        onChange={(e) => setEditValues((v) => ({ ...v, [row.key]: e.target.value }))}
                        className="w-32 rounded-sm border border-lumen/20 bg-night-2 px-2.5 py-1 text-right font-mono text-[13px] text-lumen focus:border-glow focus:outline-none"
                      />
                    ) : (
                      <span className="font-mono text-[15px] text-aqua">
                        {row.prefix}{String(val)}{row.suffix}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Allowed recipients */}
          <div className="rounded-sm border border-lumen/15 bg-raised p-5">
            <h3 className="mb-1 font-display text-xl text-lumen">Allowed recipients</h3>
            <p className="mb-4 text-[12px] text-lumen/45">
              {selected.allowed_recipients.length > 0
                ? "Only these addresses or domains can receive payments from this policy."
                : "No allowlist set. All non-blocked recipients are payable."}
            </p>
            <div className="flex flex-wrap gap-2">
              {selected.allowed_recipients.map((r) => (
                <span key={r} className="inline-flex items-center gap-1.5 rounded-full border border-lumen/15 bg-night-2 px-3 py-1 font-mono text-[12px] text-lumen/70">{r}</span>
              ))}
              {selected.allowed_recipients.length === 0 && (
                <span className="text-[13px] italic text-lumen/30">No allowlist configured</span>
              )}
            </div>
          </div>

          {/* Blocked categories */}
          <div className="rounded-sm border border-lumen/15 bg-raised p-5">
            <h3 className="mb-1 font-display text-xl text-lumen">Blocked categories</h3>
            <p className="mb-4 text-[12px] text-lumen/45">Transaction types that will be blocked regardless of amount.</p>
            <div className="flex flex-wrap gap-2">
              {selected.blocked_categories.length > 0
                ? selected.blocked_categories.map((c) => (
                    <span key={c} className="inline-flex items-center gap-1.5 rounded-full border border-red-400/30 bg-red-400/10 px-3 py-1 font-mono text-[12px] text-red-400">{c}</span>
                  ))
                : <span className="text-[13px] italic text-lumen/30">No blocked categories</span>
              }
            </div>
          </div>

          {/* Expiry & co-sign */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-sm border border-lumen/15 bg-raised p-5">
              <h3 className={`mb-2 ${monoLabel}`}>Policy expiry</h3>
              {selected.expiry
                ? <p className="font-mono text-[16px] text-amber-400">{selected.expiry}</p>
                : <p className="font-display text-[18px] text-lumen">No expiry</p>
              }
              <p className="mt-1 text-[12px] text-lumen/45">Wallet freezes at expiry timestamp.</p>
            </div>
            <div className="rounded-sm border border-lumen/15 bg-raised p-5">
              <h3 className={`mb-2 ${monoLabel}`}>Co-sign threshold</h3>
              <p className="font-mono text-[16px] text-aqua">${selected.require_co_sign} USDC</p>
              <p className="mt-1 text-[12px] text-lumen/45">2-of-2 MPC required above this amount.</p>
            </div>
          </div>
        </div>
      ) : (
        !loading && (
          <div className="flex flex-1 items-center justify-center">
            <div className="text-center">
              <p className="font-display text-xl text-lumen">No policies yet</p>
              <p className="mt-1 text-[13px] text-lumen/45">Create a policy to control agent spending.</p>
              <button onClick={() => setShowNew(true)} className={`${primaryBtn} mt-6 px-4 py-2 text-[13px]`}>+ New policy</button>
            </div>
          </div>
        )
      )}

      {/* New policy modal */}
      <Modal open={showNew} onClose={() => { setShowNew(false); setCreateError(null); }} className="max-w-[480px] max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-lumen/15 bg-raised px-6 py-4">
          <h3 className="font-display text-xl text-lumen">Create policy</h3>
          <button onClick={() => { setShowNew(false); setCreateError(null); }} className="text-lumen/40 transition-colors hover:text-lumen">
            <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <form onSubmit={handleCreate} className="p-6 space-y-4">
          <div>
            <label className={`mb-1.5 block ${monoLabel}`}>Policy name</label>
            <input required placeholder="e.g. High Trust" value={newForm.name} onChange={(e) => setNewForm((f) => ({ ...f, name: e.target.value }))} className={inputClass} />
          </div>
          <div>
            <label className={`mb-1.5 block ${monoLabel}`}>Description</label>
            <input placeholder="Brief description of this policy" value={newForm.description} onChange={(e) => setNewForm((f) => ({ ...f, description: e.target.value }))} className={inputClass} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Max per transaction (USDC)", key: "max_per_tx", placeholder: "25.00" },
              { label: "Max per day (USDC)", key: "max_per_day", placeholder: "500.00" },
              { label: "Max per month (USDC)", key: "max_per_month", placeholder: "5000.00" },
              { label: "Velocity cap (txs/hr)", key: "velocity_cap", placeholder: "50" },
              { label: "Co-sign threshold (USDC)", key: "require_co_sign", placeholder: "500.00" },
            ].map((f) => (
              <div key={f.key}>
                <label className={`mb-1.5 block ${monoLabel}`}>{f.label}</label>
                <input type="number" min="0" step="0.01" placeholder={f.placeholder} value={newForm[f.key as keyof typeof newForm] as string} onChange={(e) => setNewForm((fm) => ({ ...fm, [f.key]: e.target.value }))} className={`${inputClass} font-mono`} />
              </div>
            ))}
            <div>
              <label className={`mb-1.5 block ${monoLabel}`}>Expiry date (optional)</label>
              <input type="date" value={newForm.expiry} onChange={(e) => setNewForm((f) => ({ ...f, expiry: e.target.value }))} className={`${inputClass} [color-scheme:dark]`} />
            </div>
          </div>
          <div>
            <label className={`mb-2 block ${monoLabel}`}>Blocked categories</label>
            <div className="flex flex-wrap gap-2">
              {CATEGORY_OPTIONS.map((cat) => {
                const active = newForm.blocked_categories.includes(cat);
                return (
                  <button key={cat} type="button" onClick={() => toggleCategory(cat)}
                    className={`rounded-full border px-3 py-1 font-mono text-[12px] transition-colors ${
                      active
                        ? "border-red-400/30 bg-red-400/10 text-red-400"
                        : "border-lumen/25 text-lumen/50 hover:bg-raised hover:text-lumen"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
          {createError && (
            <div className="rounded-sm border border-red-400/30 bg-red-400/10 px-4 py-3">
              <p className="text-[13px] text-red-400">{createError}</p>
            </div>
          )}
          <button type="submit" disabled={creating} className={`${primaryBtn} w-full py-2.5 text-[14px] disabled:opacity-60`}>
            {creating ? "Creating..." : "Create policy"}
          </button>
        </form>
      </Modal>
    </div>
  );
}
