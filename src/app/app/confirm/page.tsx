import Link from "next/link";

export default function ConfirmPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-[420px] text-center">
        <div className="mb-6 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-aqua/15">
            <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-aqua" aria-hidden="true">
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <h1 className="font-display text-4xl text-lumen">You&apos;re in</h1>
        <p className="mt-3 text-[16px] text-lumen/70 leading-relaxed">
          Your email is confirmed. Head inside to talk to open models or set up a node.
        </p>

        <Link href="/app" className="mt-8 inline-block rounded-full bg-glow px-7 py-3 text-[15px] font-bold text-night transition-colors hover:bg-lumen">
          Open the dashboard
        </Link>
      </div>
    </div>
  );
}
