import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Surfaces } from "@/components/landing/Surfaces";
import { Settlement } from "@/components/landing/Settlement";
import { Pricing } from "@/components/landing/Pricing";
import { Earn } from "@/components/landing/Earn";
import { Privacy } from "@/components/landing/Privacy";
import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="ledger-home relative min-h-screen bg-night text-lumen">
      <Navbar />
      <main>
        <Hero />
        <Surfaces />
        <Settlement />
        <Pricing />
        <Earn />
        <Privacy />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
