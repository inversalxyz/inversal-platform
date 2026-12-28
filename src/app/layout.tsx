import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "../../public/fonts/InterVariable.woff2",
  display: "swap",
  variable: "--font-inter",
  weight: "100 900",
});

const inversalMono = localFont({
  src: "../../public/fonts/InversalMono.woff2",
  display: "swap",
  variable: "--font-inversal-mono",
  weight: "100 900",
});

const geistPixel = localFont({
  src: "../../public/fonts/GeistPixel-Square.woff2",
  display: "swap",
  variable: "--font-geist-pixel",
  weight: "400",
});

const instrumentSerif = localFont({
  src: "../../public/fonts/InstrumentSerif-Regular.ttf",
  display: "swap",
  variable: "--font-instrument-serif",
  weight: "400",
});

const raleway = localFont({
  src: "../../public/fonts/Raleway-Variable.woff2",
  display: "swap",
  variable: "--font-raleway",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://inversal.xyz"),
  title: {
    default: "Inversal | Pay the machine, not the middleman",
    template: "%s | Inversal",
  },
  description:
    "Inversal connects your AI tools directly to independent GPUs. Pay each machine in USDC on Solana, answer by answer, with a 0% protocol fee.",
  keywords: [
    "AI inference",
    "peer-to-peer AI",
    "OpenAI-compatible router",
    "open-weight models",
    "GPU inference",
    "sell GPU compute",
    "USDC payments",
    "Solana AI",
    "confidential inference",
    "Inversal",
  ],
  authors: [{ name: "Inversal", url: "https://inversal.xyz" }],
  openGraph: {
    type: "website",
    url: "https://inversal.xyz",
    siteName: "Inversal",
    title: "Inversal | Pay the machine, not the middleman",
    description:
      "Inversal connects your AI tools directly to independent GPUs. Pay each machine in USDC on Solana, answer by answer, with a 0% protocol fee.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@inversaldotxyz",
    title: "Inversal | Pay the machine, not the middleman",
    description:
      "Inversal connects your AI tools directly to independent GPUs. Pay each machine in USDC on Solana, answer by answer, with a 0% protocol fee.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${inversalMono.variable} ${geistPixel.variable} ${instrumentSerif.variable} ${raleway.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
