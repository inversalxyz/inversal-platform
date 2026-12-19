import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Inversal | Pay the machine, not the middleman";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [font, logo] = await Promise.all([
    readFile(join(process.cwd(), "public/fonts/InstrumentSerif-Regular.ttf")),
    readFile(join(process.cwd(), "public/images/logo.png"), "base64"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#050716",
          color: "#f1effb",
          fontFamily: "Instrument Serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 52 }}>
          <img src={`data:image/png;base64,${logo}`} alt="" width={96} height={96} />
          Inversal
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 116, lineHeight: 1.05 }}>
          <span>Pay the machine,</span>
          <span style={{ color: "#c084fc" }}>not the middleman.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32, color: "#a9a6c4" }}>
          <span>Direct AI inference, settled in USDC on Solana</span>
          <span>inversal.xyz</span>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Instrument Serif", data: font, weight: 400, style: "normal" }] },
  );
}
