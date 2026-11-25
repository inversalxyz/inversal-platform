const items = [
  "Llama 3.3 70B · 40 credits",
  "Qwen3 8B · 8 credits",
  "DeepSeek R1 · 18 credits",
  "Mistral 7B · 8 credits",
  "400ms blocks",
  "sub-cent fees",
  "0 logs kept",
  "75-85% of every job to workers",
  "buyback & burn, weekly, on-chain",
];

function TickerHalf({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden}>
      {items.map((item) => (
        <span
          key={item}
          className="flex items-center whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.16em] text-white/55"
        >
          <span className="px-7">{item}</span>
          <span className="select-none text-neon">+</span>
        </span>
      ))}
    </div>
  );
}

export function TickerBar() {
  return (
    <div className="w-full overflow-hidden border-b border-white/10 bg-background py-3.5">
      <div className="home-ticker-track">
        <TickerHalf />
        <TickerHalf ariaHidden />
      </div>
    </div>
  );
}
