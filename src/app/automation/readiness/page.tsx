import type { Metadata } from "next";
import { ClipboardCheck, DatabaseBackup, Gauge, Grid3x3, ListOrdered, MessagesSquare, Scale, ScanSearch, ShieldAlert, TriangleAlert, UserLock, Users } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Heading, BodyText, Eyebrow } from "@/components/ui";
import AutomationHero from "@/components/sections/automation/AutomationHero";
import SectionIntro from "@/components/sections/automation/SectionIntro";
import IconBox, { ACCENTS, type Accent } from "@/components/sections/automation/IconBox";
import ReadinessForm from "@/components/sections/automation/ReadinessForm";
import { TYPE } from "@/components/sections/automation/type";
import { AUTOMATION_APP } from "@/lib/automation";

export const metadata: Metadata = {
  title: "Vibe-coded readiness — Bugasura Automation",
  description: "An independent verdict on software built with AI. We find the gaps in AI-generated code before your customers do.",
  alternates: { canonical: "/automation/readiness" },
};

const questions: { label: string; question: string; accent: Accent }[] = [
  { label: "Investors", question: "Is this safe to show investors or first customers?", accent: "red" },
  { label: "Scale",     question: "Is this safe to open up to more users and more data?", accent: "blue" },
  { label: "Direction", question: "Should we harden what we have, or rebuild it?", accent: "orange" },
  { label: "Vendors",   question: "Is this vendor-built product ready to accept?", accent: "gray" },
];

const areas = [
  { Icon: ScanSearch,     title: "Feature Honesty",   body: "Does it do what it claims? Silent no-ops, stubbed features, invented APIs.", passive: "Response bodies vs. claimed effect; dead endpoints.", manual: "End-to-end exploratory testing of every claimed flow." },
  { Icon: ShieldAlert,    title: "Input Safety",      body: "Injection, cross-site scripting, unsafe uploads, prompt injection into AI features.", passive: "Headers, CSP, cookie flags, upload content-types.", manual: "Payload probing of forms, uploads and AI prompts." },
  { Icon: Gauge,          title: "Resource Control",  body: "Rate limits, cost guards, concurrency. No surprise overnight AI bills.", passive: "Rate-limit headers, retry behaviour, cache signals.", manual: "Burst and concurrency testing against real limits." },
  { Icon: UserLock,       title: "Authorization",     body: "Can one customer see another's data? Bypassed logins, exposed admin routes.", passive: "Exposed routes, auth redirects, token placement.", manual: "Cross-tenant and privilege-escalation testing." },
  { Icon: DatabaseBackup, title: "Data Guarantees",   body: "Missing transactions, schema drift, backups nobody has restored.", passive: "Error shapes that hint at data-layer gaps.", manual: "Transaction, migration and restore review." },
  { Icon: TriangleAlert,  title: "Failure Behaviour", body: "What leaks when it breaks: stack traces, personal data, secrets in browser code.", passive: "Stack traces, server banners, secrets in client JS.", manual: "Forced-error testing across the running product." },
];

const steps = [
  { title: "History & Intent",       body: "What the product was meant to do." },
  { title: "Static Assessment",      body: "Code, config and dependencies — read, not run." },
  { title: "Behaviour Testing",      body: "Hands-on exploratory testing, end to end." },
  { title: "Operational Assessment", body: "Production, not just the demo link." },
  { title: "Cross-cutting",          body: "What legal and due diligence will ask." },
];

const deliverables = [
  { Icon: ClipboardCheck, title: "A clear verdict",                 body: "Safe for demo, beta, general availability, or rebuild." },
  { Icon: Grid3x3,        title: "Coverage heatmap",                body: "Risk across the six areas, ready for your board pack." },
  { Icon: ListOrdered,    title: "Prioritised remediation backlog", body: "Every finding with steps to reproduce, in fix order." },
  { Icon: MessagesSquare, title: "Readout session",                 body: "Walkthrough with your team, plus follow-up Q&A." },
];

