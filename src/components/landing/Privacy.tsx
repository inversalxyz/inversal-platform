import Image from "next/image";
import { Art, findArt } from "./Art";

const guarantees = [
  {
    title: "Direct by default",
    copy: "Every request goes from your computer to the node over an encrypted connection. Inversal is not in the path and never receives your prompt. On a standard route, the node you use can read it.",
  },
  {
    title: "Sealed when it matters",
    copy: "Add :sealed and the router uses only secure hardware it has verified. Your prompt is encrypted to that hardware, so the machine's owner cannot read it either.",
  },
  {
    title: "It refuses, never downgrades",
    copy: "If no node passes the hardware checks, the request stops on your computer. It is never sent unprotected instead.",
  },
];

function SealVisual() {
  const hasArt = findArt("sealed") !== null;
  return (
    <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[260px] lg:max-w-[340px]">
      {hasArt ? (
        <div className="absolute inset-0 overflow-hidden rounded-full border border-lumen/15 shadow-[0_0_120px_-20px_rgb(168_85_247/0.6)]">
          <Art name="sealed" sizes="(min-width: 1024px) 460px, 360px" imgClassName="scale-[1.35]" />
        </div>
      ) : (
        <>
          <div className="absolute inset-[18%] rounded-full bg-glow/25 blur-3xl" />
          <div className="absolute inset-0 rounded-full border border-lumen/10" />
          <div className="absolute inset-[12%] rounded-full border border-dashed border-lumen/15" />
          <div className="absolute inset-[24%] rounded-full border border-glow/30" />
          <div className="seal-ring absolute inset-0 rounded-full" />
          <Image
            src="/images/logo.png"
            alt=""
            width={160}
            height={160}
            className="absolute top-1/2 left-1/2 w-[38%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_40px_rgb(168_85_247/0.6)]"
          />
        </>
      )}
    </div>
  );
}

export function Privacy() {
  return (
    <section id="privacy" className="relative overflow-hidden border-b border-lumen/15">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="reveal">
            <p className="font-mono text-[11px] tracking-[0.12em] text-aqua uppercase">
              Sealed routing
            </p>

            <div className="mt-6 border-l-2 border-glow pl-6 sm:pl-9">
              <p className="font-display text-3xl leading-[1.15] text-lumen sm:text-[48px]">
                Verified hardware,{" "}
                <em className="ribbon-text">or no request.</em>
              </p>
            </div>

            <p className="mt-8 max-w-[600px] text-[16px] leading-[1.65] font-medium text-lumen/70">
              A privacy policy asks for your trust. Sealed checks the machine first:
              that the hardware is genuine, up to date and running the published
              node software. Prompts and answers never go on-chain.
            </p>
          </div>

          <SealVisual />
        </div>

        <div className="reveal mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 lg:mt-20">
          {guarantees.map((g) => (
            <div key={g.title} className="relative pt-5">
              <div aria-hidden className="ribbon-rule absolute inset-x-0 top-0 h-[2px]" />
              <h3 className="text-2xl text-lumen">{g.title}</h3>
              <p className="mt-3 text-[14.5px] leading-[1.65] font-medium text-lumen/65">
                {g.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
