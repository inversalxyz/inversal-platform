import Link from "next/link";
import { Art } from "./Art";

const barcode = [3, 1, 2, 1, 4, 1, 1, 2, 3, 1, 2, 4, 1, 1, 3, 2, 1, 1, 4, 2, 1, 3, 1, 2, 1, 4, 1, 2];

function ReceiptRow({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <span className="text-receipt-ink/60">{label}</span>
      <span className={strong ? "font-semibold text-receipt-ink" : "text-receipt-ink"}>{value}</span>
    </div>
  );
}

function Divider() {
  return <div className="my-3 border-t border-dashed border-receipt-ink/25" />;
}

function SettlementReceipt() {
  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      <div aria-hidden className="receipt-glow absolute -inset-10 rounded-full bg-glow/25 blur-3xl" />
      <div aria-hidden className="receipt-ground absolute -bottom-12 left-1/2 h-8 w-3/4 -translate-x-1/2 rounded-full bg-black/70 blur-2xl" />
      <div className="receipt-float relative">
      <div className="relative bg-receipt px-6 pt-6 pb-5 font-mono text-[12px] leading-relaxed shadow-[0_0_80px_-12px_rgb(168_85_247/0.45),0_24px_50px_-24px_rgb(0_0_0/0.8)]">
        <div className="text-center">
          <p className="font-display text-2xl tracking-normal text-receipt-ink">Inversal</p>
          <p className="mt-1 text-[10px] tracking-[0.3em] text-receipt-ink/55 uppercase">
            Answer receipt
          </p>
        </div>

        <Divider />
        <ReceiptRow label="MODEL" value="llama-3.3-70b" />
        <ReceiptRow label="ROUTE" value="you → node, direct" />
        <ReceiptRow label="TOKENS IN" value="1,180" />
        <ReceiptRow label="TOKENS OUT" value="412" />

        <Divider />
        <ReceiptRow label="IN, $0.20 / M" value="$0.000236" />
        <ReceiptRow label="OUT, $0.60 / M" value="$0.000247" />
        <ReceiptRow label="THIS ANSWER" value="$0.000483" strong />

        <Divider />
        <ReceiptRow label="NODE RECEIVES" value="100%" strong />
        <ReceiptRow label="PROTOCOL FEE" value="0%" />
        <ReceiptRow label="SIGNED BY" value="your computer" />

        <Divider />
        <div aria-hidden className="flex h-9 items-stretch justify-center gap-[3px]">
          {barcode.map((w, i) => (
            <span key={i} className="bg-receipt-ink" style={{ width: `${w}px` }} />
          ))}
        </div>
        <p className="mt-3 text-center text-[10px] tracking-[0.14em] text-receipt-ink/50 uppercase">
          Example · each node sets its own price
        </p>
      </div>
      <div className="receipt-tear relative" />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="grain relative overflow-hidden border-b border-lumen/15">
      <Art name="hero" priority imgClassName="object-[70%_center] opacity-60 lg:opacity-95" />
      <div aria-hidden className="absolute -top-40 right-[-10%] h-[640px] w-[640px] rounded-full bg-glow/20 blur-[140px]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-night via-night/80 to-night/10" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-night to-transparent" />

      <div className="relative z-[2] mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-5 pt-36 pb-20 md:px-8 lg:min-h-[100svh] lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:pt-32 lg:pb-28">
        <div>
          <p className="font-mono text-[11px] tracking-[0.12em] text-aqua uppercase">
            Direct AI inference · settled on Solana
          </p>

          <h1 className="mt-6 text-[48px] leading-[1.0] text-lumen sm:text-[68px] lg:text-[84px]">
            Pay the machine,
            <br />
            not the <em className="ribbon-text">middleman.</em>
          </h1>

          <p className="mt-7 max-w-[540px] text-[17px] leading-[1.65] font-medium text-lumen/75">
            Inversal connects your AI tools straight to independent GPUs. You pay
            each machine in USDC, answer by answer, and the protocol takes
            nothing.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link
              href="/app/chat"
              className="btn-glow flex h-12 items-center rounded-full px-7 text-[15px] font-bold"
            >
              Start chatting
            </Link>
            <Link
              href="/app/earn"
              className="text-[15px] font-bold text-lumen underline decoration-2 underline-offset-[6px] transition-colors hover:text-glow"
            >
              Run a node, keep 100% →
            </Link>
          </div>
        </div>

        <SettlementReceipt />
      </div>
    </section>
  );
}
