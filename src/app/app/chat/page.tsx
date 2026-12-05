"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { useCredits } from "@/context/CreditsContext";

type Model = {
  slug: string;
  name: string;
  tier: string;
  credits_per_request: number;
  description: string;
  parameter_count: string;
  max_context_tokens: number;
};

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  tokens: number;
  created_at: string;
};

const TIER_COLORS: Record<string, string> = {
  lite:     "bg-aqua",
  standard: "bg-lumen/60",
  pro:      "bg-glow",
  max:      "bg-amber-400",
};

const DEMO_RESPONSES = [
  "This is a sample reply, not a model's answer. With the Inversal router, your request goes from your computer straight to a node, and the answer streams back the same way.",
  "This is a sample reply, not a model's answer. On Inversal, each node sets its own price per million tokens and keeps all of it. The protocol fee is 0%.",
  "This is a sample reply, not a model's answer. On a standard route, the node you use can read your prompt. Add :sealed to a model name to use only verified secure hardware.",
  "This is a sample reply, not a model's answer. After each real answer, your computer signs a new running total. The node redeems that total in USDC on Solana.",
];

function pickResponse(input: string): string {
  const idx = input.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % DEMO_RESPONSES.length;
  return DEMO_RESPONSES[idx];
}

const newSessionId = () => crypto.randomUUID();

