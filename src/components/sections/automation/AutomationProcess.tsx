"use client";

import { Bug, ClipboardList, HeartPulse, PenLine, Play, Send } from "lucide-react";
import ProcessCarousel, { type StepData } from "@/components/sections/ProcessCarousel";

const red = { iconBg: "rgba(229,39,39,0.1)", iconColor: "#C22020" };
const orange = { iconBg: "rgba(255,168,64,0.18)", iconColor: "#CC7A00" };
const blue = { iconBg: "rgba(41,165,255,0.14)", iconColor: "#0077C2" };

const steps: StepData[] = [
  { num: "01", Icon: PenLine,       ...orange, title: "Author", desc: "Describe the flow in plain English." },
  { num: "02", Icon: HeartPulse,    ...red,    title: "Heal",   desc: "Locators re-match by intent when the UI shifts." },
  { num: "03", Icon: Play,          ...blue,   title: "Run",    desc: "Real browsers, devices and TVs — live." },
  { num: "04", Icon: ClipboardList, ...orange, title: "Report", desc: "Per-step evidence: screenshots, timing, logs." },
  { num: "05", Icon: Bug,           ...red,    title: "Bug",    desc: "Failures become tracker-ready bugs with proof." },
  { num: "06", Icon: Send,          ...blue,   title: "Ship",   desc: "Pushed to Jira, GitHub or Slack — loop closed." },
];

export default function AutomationProcess() {
  return (
    <ProcessCarousel
      id="how-it-works"
      plain
      eyebrow="How it works"
      title={<>From plain English to a filed bug&nbsp;— one loop.</>}
      subtitle="No stitching tools together: the whole cycle lives in one place."
      steps={steps}
    />
  );
}
