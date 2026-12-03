import type { Metadata } from "next";
import Image from "next/image";
import { Bug, CalendarClock, ChartLine, ClipboardList, GitBranch, Globe, MessageSquareText, MonitorSmartphone, Plug, RadioTower, RefreshCw, Server, Smartphone, SquareTerminal, Tv } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Heading, BodyText, Eyebrow } from "@/components/ui";
import AutomationHero from "@/components/sections/automation/AutomationHero";
import SectionIntro from "@/components/sections/automation/SectionIntro";
import IconBox, { ACCENTS } from "@/components/sections/automation/IconBox";
import PlatformShowcase from "@/components/sections/automation/PlatformShowcase";
import IndustryJourneys from "@/components/sections/automation/IndustryJourneys";
import { TYPE } from "@/components/sections/automation/type";
import { AUTOMATION_APP, TALK_TO_US } from "@/lib/automation";

export const metadata: Metadata = {
  title: "Bugasura Automation — Self-healing tests on every screen",
  description: "Author tests in plain English and run them on real browsers, phones and TVs. Self-healing keeps every flow green while the product changes underneath.",
  alternates: { canonical: "/automation" },
};

const surfaces = [
  { Icon: Globe,             accent: "blue",   label: "Web",           desc: "Real browsers" },
  { Icon: Server,            accent: "red",    label: "API",           desc: "Chained requests" },
  { Icon: MonitorSmartphone, accent: "orange", label: "Mobile web",    desc: "Responsive viewports" },
  { Icon: Smartphone,        accent: "gray",   label: "Native mobile", desc: "Real devices" },
  { Icon: Tv,                accent: "blue",   label: "OTT / TV",      desc: "Couch screen" },
] as const;

const leadFeatures = [
  {
    Icon: MessageSquareText,
    accent: "red" as const,
    title: "Write it in plain English",
    body: "Describe the flow the way you'd tell a teammate. The Asura turns it into real, runnable steps grounded in your live app — no selectors, no boilerplate.",
  },
  {
    Icon: RefreshCw,
    accent: "blue" as const,
    title: "Locators that heal themselves",
    body: "Elements are found by intent — role, text, label — so a UI change adapts instead of breaking. Failures come back explained, not mysterious.",
  },
];

const moreFeatures = [
  { Icon: RadioTower,     accent: "orange" as const, title: "Live device runs & Lab", body: "A shared lab of browsers, phones and TVs — routed on demand, streamed live, auto-recorded." },
  { Icon: Bug,            accent: "gray" as const,   title: "Bugs, filed for you",    body: "Any failed step becomes a tracker-ready bug with steps-to-reproduce and evidence attached." },
  { Icon: GitBranch,      accent: "red" as const,    title: "Code & Git",             body: "Open the editor, save to your framework, push to GitHub or Bitbucket." },
  { Icon: ClipboardList,  accent: "blue" as const,   title: "Tests & Runs",           body: "Per-step reports — screenshots, timing and the exact failing step." },
  { Icon: CalendarClock,  accent: "blue" as const,   title: "Schedules",              body: "Nightly regressions, pre-release smoke checks, or your own cron." },
  { Icon: ChartLine,      accent: "red" as const,    title: "Insights",               body: "Flaky, slow and failing scenarios surface automatically with trends." },
  { Icon: Plug,           accent: "gray" as const,   title: "Integrations",           body: "Git, Bitbucket, Jira, Slack and GitHub — wired into the run loop." },
  { Icon: SquareTerminal, accent: "orange" as const, title: "CLI & CI",               body: "The same engine from your terminal or pipeline — fully scriptable." },
];

const loop = [
  { title: "Author", body: "Describe the flow in plain English." },
  { title: "Heal",   body: "Locators re-match by intent when the UI shifts." },
  { title: "Run",    body: "Real browsers, devices and TVs — live." },
  { title: "Report", body: "Per-step evidence: screenshots, timing, logs." },
  { title: "Bug",    body: "Failures become tracker-ready bugs with proof." },
  { title: "Ship",   body: "Pushed to Jira, GitHub or Slack — loop closed." },
];

const stats = [
  { value: "5", label: "surfaces automated" },
  { value: "94%", label: "self-heal success" },
  { value: "12+", label: "industry domains" },
  { value: "1", label: "closed loop" },
];

const cardStyle = { borderRadius: 24, padding: "clamp(24px, 3vw, 36px)" };