const tiers = [
  { name: "Lightweight", time: "About a week",    fit: "MVPs before demo day, internal tools, one high-risk area." },
  { name: "Medium",      time: "About 2 weeks",   fit: "B2B SaaS, wider rollouts, vendor deliverables." },
  { name: "Complex",     time: "About 3–4 weeks", fit: "AI in the loop, multi-tenant platforms, compliance scope." },
];

const notes = [
  { Icon: Users, title: "Independent by design",  body: "The team that assesses your product never fixes it. Remediation, if you want it, is a separate engagement, so the verdict stays honest." },
  { Icon: Scale, title: "Plain about compliance", body: "We show where you're aligned with, or have gaps against, DPDP and GDPR. We're not an accredited auditor and issue no certificates." },
];

const sectionPad = { padding: "clamp(48px, 8vw, 80px) clamp(16px, 6vw, 80px)" };
const whiteCard = { background: "#ffffff", border: "1px solid var(--hairline)", borderRadius: 24, padding: 28 };

export default function AutomationReadinessPage() {
  return (
    <main className="flex flex-col gap-2">
      <Navbar />

      <AutomationHero
        tone="orange"
        eyebrow="Vibe-coded readiness"
        title={<>An independent verdict on software built with AI.</>}
        body="Cursor, Lovable, Bolt, Claude Code and Replit let small teams ship in weeks. AI-generated code looks finished while hiding gaps — we find them before your customers do."
        image={{ src: "/illustrations/testpert-hero.avif", width: 1518, height: 1425, alt: "Asura in a headset inspecting a product blueprint" }}
      />

      {/* THE QUESTION */}
      <section style={sectionPad}>
        <SectionIntro eyebrow="The question you need answered" title={<>One straight answer, not a <span className="whitespace-nowrap">40-page</span> report.</>} />
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" style={{ listStyle: "none" }}>
          {questions.map((q) => (
            <li key={q.label} style={{ background: ACCENTS[q.accent].tint, borderRadius: 24, padding: 28 }}>
              <Eyebrow variant="badge" color="#1E1E1E" style={{ marginBottom: 16 }}>{q.label}</Eyebrow>
              <Heading level="step" as="h3" style={{ fontSize: TYPE.card, lineHeight: 1.25 }}>{q.question}</Heading>
            </li>
          ))}
        </ul>
      </section>

      {/* SIX AREAS */}
      <section className="rounded-[32px]" style={{ ...sectionPad, backgroundColor: "#29A5FF" }}>
        <SectionIntro
          align="split"
          eyebrow="Where AI-built software fails"
          eyebrowColor="#ffffff"
          color="#ffffff"
          title={<>Six areas — a passive signal pass, then a hands-on check.</>}
          body="A non-intrusive signal pass runs first; then our testers do the deep, exploratory work against the running product."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {areas.map(({ Icon, title, body, passive, manual }) => (
            <article key={title} className="flex flex-col" style={{ background: "#FFF6E2", borderRadius: 24, padding: 28 }}>
              <IconBox Icon={Icon} accent="blue" />
              <Heading level="step" as="h3" style={{ fontSize: TYPE.card, margin: "18px 0 10px" }}>{title}</Heading>
              <BodyText style={{ fontSize: "15px", lineHeight: 1.65, marginBottom: 20, flex: 1 }}>{body}</BodyText>
              <dl className="flex flex-col gap-3" style={{ borderTop: "1px solid var(--hairline)", paddingTop: 16 }}>
                {[["Passive", passive], ["Manual", manual]].map(([term, text]) => (
                  <div key={term}>
                    <dt style={{ fontFamily: "'Clash Grotesk', sans-serif", fontWeight: 600, fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>{term}</dt>
                    <dd style={{ fontSize: 14, lineHeight: 1.55, color: "rgba(30,30,30,0.8)" }}>{text}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>

      {/* HOW WE WORK */}
      <section style={sectionPad}>
        <SectionIntro eyebrow="How we work" title={<>From intent to a verdict you can act on.</>} />
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4" style={{ listStyle: "none" }}>
          {steps.map((step, i) => (
            <li key={step.title} style={whiteCard}>
              <p style={{ fontFamily: "'Clash Grotesk', sans-serif", fontWeight: 600, fontSize: 24, lineHeight: 1, color: "#E52727", marginBottom: 20 }}>
                {String(i + 1).padStart(2, "0")}
              </p>
              <Heading level="step" as="h3" style={{ fontSize: TYPE.cardSmall, lineHeight: 1.2, marginBottom: 10 }}>{step.title}</Heading>
              <BodyText style={{ fontSize: "15px", lineHeight: 1.65 }}>{step.body}</BodyText>
            </li>
          ))}
        </ol>
      </section>

      {/* WHAT YOU RECEIVE */}
      <section className="rounded-[32px]" style={{ ...sectionPad, backgroundColor: "#FFA840" }}>
        <SectionIntro eyebrow="What you receive" eyebrowColor="#1E1E1E" title={<>Four deliverables. Then it&apos;s yours to act on.</>} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {deliverables.map(({ Icon, title, body }) => (
            <article key={title} style={{ background: "#FFF6E2", borderRadius: 24, padding: 28 }}>
              <IconBox Icon={Icon} accent="orange" />
              <Heading level="step" as="h3" style={{ fontSize: TYPE.cardSmall, lineHeight: 1.2, margin: "18px 0 10px" }}>{title}</Heading>
              <BodyText style={{ fontSize: "15px", lineHeight: 1.65 }}>{body}</BodyText>
            </article>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
          {tiers.map((tier) => (
            <article key={tier.name} style={{ background: "#1E1E1E", borderRadius: 24, padding: 28 }}>
              <Eyebrow variant="badge" color="#FFA840" style={{ marginBottom: 14 }}>{tier.name}</Eyebrow>
              <Heading level="step" as="h3" color="#ffffff" style={{ fontSize: TYPE.card, marginBottom: 10 }}>{tier.time}</Heading>
              <BodyText color="#ffffff" style={{ fontSize: "15px", lineHeight: 1.65 }}>{tier.fit}</BodyText>
            </article>
          ))}
        </div>
        <BodyText className="text-center mx-auto" style={{ fontSize: "14px", lineHeight: 1.65, maxWidth: 620, marginTop: 24 }}>
          Your tier is set by size, complexity and the access you can give us, and agreed in writing after a short discovery call.
        </BodyText>
      </section>

      {/* ASSESSMENT FORM */}
      <section id="assessment" style={sectionPad}>
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-10 lg:gap-16 items-start">
          <div>
            <SectionIntro
              align="left"
              eyebrow="Start your assessment"
              title={<>Give us the URL. Get a passive read now.</>}
              body="We run a passive, read-only check on submit — no attacks, no intrusive requests. Credentials are never typed into this page; the deep hands-on assessment follows once scope is agreed."
            />
            <div className="flex flex-col gap-3">
              {notes.map(({ Icon, title, body }) => (
                <article key={title} style={whiteCard}>
                  <IconBox Icon={Icon} />
                  <Heading level="step" as="h3" style={{ fontSize: TYPE.cardSmall, lineHeight: 1.2, margin: "16px 0 8px" }}>{title}</Heading>
                  <BodyText style={{ fontSize: "15px", lineHeight: 1.65 }}>{body}</BodyText>
                </article>
              ))}
            </div>
          </div>
          <ReadinessForm />
        </div>
      </section>

      <Footer highlightCompliance cta={{
        heading: <>Know before you</>,
        subheading: <>bet your brand on it.</>,
        body: "An independent verdict on AI-built software — before you show investors, open the gates, or accept a vendor build.",
        primaryLabel: "Get started",
        primaryHref: AUTOMATION_APP,
        secondaryLabel: "Tour the product",
        secondaryHref: "/automation#features",
        secondarySameTab: true,
      }} />
    </main>
  );
}
