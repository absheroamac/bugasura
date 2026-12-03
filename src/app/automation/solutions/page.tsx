import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AutomationHero from "@/components/sections/automation/AutomationHero";
import IndustryJourneys from "@/components/sections/automation/IndustryJourneys";
import { AUTOMATION_APP } from "@/lib/automation";

export const metadata: Metadata = {
  title: "Solutions — Bugasura Automation",
  description: "Automation for the journeys your industry lives by: healthcare, banking, insurance, retail, fintech, OTT, travel, edtech and more.",
  alternates: { canonical: "/automation/solutions" },
};

export default function AutomationSolutionsPage() {
  return (
    <main className="flex flex-col gap-2">
      <Navbar />

      <AutomationHero
        tone="orange"
        eyebrow="Solutions"
        title={<>Fluent in the journeys your industry lives by.</>}
        body="The Asura doesn't just click buttons — it runs the flows that matter in your domain, across every surface they ship on."
        image={{ src: "/illustrations/engineering-teams.avif", width: 1518, height: 1425, alt: "Asura racing around a track between failed and passed checkpoints" }}
      />

      <section aria-label="Industries" style={{ padding: "clamp(40px, 6vw, 80px) clamp(16px, 5vw, 64px)" }}>
        <IndustryJourneys titleAs="h2" />
      </section>

      <Footer cta={{
        heading: <>Your domain,</>,
        subheading: <>automated.</>,
        body: "Every journey your customers take — run on every screen they take it on.",
        primaryLabel: "Get started",
        primaryHref: AUTOMATION_APP,
        secondaryLabel: "Tour the product",
        secondaryHref: "/automation#features",
        secondarySameTab: true,
      }} />
    </main>
  );
}