export default function AutomationPage() {
  return (
    <main className="flex flex-col gap-2">
      <Navbar />

      <AutomationHero
        tone="orange"
        eyebrow="From the house of Moolya"
        title={<>The Asura that devours bugs on every screen.</>}
        body="Author tests in plain English. Run them on real browsers, phones and TVs. Self-healing keeps every flow green while the product changes underneath — author once, run everywhere it matters."
        primary={{ label: "Summon the Asura", href: AUTOMATION_APP }}
        secondary={{ label: "Watch it run", href: "#showcase" }}
        note="No framework setup — describe a flow and run it in minutes"
        image={{ src: "/illustrations/automation-hero.avif", width: 1292, height: 1217, alt: "Asura relaxing in an armchair while four mechanical arms stamp and stack his work" }}
      >
        {/* Runs everywhere */}
        <div className="px-4 lg:px-20 pb-4 lg:pb-10">
          <Eyebrow variant="badge" color="#ffffff" className="text-center" style={{ fontSize: "14px", marginBottom: "16px" }}>
            Runs everywhere
          </Eyebrow>
          <ul className="grid grid-cols-2 lg:grid-cols-5 gap-3" style={{ listStyle: "none" }}>
            {surfaces.map(({ Icon, accent, label, desc }, i) => (
              <li key={label} className={`flex flex-col${i === surfaces.length - 1 ? " col-span-2 lg:col-span-1" : ""}`} style={{ background: "#FFF6E2", borderRadius: 20, padding: 20 }}>
                <IconBox Icon={Icon} accent={accent} />
                <Heading level="card" as="h2" style={{ fontSize: TYPE.cardSmall, margin: "14px 0 6px" }}>{label}</Heading>
                <BodyText style={{ fontSize: "13px", lineHeight: 1.6 }}>{desc}</BodyText>
              </li>
            ))}
          </ul>
        </div>
      </AutomationHero>

      {/* HOW IT WORKS */}
      <section id="how-it-works" style={{ padding: "clamp(48px, 8vw, 80px) clamp(20px, 6vw, 80px)" }}>
        <SectionIntro
          eyebrow="How it works"
          title={<>From plain English to a filed bug&nbsp;— one loop.</>}
          body="No stitching tools together: the whole cycle lives in one place."
        />
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" style={{ listStyle: "none" }}>
          {loop.map((step, i) => (
            <li key={step.title} style={{ background: "#ffffff", border: "1px solid var(--hairline)", borderRadius: 24, padding: 28 }}>
              <p style={{ fontFamily: "'Clash Grotesk', sans-serif", fontWeight: 600, fontSize: 24, lineHeight: 1, marginBottom: 20 }}>
                <span style={{ color: "#E52727" }}>{String(i + 1).padStart(2, "0")}</span>
              </p>
              <Heading level="step" as="h3" style={{ fontSize: TYPE.card, marginBottom: 10 }}>{step.title}</Heading>
              <BodyText style={{ fontSize: "15px", lineHeight: 1.65 }}>{step.body}</BodyText>
            </li>
          ))}
        </ol>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ padding: "clamp(48px, 8vw, 80px) clamp(20px, 6vw, 80px)" }}>
        <SectionIntro
          align="split"
          eyebrow="Features"
          title={<>One deity, the whole testing loop.</>}
          body="Author, heal, run and report in one place — no stitching five tools together, no framework to babysit."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {leadFeatures.map(({ Icon, accent, title, body }) => (
            <article key={title} className="flex flex-col sm:col-span-2" style={{ ...cardStyle, background: ACCENTS[accent].tint }}>
              <IconBox Icon={Icon} accent={accent} />
              <Heading level="subsection" as="h3" style={{ fontSize: TYPE.cardLarge, margin: "20px 0 14px" }}>{title}</Heading>
              <BodyText style={{ fontSize: "15px", lineHeight: 1.7 }}>{body}</BodyText>
            </article>
          ))}

          {moreFeatures.map(({ Icon, accent, title, body }) => (
            <article key={title} className="flex flex-col" style={{ background: ACCENTS[accent].tint, borderRadius: 24, padding: 24 }}>
              <IconBox Icon={Icon} accent={accent} />
              <Heading level="step" as="h3" style={{ fontSize: TYPE.cardSmall, lineHeight: 1.2, margin: "18px 0 10px" }}>{title}</Heading>
              <BodyText style={{ fontSize: "15px", lineHeight: 1.65 }}>{body}</BodyText>
            </article>
          ))}
        </div>
      </section>

      <PlatformShowcase />

      {/* SOLUTIONS BY INDUSTRY */}
      <section id="solutions" style={{ padding: "clamp(48px, 8vw, 80px) clamp(16px, 5vw, 64px)" }}>
        <SectionIntro
          eyebrow="Solutions"
          title="Fluent in the journeys your industry lives by."
          body="The Asura doesn't just click buttons — it runs the flows that matter in your domain, across every surface they ship on."
        />
        <IndustryJourneys />
      </section>

      {/* STATS */}
      <section aria-label="Bugasura Automation in numbers" className="rounded-[32px] overflow-hidden">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-8 lg:flex lg:justify-center lg:gap-24 px-4 py-10 lg:px-20 lg:py-14">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse items-center text-center gap-2">
              <dt style={{ fontSize: 13, lineHeight: 1.55, color: "rgba(20,10,0,0.8)" }}>{label}</dt>
              <dd style={{ fontFamily: "'Clash Grotesk', sans-serif", fontWeight: 600, fontSize: TYPE.stat, lineHeight: 1, color: "#1A0A00" }}>{value}</dd>
            </div>
          ))}
        </dl>
        <Image
          src="/platform/bugasura-everywhere.avif"
          alt="Bugasura markers on buildings across a city"
          width={2400}
          height={1002}
          sizes="100vw"
          className="w-full h-auto block"
          loading="lazy"
        />
      </section>

      {/* STATEMENT */}
      <section className="text-center" style={{ padding: "clamp(64px, 10vw, 128px) clamp(24px, 6vw, 80px)" }}>
        <Heading level="section" as="p" style={{ fontSize: "clamp(32px, 4.6vw, 60px)", maxWidth: 900, margin: "0 auto" }}>
          A suite that survives the weekly UI churn — because it heals instead of breaking.
        </Heading>
        <Eyebrow variant="badge" color="#1E1E1E" style={{ marginTop: 28 }}>The Automation Asura · A Moolya product</Eyebrow>
      </section>

      <Footer cta={{
        heading: <>Summon the</>,
        subheading: <>Automation Asura.</>,
        body: "Start authoring self-healing tests today — every platform, every domain, one loop.",
        primaryLabel: "Get started",
        primaryHref: AUTOMATION_APP,
        secondaryLabel: "Talk to us",
        secondaryHref: TALK_TO_US,
      }} />
    </main>
  );
}
