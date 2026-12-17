import Image from "next/image";
import Link from "next/link";
import { Art } from "./Art";

export function FinalCta() {
  return (
    <section className="grain relative overflow-hidden border-b border-lumen/15">
      <Art name="cta" imgClassName="opacity-70" />
      <div aria-hidden className="absolute bottom-[-45%] left-1/2 h-[620px] w-[1100px] -translate-x-1/2 rounded-full bg-glow/25 blur-[160px]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-night via-night/60 to-night/30" />

      <div className="reveal relative z-[2] mx-auto max-w-6xl px-5 py-24 text-center md:px-8 lg:py-36">
        <Image
          src="/images/logo.png"
          alt=""
          width={120}
          height={120}
          className="mx-auto h-20 w-20 drop-shadow-[0_0_48px_rgb(168_85_247/0.75)] sm:h-24 sm:w-24"
        />
        <h2 className="mx-auto mt-8 max-w-[760px] text-5xl leading-[1.05] text-lumen sm:text-[76px]">
          Take the <em className="ribbon-text">direct route.</em>
        </h2>
        <p className="mx-auto mt-7 max-w-[560px] font-display text-xl leading-[1.5] text-lumen/70 italic">
          One local address for your tools. One wallet to pay from. Nothing taken
          in between.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
          <Link
            href="/app/chat"
            className="btn-glow flex h-13 items-center rounded-full px-8 text-[16px] font-bold"
          >
            Start chatting
          </Link>
          <Link
            href="/app/earn"
            className="flex h-13 items-center rounded-full border-2 border-lumen/80 bg-night/30 px-8 text-[16px] font-bold text-lumen backdrop-blur transition-colors hover:bg-lumen hover:text-night"
          >
            Run a node
          </Link>
        </div>
      </div>
    </section>
  );
}
