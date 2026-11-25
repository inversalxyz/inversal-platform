import { ExplorerMockup } from "./mockups";
import { PixelButton, SectionTag } from "./ui";

export function ExplorerSection() {
  return (
    <section className="border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <SectionTag index="04" label="inversal explorer" />
            <h2 className="mt-6 font-heading text-3xl leading-[1.15] text-white md:text-5xl">
              Watch the whole network, in public
            </h2>
            <p className="mt-6 text-base leading-7 text-white/70">
              A live feed of active jobs and settlements, a worker leaderboard
              with earnings and reputation, and the full buyback-and-burn
              history. Every entry carries an on-chain proof link, and none of
              it sits behind a login.
            </p>
          </div>
          <div className="shrink-0">
            <PixelButton href="/app/jobs">Open the Explorer</PixelButton>
          </div>
        </div>

        <div className="mt-14">
          <ExplorerMockup />
        </div>
      </div>
    </section>
  );
}
