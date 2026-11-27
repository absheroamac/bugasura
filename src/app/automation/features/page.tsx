import type { Metadata } from "next";
import { Bug, CalendarClock, ChartLine, ClipboardList, GitBranch, HeartPulse, Plug, RadioTower, SquareTerminal, WandSparkles } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Heading, BodyText } from "@/components/ui";
import AutomationHero from "@/components/sections/automation/AutomationHero";
import SectionIntro from "@/components/sections/automation/SectionIntro";
import IconBox, { ACCENTS, type Accent } from "@/components/sections/automation/IconBox";
import { TYPE } from "@/components/sections/automation/type";
import { AUTOMATION_APP } from "@/lib/automation";

export const metadata: Metadata = {
  title: "Features — Bugasura Automation",
  description: "Plain-English authoring, self-healing runs, live devices, filed bugs, schedules, insights, integrations and CI. Everything is live in the product today.",
  alternates: { canonical: "/automation/features" },
};

const features = [
  { Icon: WandSparkles,   title: "AI Playground",          body: "Describe a scenario in plain English — the steps write themselves. Explore, bulk-generate and edit visually." },
  { Icon: HeartPulse,     title: "Self-healing runs",      body: "Intent-based locators that survive UI churn — found by role, text or label, not brittle selectors." },
  { Icon: RadioTower,     title: "Live device runs & Lab", body: "A shared lab of browsers, phones and TVs — routed on demand, streamed live, auto-recorded." },
  { Icon: Bug,            title: "Bugs, filed for you",    body: "Any failed step becomes a tracker-ready bug with steps-to-reproduce and evidence attached." },
  { Icon: GitBranch,      title: "Code & Git",             body: "Open the editor, save to your framework, push to GitHub or Bitbucket." },
  { Icon: ClipboardList,  title: "Tests & Runs",           body: "Per-step reports — screenshots, timing and the exact failing step." },
  { Icon: CalendarClock,  title: "Schedules",              body: "Nightly regressions, pre-release smoke checks, or your own cron." },
  { Icon: ChartLine,      title: "Insights",               body: "Flaky, slow and failing scenarios surface automatically with trends." },
  { Icon: Plug,           title: "Integrations",           body: "Git, Bitbucket, Jira, Slack and GitHub — wired into the run loop." },
  { Icon: SquareTerminal, title: "CLI & CI",               body: "The same engine from your terminal or pipeline — fully scriptable." },
];

const loop = [
  { title: "Author", body: "Describe the flow in plain English." },
  { title: "Heal",   body: "Locators re-match by intent when the UI shifts." },
  { title: "Run",    body: "Real browsers, devices and TVs — live." },
  { title: "Report", body: "Per-step evidence: screenshots, timing, logs." },
  { title: "Bug",    body: "Failures become tracker-ready bugs with proof." },
  { title: "Ship",   body: "Pushed to Jira, GitHub or Slack — loop closed." },
];

const cycle: Accent[] = ["red", "blue", "orange", "gray"];

export default function AutomationFeaturesPage() {
  return (
    <main className="flex flex-col gap-2">
      <Navbar />

      <AutomationHero
        tone="blue"
        eyebrow="Features"
        title={<>Everything is live in the product today.</>}
        body="No roadmap slides — each of these ships in the current build, wired end to end."
        image={{ src: "/illustrations/test-management.avif", width: 1518, height: 1425, alt: "Asura reviewing a wall of test results" }}
      />

      {/* FEATURE GRID */}
      <section aria-label="Features" style={{ padding: "clamp(40px, 6vw, 80px) clamp(16px, 5vw, 64px)" }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
          {features.map(({ Icon, title, body }, i) => {
            const accent = cycle[i % cycle.length];
            return (
              <article key={title} className="flex flex-col" style={{ background: ACCENTS[accent].tint, borderRadius: 24, padding: 24 }}>
                <IconBox Icon={Icon} accent={accent} />
                <Heading level="step" as="h2" style={{ fontSize: TYPE.cardSmall, lineHeight: 1.2, margin: "18px 0 10px" }}>{title}</Heading>
                <BodyText style={{ fontSize: "15px", lineHeight: 1.65 }}>{body}</BodyText>
              </article>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="rounded-[32px]" style={{ padding: "clamp(40px, 6vw, 80px) clamp(16px, 6vw, 80px)" }}>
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

      <Footer cta={{
        heading: <>Summon the</>,
        subheading: <>Automation Asura.</>,
        body: "Start authoring self-healing tests today — every platform, every domain, one loop.",
        primaryLabel: "Get started",
        primaryHref: AUTOMATION_APP,
        secondaryLabel: "Tour the product",
        secondaryHref: "/automation#showcase",
        secondarySameTab: true,
      }} />
    </main>
  );
}
