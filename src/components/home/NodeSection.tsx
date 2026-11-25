import { SdkMockup } from "./mockups";
import { PixelButton, SectionTag } from "./ui";

export function NodeSection() {
  return (
    <section id="sdk" className="scroll-mt-16 border-b border-white/10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-24">
        {/* Left: pitch */}
        <div className="self-center">
          <SectionTag index="03" label="developers" />
          <h2 className="mt-6 font-heading text-3xl leading-[1.15] text-white md:text-4xl">
            Build on the network in TypeScript
          </h2>
          <p className="mt-6 text-base leading-7 text-white/70">
            One npm install gets you a fully typed client with streaming chat
            completions, wallet-based auth, and React hooks out of the box.
            Every job comes back with an on-chain receipt you can look up on
            Solscan, and a working integration fits in about ten lines of
            code.
          </p>

          <div className="mt-8 inline-flex items-center gap-3 border border-white/15 bg-white/[0.03] px-5 py-3">
            <span className="font-mono text-sm text-white/80">
              <span className="select-none text-neon">$ </span>
              npm install @inversal/sdk
            </span>
          </div>

          <div className="mt-8">
            <PixelButton href="https://www.npmjs.com/package/@inversal/sdk" variant="outline" external>
              View on npm
            </PixelButton>
          </div>
        </div>

        {/* Right: editor mockup */}
        <div className="min-w-0">
          <SdkMockup />
        </div>
      </div>
    </section>
  );
}
