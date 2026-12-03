"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const INPUT_CLASS = "w-full rounded-sm border border-lumen/20 bg-night-2 px-3.5 py-2.5 text-[15px] text-lumen placeholder:text-lumen/30 focus:border-glow focus:outline-none transition";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setError(error.message); setLoading(false); return; }
    router.push("/app");
    router.refresh();
  }

  return (
    <div className="flex flex-col min-h-full">
      <header className="flex items-center justify-end px-8 py-5">
        <span className="text-[14px] text-lumen/45">
          New here?{" "}
          <Link href="/app/signup" className="font-[500] text-lumen/70 underline underline-offset-4 hover:text-glow transition-colors">
            Create an account
          </Link>
        </span>
      </header>

      <div className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="w-full max-w-[420px] rounded-sm border border-lumen/15 bg-raised p-8 shadow-[0_0_40px_-10px_rgb(168_85_247/0.25)]">
          <div className="mb-8">
            <h1 className="font-display text-4xl text-lumen">Good to see you</h1>
            <p className="mt-2 text-[15px] text-lumen/70">Sign in and pick up where you left off.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/50">Email</label>
              <input
                id="email" type="email" autoComplete="email" required
                value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="password" className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/50">Password</label>
                <Link href="/app/forgot-password" className="text-[13px] text-lumen/45 hover:text-glow transition-colors">
                  Forgot password?
                </Link>
              </div>
              <input
                id="password" type="password" autoComplete="current-password" required
                value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={INPUT_CLASS}
              />
            </div>

            {error && (
              <div className="rounded-sm border border-red-400/30 bg-red-400/10 px-4 py-3">
                <p className="text-[13px] text-red-400">{error}</p>
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full cursor-pointer rounded-full bg-glow py-2.5 text-[15px] font-bold text-night transition-colors hover:bg-lumen disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
