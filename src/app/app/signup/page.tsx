"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const INPUT_CLASS = "w-full rounded-sm border border-lumen/20 bg-night-2 px-3.5 py-2.5 text-[15px] text-lumen placeholder:text-lumen/30 focus:border-glow focus:outline-none transition";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email, password,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) { setError(error.message); setLoading(false); return; }
    setSuccess(true);
    setLoading(false);
  }

  if (success) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <div className="w-full max-w-[400px] text-center">
          <div className="mb-6 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-aqua/15">
              <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7 text-aqua">
                <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <h1 className="font-display text-3xl text-lumen">Check your email</h1>
          <p className="mt-3 text-[15px] text-lumen/70 leading-relaxed">
            We sent a confirmation link to{" "}
            <span className="font-[500] text-lumen">{email}</span>.
            Click it to activate your account.
          </p>
          <Link href="/app/login"
            className="mt-8 inline-block text-[14px] font-[500] text-lumen/70 underline underline-offset-4 hover:text-glow transition-colors">
            Back to sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full">
      <header className="flex items-center justify-end px-8 py-5">
        <span className="text-[14px] text-lumen/45">
          Already have an account?{" "}
          <Link href="/app/login"
            className="font-[500] text-lumen/70 underline underline-offset-4 hover:text-glow transition-colors">
            Sign in
          </Link>
        </span>
      </header>

      <div className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="w-full max-w-[420px] rounded-sm border border-lumen/15 bg-raised p-8 shadow-[0_0_40px_-10px_rgb(168_85_247/0.25)]">
          <div className="mb-8">
            <h1 className="font-display text-4xl text-lumen">Create your account</h1>
            <p className="mt-2 text-[15px] text-lumen/70 leading-relaxed">
              Talk to open models, or set up a node and get paid in USDC.
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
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
              <label htmlFor="password" className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.14em] text-lumen/50">Password</label>
              <input
                id="password" type="password" autoComplete="new-password" required minLength={8}
                value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 8 characters"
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
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
