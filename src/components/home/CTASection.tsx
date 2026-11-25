import { PixelButton } from "./ui";

export function CTASection() {
  return (
    <section className="px-dot-grid relative overflow-hidden border-b border-white/10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 50% 100%, rgba(139,92,246,0.18), transparent 70%)",
        }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 pb-8 pt-24 text-center lg:pt-32">
        <h2 className="font-heading text-4xl leading-[1.1] text-white md:text-6xl">
          No waitlist.
          <br />
          <span className="text-neon">The door is open.</span>
        </h2>
        <p className="mt-6 max-w-xl text-base leading-7 text-white/60">
          A live network, an open door, and receipts for everything.
        </p>
        <div className="mt-10">
          <PixelButton href="/app">Launch the app</PixelButton>
        </div>

        {/* Giant pixel wordmark bleeding off the bottom edge */}
        <div
          aria-hidden
          className="pointer-events-none mt-20 w-full select-none overflow-hidden whitespace-nowrap"
        >
          <span className="block translate-y-[18%] text-center font-heading text-[11.5vw] leading-none text-neon/25">
            INVERSAL
          </span>
        </div>
      </div>
    </section>
  );
}