export default function ChatPage() {
  const supabase = createClient();
  const { credits, deductCredits } = useCredits();

  const [models, setModels] = useState<Model[]>([]);
  const [selectedModel, setSelectedModel] = useState<Model | null>(null);
  const [sessionId, setSessionId] = useState<string>(newSessionId());
  const [messages, setMessages] = useState<Message[]>([]);
  const [sessions, setSessions] = useState<{ session_id: string; model_slug: string; preview: string; created_at: string }[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const [streamedText, setStreamedText] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) setUserId(user.id);
    });
    supabase.from("models").select("slug, name, tier, credits_per_request, description, parameter_count, max_context_tokens")
      .eq("is_active", true).order("credits_per_request", { ascending: true })
      .then(({ data }) => {
        const list = data ?? [];
        setModels(list);
        if (list.length > 0) setSelectedModel(list.find(m => m.slug === "qwen3-8b") ?? list[0]);
      });
  }, [supabase]);

  useEffect(() => {
    if (!userId) return;
    supabase.from("messages")
      .select("session_id, model_slug, content, created_at")
      .eq("user_id", userId).eq("role", "user")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (!data) return;
        const seen = new Set<string>();
        const unique = data.filter(m => { if (seen.has(m.session_id)) return false; seen.add(m.session_id); return true; });
        setSessions(unique.map(m => ({
          session_id: m.session_id,
          model_slug: m.model_slug ?? "",
          preview: m.content.slice(0, 48) + (m.content.length > 48 ? "..." : ""),
          created_at: m.created_at,
        })).slice(0, 8));
      });
  }, [userId, messages, supabase]);

  const loadSession = useCallback(async (sid: string) => {
    if (!userId) return;
    setSessionId(sid);
    const { data } = await supabase.from("messages")
      .select("id, role, content, tokens, created_at")
      .eq("user_id", userId).eq("session_id", sid)
      .order("created_at", { ascending: true });
    setMessages((data ?? []) as Message[]);
  }, [userId, supabase]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, streamedText]);

  async function sendMessage() {
    if (!input.trim() || !selectedModel || !userId || sending) return;
    if (credits < selectedModel.credits_per_request) return;

    const userContent = input.trim();
    setInput("");
    setSending(true);

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: userContent,
      tokens: Math.ceil(userContent.split(" ").length * 1.3),
      created_at: new Date().toISOString(),
    };
    setMessages(prev => [...prev, userMsg]);

    await supabase.from("messages").insert({
      user_id: userId, session_id: sessionId, role: "user",
      content: userContent, model_slug: selectedModel.slug, tokens: userMsg.tokens,
    });

    const { data: jobRow } = await supabase.from("jobs").insert({
      user_id: userId, model_slug: selectedModel.slug, model_name: selectedModel.name,
      tier: selectedModel.tier, status: "running", input_tokens: userMsg.tokens,
      credits_charged: selectedModel.credits_per_request,
      usdc_value: selectedModel.credits_per_request * 0.01,
    }).select("id").single();

    await deductCredits(selectedModel.credits_per_request, jobRow?.id);

    const responseText = pickResponse(userContent);
    const outputTokens = Math.ceil(responseText.split(" ").length * 1.3);

    setStreaming(true);
    setStreamedText("");
    let i = 0;
    const interval = setInterval(() => {
      i += Math.ceil(Math.random() * 4) + 1;
      if (i >= responseText.length) {
        i = responseText.length;
        clearInterval(interval);
        setStreaming(false);
        setStreamedText("");
        const assistantMsg: Message = {
          id: crypto.randomUUID(), role: "assistant", content: responseText,
          tokens: outputTokens, created_at: new Date().toISOString(),
        };
        setMessages(prev => [...prev, assistantMsg]);
        supabase.from("messages").insert({
          user_id: userId, session_id: sessionId, role: "assistant",
          content: responseText, model_slug: selectedModel.slug, tokens: outputTokens,
        });
        if (jobRow?.id) {
          const base58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
          const txHash = Array.from(crypto.getRandomValues(new Uint8Array(64)))
            .map(b => base58[b % base58.length]).join("").slice(0, 88);
          supabase.from("jobs").update({
            status: "completed", output_tokens: outputTokens,
            output_hash: btoa(responseText.slice(0, 32)), tx_hash: txHash,
            block_number: Math.floor(Math.random() * 10000000) + 280000000,
            latency_ms: Math.floor(Math.random() * 800) + 800,
            provider_payout: selectedModel.credits_per_request * 0.01,
            protocol_fee: 0,
            completed_at: new Date().toISOString(),
          }).eq("id", jobRow.id);
        }
        setSending(false);
      } else {
        setStreamedText(responseText.slice(0, i));
      }
    }, 18);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  }

  function startNewChat() {
    setSessionId(newSessionId());
    setMessages([]);
    setInput("");
  }

  const canSend = input.trim().length > 0 && !sending && selectedModel !== null && credits >= (selectedModel?.credits_per_request ?? 0);

  return (
    <div className="flex h-full overflow-hidden">

      {/* Chat history sidebar */}
      <aside className="hidden w-[220px] shrink-0 flex-col border-r border-lumen/15 bg-night-2 md:flex">

        <div className="border-b border-lumen/15 p-3">
          <button onClick={startNewChat}
            className="flex w-full items-center gap-2 rounded-sm border border-lumen/15 px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/50 transition hover:bg-raised hover:text-lumen">
            <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
              <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            New chat
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
          {sessions.length === 0 ? (
            <p className="px-3 py-4 text-[12px] text-lumen/30 text-center">Nothing here yet</p>
          ) : (
            sessions.map((s) => (
              <button key={s.session_id} onClick={() => loadSession(s.session_id)}
                className={`w-full rounded-sm px-3 py-2 text-left transition ${s.session_id === sessionId ? "bg-raised" : "hover:bg-raised/60"}`}>
                <p className="text-[12px] font-medium text-lumen/80 truncate">{s.preview || "Untitled"}</p>
                <p className="mt-0.5 font-mono text-[10px] text-lumen/30">{s.model_slug}</p>
              </button>
            ))
          )}
        </div>

        <div className="border-t border-lumen/15 p-3">
          <div className="flex items-center justify-between px-1">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/50">Balance</span>
            <span className="font-mono text-[12px] text-aqua">${(credits * 0.01).toFixed(2)}</span>
          </div>
        </div>
      </aside>

      {/* Main chat area */}
      <div className="flex flex-1 flex-col overflow-hidden">

        {/* Model selector bar */}
        <div className="flex items-center gap-3 border-b border-lumen/15 bg-night-2 px-4 py-2.5">
          <span className="shrink-0 font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/50">Model</span>
          <div className="flex gap-2 overflow-x-auto [scrollbar-width:none]">
            {models.map((m) => (
              <button key={m.slug} onClick={() => setSelectedModel(m)}
                className={`flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[12px] transition whitespace-nowrap ${selectedModel?.slug === m.slug ? "border-glow bg-glow/10 text-lumen" : "border-lumen/15 text-lumen/40 hover:text-lumen/70"}`}>
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${TIER_COLORS[m.tier] ?? "bg-lumen/40"}`} />
                {m.name}
                <span className="text-[10px] text-aqua/80">${(m.credits_per_request * 0.01).toFixed(2)}</span>
              </button>
            ))}
          </div>
          {selectedModel && (
            <span className="ml-auto hidden shrink-0 font-mono text-[11px] text-aqua/70 lg:block">
              {selectedModel.parameter_count} · {(selectedModel.max_context_tokens / 1000).toFixed(0)}k ctx
            </span>
          )}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          {messages.length === 0 && !streaming ? (
            <div className="flex flex-col items-center justify-center h-full text-center max-w-[480px] mx-auto">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-glow">
                <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5 text-night">
                  <path d="M10 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" fill="currentColor" />
                  <path d="M3 17c0-3.314 3.134-6 7-6s7 2.686 7 6H3z" fill="currentColor" />
                </svg>
              </div>
              <p className="font-display text-[26px] text-lumen">
                {selectedModel ? selectedModel.name : "Pick a model"}
              </p>
              <p className="mt-2 text-[13px] text-lumen/45 leading-relaxed">
                {selectedModel ? selectedModel.description : "Choose one from the bar above and start typing."}
              </p>
              {selectedModel && (
                <div className="mt-5 flex items-center gap-3 rounded-full border border-lumen/15 bg-raised px-4 py-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-aqua" />
                  <span className="font-mono text-[11px] text-lumen/45">
                    ${(selectedModel.credits_per_request * 0.01).toFixed(2)} per request · 0% protocol fee
                  </span>
                </div>
              )}
              {credits < (selectedModel?.credits_per_request ?? 0) && (
                <div className="mt-4 rounded-sm border border-amber-400/25 bg-amber-400/10 px-4 py-3">
                  <p className="text-[12px] text-lumen/60">
                    This model costs ${((selectedModel?.credits_per_request ?? 0) * 0.01).toFixed(2)} per request and you have ${(credits * 0.01).toFixed(2)}.{" "}
                    <a href="/app/settings" className="text-lumen/80 underline hover:text-glow">See your balance</a>
                  </p>
                </div>
              )}
            </div>
          ) : (
            <>
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  {msg.role === "assistant" && (
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-glow">
                      <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5 text-night">
                        <path d="M10 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" fill="currentColor" />
                        <path d="M3 17c0-3.314 3.134-6 7-6s7 2.686 7 6H3z" fill="currentColor" />
                      </svg>
                    </div>
                  )}
                  <div className={`max-w-[70%] px-4 py-3 ${msg.role === "user" ? "rounded-sm border border-lumen/10 bg-raised" : "border-l border-lumen/15"}`}>
                    <p className="text-[14px] leading-relaxed whitespace-pre-wrap text-lumen/90">{msg.content}</p>
                    <p className="mt-1.5 font-mono text-[10px] text-lumen/30">{msg.tokens} tokens</p>
                  </div>
                </div>
              ))}

              {streaming && (
                <div className="flex gap-3 justify-start">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-glow">
                    <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5 text-night">
                      <path d="M10 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" fill="currentColor" />
                      <path d="M3 17c0-3.314 3.134-6 7-6s7 2.686 7 6H3z" fill="currentColor" />
                    </svg>
                  </div>
                  <div className="max-w-[70%] border-l border-lumen/15 px-4 py-3">
                    {streamedText ? (
                      <p className="text-[14px] leading-relaxed whitespace-pre-wrap text-lumen/90">
                        {streamedText}
                        <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-glow align-text-bottom" />
                      </p>
                    ) : (
                      <div className="flex gap-1 py-1">
                        {[0, 1, 2].map(i => (
                          <span key={i} className="h-1.5 w-1.5 rounded-full bg-lumen/30 animate-bounce"
                            style={{ animationDelay: `${i * 120}ms` }} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-lumen/15 bg-night-2 px-4 py-3">
          <div className="flex items-end gap-3">
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={selectedModel ? `Talk to ${selectedModel.name}...` : "Pick a model first"}
              disabled={!selectedModel || sending}
              className="flex-1 resize-none rounded-sm border border-lumen/20 bg-night px-4 py-3 text-[14px] text-lumen placeholder:text-lumen/30 transition focus:border-glow focus:outline-none"
              style={{
                minHeight: "44px",
                maxHeight: "120px",
              }}
            />
            <button
              onClick={sendMessage}
              disabled={!canSend}
              className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-glow font-bold text-night transition hover:bg-lumen disabled:opacity-30 disabled:cursor-not-allowed">
              <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                <path d="M10 15V5M5 10l5-5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <div className="mt-2 flex items-center gap-3 px-1">
            <span className="h-1.5 w-1.5 rounded-full bg-aqua" />
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/45">
              Priced in USDC · 0% protocol fee
              {selectedModel && ` · $${(selectedModel.credits_per_request * 0.01).toFixed(2)} per request`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
