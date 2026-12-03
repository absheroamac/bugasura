import { ArrowRight, Building2, Check, Clapperboard, Gamepad2, GraduationCap, Landmark, Plane, RadioTower, ShieldCheck, ShoppingCart, Stethoscope, Truck, Wallet } from "lucide-react";
import { Heading, BodyText } from "@/components/ui";
import IconBox, { ACCENTS, type Accent } from "@/components/sections/automation/IconBox";
import { TYPE } from "@/components/sections/automation/type";

const journeys: { Icon: typeof Landmark; accent: Accent; title: string; steps: string[]; body: string }[] = [
  { Icon: Stethoscope,  accent: "red",    title: "Healthcare",          steps: ["Book appointment", "Consult", "Lab report"], body: "Privacy-conscious automation for the flows patients and clinicians live in." },
  { Icon: Landmark,     accent: "blue",   title: "Banking & BFSI",      steps: ["Login + OTP", "KYC", "Transfer"],            body: "Net-banking, onboarding and money movement — web, mobile and API in one suite." },
  { Icon: ShieldCheck,  accent: "orange", title: "Insurance",           steps: ["Quote", "Policy issue", "Claim"],            body: "The full policy lifecycle, from calculator to settled claim." },
  { Icon: ShoppingCart, accent: "gray",   title: "E-commerce & Retail", steps: ["Search", "Cart", "Checkout"],                body: "Price, promo and inventory assertions on the journey that pays the bills." },
];

const domains = [
  { Icon: Wallet,        title: "Fintech & Payments",   flows: ["UPI & wallets", "Reconciliation via API"] },
  { Icon: Clapperboard,  title: "OTT & Media",          flows: ["Playback on real TVs", "Paywall flows"] },
  { Icon: Plane,         title: "Travel & Hospitality", flows: ["Fare search", "PNR & refunds"] },
  { Icon: GraduationCap, title: "EdTech",               flows: ["Enrolment", "Quizzes & progress"] },
  { Icon: Truck,         title: "Logistics",            flows: ["Order → delivery", "Driver apps"] },
  { Icon: RadioTower,    title: "Telecom",              flows: ["Recharge & billing", "Self-care apps"] },
  { Icon: Gamepad2,      title: "Gaming",               flows: ["Store & wallet", "Sign-in flows"] },
  { Icon: Building2,     title: "SaaS & Enterprise",    flows: ["Roles & permissions", "Multi-tenant onboarding"] },
];

const chip = {
  fontFamily: "'Clash Grotesk', sans-serif",
  fontWeight: 600,
  fontSize: 13,
  lineHeight: 1.2,
  borderRadius: 999,
  padding: "7px 14px",
  background: "#FFF6E2",
};

/** Four lead industries with their journey, then eight more domains. */
export default function IndustryJourneys({ titleAs = "h3" }: { titleAs?: "h2" | "h3" }) {
  return (
    <>
      {/* Lead industries with their journey */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {journeys.map(({ Icon, accent, title, steps, body }) => (
          <article key={title} style={{ background: ACCENTS[accent].tint, borderRadius: 24, padding: "clamp(24px, 3vw, 36px)" }}>
            <div className="flex items-center gap-4 mb-6">
              <IconBox Icon={Icon} accent={accent} />
              <Heading level="step" as={titleAs} style={{ fontSize: TYPE.cardLarge }}>{title}</Heading>
            </div>
            <ol aria-label={`${title} journey`} className="flex flex-wrap items-center gap-2 mb-5" style={{ listStyle: "none" }}>
              {steps.map((step) => (
                <li key={step} className="flex items-center gap-2">
                  <span style={chip}>{step}</span>
                  <ArrowRight size={14} aria-hidden />
                </li>
              ))}
              <li className="flex items-center">
                <span className="flex items-center gap-1.5" style={{ ...chip, background: "#1E1E1E", color: "#ffffff" }}>
                  <Check size={13} strokeWidth={3} aria-hidden /> pass
                </span>
              </li>
            </ol>
            <BodyText style={{ fontSize: "15px", lineHeight: 1.65 }}>{body}</BodyText>
          </article>
        ))}
      </div>

      {/* Other domains */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
        {domains.map(({ Icon, title, flows }) => (
          <article key={title} className="flex flex-col" style={{ background: "#ffffff", border: "1px solid var(--hairline)", borderRadius: 24, padding: 24 }}>
            <IconBox Icon={Icon} accent="orange" />
            <Heading level="step" as={titleAs} style={{ fontSize: TYPE.cardSmall, lineHeight: 1.2, margin: "18px 0 14px" }}>{title}</Heading>
            <ul className="flex flex-wrap gap-2" style={{ listStyle: "none" }}>
              {flows.map((flow) => (
                <li key={flow} style={chip}>{flow}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}
