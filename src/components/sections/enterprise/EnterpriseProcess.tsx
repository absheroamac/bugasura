"use client";

import { Phone, FileText, ShieldCheck, Rocket } from "lucide-react";
import ProcessCarousel, { type StepData } from "@/components/sections/ProcessCarousel";

const steps: StepData[] = [
  {
    num: "01",
    Icon: Phone,
    iconBg: "rgba(255,168,64,0.18)",
    iconColor: "#CC7A00",
    label: "30 min",
    title: "Discovery call",
    desc: "We learn your team size, deployment needs, compliance requirements, and what you're trying to solve.",
    tags: ["30-min call", "Team size", "Requirements", "Compliance"],
  },
  {
    num: "02",
    Icon: FileText,
    iconBg: "rgba(229,39,39,0.1)",
    iconColor: "#C22020",
    label: "2–3 days",
    title: "Scoping & proposal",
    desc: "We come back with a deployment scope, a commercial proposal, and custom terms — not a standard package.",
    tags: ["Deployment scope", "Custom proposal", "Commercial terms"],
  },
  {
    num: "03",
    Icon: ShieldCheck,
    iconBg: "rgba(41,165,255,0.14)",
    iconColor: "#0077C2",
    label: "Parallel",
    title: "Security review",
    desc: "SOC 2 report, DPA, MSA, and infosec questionnaire support runs in parallel with commercial negotiation.",
    tags: ["SOC 2 report", "DPA & MSA", "Infosec review"],
  },
  {
    num: "04",
    Icon: Rocket,
    iconBg: "rgba(201,150,58,0.15)",
    iconColor: "#A87820",
    label: "2–4 weeks",
    title: "Deployment & onboarding",
    desc: "Your dedicated success manager handles deployment, team onboarding, and integration setup end to end.",
    tags: ["Team onboarding", "Integrations", "Success manager"],
  },
];

export default function EnterpriseProcess() {
  return (
    <ProcessCarousel
      title="What happens when you reach out."
      subtitle="No 6-month procurement cycles. No surprise commitments. We scope fast and get you running."
      steps={steps}
    />
  );
}
