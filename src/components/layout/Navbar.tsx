"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollRef } from "@/components/layout/ScrollProvider";
import Button from "@/components/ui/Button";

/* ─── Dropdown content ─────────────────────────────────────── */

type DropdownKey = "Platform" | "Solutions" | "Automation" | "Asuras" | "Resources";

const dropdownData: Record<DropdownKey, {
  heading: string;
  headingDesc?: string;
  headingHref: string;
  arrow: boolean;
  cols: 2 | 3;
  links: { label: string; desc: string; href: string; external?: boolean; disabled?: boolean }[];
  illustration: string;
  illustrationAspect: number; // width/height ratio for sizing
}> = {
  Platform: {
    heading: "Platform Overview",
    headingDesc: "Explore the full platform, end to end",
    headingHref: "/platform",
    arrow: true,
    cols: 3,
    links: [
      { label: "Test Management",  desc: "Plan, run, and report test cycles",           href: "/platform/test-management" },
      { label: "Requirement Mgmt", desc: "Requirements traced to tests and defects",     href: "/platform/requirement-management" },
      { label: "Bug Tracker",      desc: "Capture, triage, and close issues",           href: "/platform/bug-tracker" },
      { label: "Knowledge Base",   desc: "Docs your whole QA process draws from",       href: "/platform/knowledge-base" },
      { label: "Integration & MCP",desc: "Jira, GitHub, Claude, and more",             href: "/platform/integrations" },
      { label: "Testpert",         desc: "AI testing with expert-in-the-loop judgment", href: "/testpert" },
    ],
    illustration: "/navbar/dropdown/itsfree.avif",
    illustrationAspect: 2.12,
  },
  Solutions: {
    heading: "Solutions",
    headingHref: "#",
    arrow: false,
    cols: 2,
    links: [
      { label: "Engineering Teams",    desc: "Fewer bugs reaching production",                href: "/solutions/engineering-teams" },
      { label: "QA Teams",             desc: "Your entire testing workflow, one place",       href: "/solutions/qa-teams" },
      { label: "Enterprise",           desc: "On-prem, SOC 2, SSO, private AI",              href: "/enterprise" },
      { label: "Engineering Leaders",  desc: "Coverage, risk, and quality at a glance",      href: "/solutions/engineering-leaders" },
    ],
    illustration: "/navbar/dropdown/solutions.png",
    illustrationAspect: 2.12,
  },
  Automation: {
    heading: "Automation Overview",
    headingDesc: "Self-healing tests on every screen",
    headingHref: "/automation",
    arrow: true,
    cols: 2,
    links: [
      { label: "Features",  desc: "Self-healing runs, live devices, CI",   href: "/automation#features" },
      { label: "Solutions", desc: "The journeys your industry lives by",   href: "/automation/solutions" },
      { label: "Readiness", desc: "A verdict on AI-built software",        href: "/automation/readiness" },
      { label: "Docs",      desc: "Run your tests on our devices",         href: "/automation/docs" },
    ],
    illustration: "/asuras/hero-illustration.avif",
    illustrationAspect: 2.03,
  },
  Asuras: {
    heading: "Asuras",
    headingHref: "#",
    arrow: false,
    cols: 3,
    links: [
      { label: "World of Asuras",    desc: "All AI testing agents, one place",     href: "/asuras" },
      { label: "Browser Asura",      desc: "Autonomous web testing agent",         href: "https://bugasura.io/bug-reporters",    external: true },
      { label: "API Asura",          desc: "Contract and regression testing",      href: "#", disabled: true },
      { label: "Duplicate Bug Asura",desc: "Keeps your backlog clean",             href: "#", disabled: true },
      { label: "Mobile Asura",       desc: "iOS and Android testing agent",        href: "#", disabled: true },
      { label: "Build an Asura",     desc: "Create your own agent",               href: "#", disabled: true },
    ],
    illustration: "/navbar/dropdown/asuras.avif",
    illustrationAspect: 2.36,
  },
  Resources: {
    heading: "Resources",
    headingHref: "#",
    arrow: false,
    cols: 3,
    links: [
      { label: "Docs & API",  desc: "Integration guides and API reference",     href: "https://bugasura.io/api/#overview",                                                                                              external: true },
      { label: "Blog",        desc: "Testing strategy and product updates",      href: "https://bugasura.io/blog/",                                                                                                                     external: true },
      { label: "Changelog",   desc: "What shipped in every release",            href: "https://bugasura.io/release-notes/",                                                                                                            external: true },
      { label: "Community",   desc: "50,000+ Bugasura users",                   href: "https://join.slack.com/t/bugasuraspaces/shared_invite/zt-1zgsj1cxt-zjGy08DwWP2KhnvIJqdq_Q", external: true },
      { label: "Security",    desc: "Compliance, data residency, trust",        href: "/security" },
    ],
    illustration: "/navbar/dropdown/illustration.avif",
    illustrationAspect: 2.12,
  },
};

const navLinks: { label: string; href: string; dropdown: boolean; badge: string | null }[] = [
  { label: "Platform",  href: "#", dropdown: true,  badge: null },
  { label: "Solutions", href: "#", dropdown: true,  badge: null },
  { label: "Automation", href: "#", dropdown: true, badge: null },
  { label: "Asuras",   href: "/asuras", dropdown: false, badge: "Agents" },
  { label: "Pricing",  href: "/pricing", dropdown: false, badge: null },
  { label: "Resources",href: "#", dropdown: true,  badge: null },
];

/* ─── Component ─────────────────────────────────────────────── */

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey | null>(null);
  const [hidden, setHidden] = useState(false);
  const scrollRef = useScrollRef();
  const lastY = useRef(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>();

  /* hide-on-scroll */
  useEffect(() => {
    const container = scrollRef?.current;
    if (!container) return;
    const handleScroll = () => {
      const y = container.scrollTop;
      setHidden(y > lastY.current && y > 80);
      lastY.current = y;
    };
    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [scrollRef]);

  /* close dropdown when scrolled away */
  useEffect(() => {
    if (hidden) setActiveDropdown(null);
  }, [hidden]);

  const openDropdown = (key: DropdownKey) => {
    clearTimeout(closeTimer.current);
    setActiveDropdown(key);
  };

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 120);
  };

  const cancelClose = () => clearTimeout(closeTimer.current);

  const data = activeDropdown ? dropdownData[activeDropdown] : null;

  return (
    <motion.header
      className="fixed top-2 left-2 right-2 lg:top-6 lg:left-6 lg:right-6 z-50 flex justify-center pointer-events-none"
      animate={{ y: hidden ? -160 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative w-full max-w-[1400px] pointer-events-auto">

        {/* ── Navbar bar ── */}
        <div className="relative" style={{ height: "67px" }}>
          {/* 3-piece shape background */}
          <div className="absolute inset-0 flex items-stretch">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero/navbar/Left.svg"  alt="" aria-hidden width={56} height={67} style={{ display: "block", flexShrink: 0, marginRight: "-1px" }} />
            <div className="flex-1" style={{ backgroundColor: "var(--cream)" }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero/navbar/right.svg" alt="" aria-hidden width={56} height={67} style={{ display: "block", flexShrink: 0, marginLeft: "-1px" }} />
          </div>

          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-between px-12">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0" onClick={() => setActiveDropdown(null)}>
              <Image src="/bugasura-logo.png" alt="Bugasura" width={145} height={34} className="h-[30px] w-auto" priority />
            </Link>

            {/* Centre nav */}
            <nav className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-0.5 max-[1399px]:gap-0 px-2 max-[1399px]:px-0 py-1.5 rounded-xl">
              {navLinks.map((link) => {
                const isActive = activeDropdown === link.label;
                return (
                  <div
                    key={link.label}
                    onMouseEnter={() => link.dropdown ? openDropdown(link.label as DropdownKey) : scheduleClose()}
                    onMouseLeave={scheduleClose}
                    className="relative"
                  >
                    <Link
                      href={link.href}
                      className="flex items-center gap-1 px-3 max-[1399px]:px-2 py-1.5 rounded-lg font-semibold transition-colors hover:bg-black/5 whitespace-nowrap"
                      style={{ fontSize: "14px", color: "var(--dark)", letterSpacing: "-0.01em" }}
                    >
                      {link.label}
                      {link.badge && (
                        <span
                          className="px-1.5 py-0.5 rounded-full font-semibold leading-none"
                          style={{ fontSize: "10px", background: "linear-gradient(90deg, var(--red), var(--orange))", color: "#fff", letterSpacing: "0.02em" }}
                        >
                          {link.badge}
                        </span>
                      )}
                      {link.dropdown && (
                        <motion.span
                          animate={{ rotate: isActive ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="inline-flex"
                        >
                          <ChevronDown size={13} strokeWidth={2.5} className="opacity-50" />
                        </motion.span>
                      )}
                    </Link>
                  </div>
                );
              })}
            </nav>

            {/* Right actions */}
            <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
              <Button href="https://my.bugasura.io?go=log_in" target="_blank" rel="noopener noreferrer" variant="outline" size="md">
                Log In
              </Button>
              <Button href="https://my.bugasura.io?go=sign_up" target="_blank" rel="noopener noreferrer" variant="primary" size="md">
                Start Free
              </Button>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2"
              onClick={() => { setMobileOpen(!mobileOpen); setMobileAccordion(null); }}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* ── Desktop dropdown panel ── */}
        <AnimatePresence>
          {activeDropdown && data && (
            <motion.div
              key={activeDropdown}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
              className="hidden lg:flex absolute gap-0 overflow-hidden"
              style={{
                top: "calc(67px + 8px)",
                left: "21px",
                right: "21px",
                backgroundColor: "var(--cream)",
                borderRadius: "20px",
                border: "1px solid rgba(0,0,0,0.08)",
                boxShadow: "0 12px 48px rgba(0,0,0,0.12)",
              }}
            >
              {/* Left — links */}
              <div className="flex-1 p-8">
                {/* Section heading */}
                {data.arrow ? (
                  <Link
                    href={data.headingHref}
                    className="block mb-6 group"
                  >
                    <span
                      className="inline-flex items-center gap-1.5 font-semibold transition-colors"
                      style={{ fontFamily: "'Clash Grotesk', sans-serif", fontSize: "15px", color: "var(--dark)" }}
                    >
                      <span className="transition-colors group-hover:text-[#E52727]">{data.heading}</span>
                      <ArrowUpRight size={15} strokeWidth={2.5} className="transition-colors group-hover:text-[#E52727]" />
                    </span>
                    {data.headingDesc && (
                      <span
                        className="block"
                        style={{ fontSize: "12.5px", lineHeight: 1.45, color: "rgba(30,30,30,0.8)", marginTop: "2px" }}
                      >
                        {data.headingDesc}
                      </span>
                    )}
                  </Link>
                ) : (
                  <span
                    className="inline-flex items-center gap-1.5 font-semibold mb-6"
                    style={{ fontFamily: "'Clash Grotesk', sans-serif", fontSize: "15px", color: "var(--dark)" }}
                  >
                    {data.heading}
                  </span>
                )}

                {/* Link grid */}
                <div
                  className="grid gap-x-8 gap-y-5"
                  style={{ gridTemplateColumns: `repeat(${data.cols}, 1fr)` }}
                >
                  {data.links.map((link) =>
                    link.disabled ? (
                      <div key={link.label} className="flex flex-col gap-0.5 cursor-default">
                        <span
                          className="font-semibold"
                          style={{ fontFamily: "'Clash Grotesk', sans-serif", fontSize: "14px", color: "rgba(30,30,30,0.3)" }}
                        >
                          {link.label}
                        </span>
                        <span style={{ fontSize: "12.5px", lineHeight: 1.45, color: "rgba(30,30,30,0.3)" }}>
                          {link.desc}
                        </span>
                      </div>
                    ) : (
                      <Link
                        key={link.label}
                        href={link.href}
                        className="flex flex-col gap-0.5"
                        {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        onMouseEnter={e => { (e.currentTarget.children[0] as HTMLElement).style.color = "#E52727"; }}
                        onMouseLeave={e => { (e.currentTarget.children[0] as HTMLElement).style.color = ""; }}
                      >
                        <span
                          className="font-semibold transition-colors"
                          style={{ fontFamily: "'Clash Grotesk', sans-serif", fontSize: "14px", color: "var(--dark)" }}
                        >
                          {link.label}
                        </span>
                        <span className="transition-colors" style={{ fontSize: "12.5px", lineHeight: 1.45, color: "rgba(30,30,30,0.8)" }}>
                          {link.desc}
                        </span>
                      </Link>
                    )
                  )}
                </div>
              </div>

              {/* Right — illustration */}
              <div
                className="flex flex-col justify-end p-6 flex-shrink-0"
                style={{ width: "420px", borderRadius: "0 20px 20px 0" }}
              >
                <Image
                  src={data.illustration}
                  alt={activeDropdown}
                  width={800}
                  height={380}
                  className="w-full h-auto object-contain"
                  priority
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Mobile nav ── */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="absolute lg:hidden shadow-lg overflow-hidden overflow-y-auto"
              style={{ top: "calc(67px + 8px)", left: "22px", right: "22px", maxHeight: "calc(100vh - 110px)", backgroundColor: "var(--cream)", borderRadius: "20px" }}
            >
              {navLinks.map((link) => {
                const isExpanded = mobileAccordion === link.label;
                const subLinks = link.dropdown ? dropdownData[link.label as DropdownKey]?.links : null;

                return (
                  <div key={link.label} style={{ borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
                    {/* Row header */}
                    {link.dropdown ? (
                      <button
                        className="w-full flex items-center justify-between px-6 py-4"
                        onClick={() => setMobileAccordion(isExpanded ? null : link.label)}
                      >
                        <span className="flex items-center gap-2 font-semibold" style={{ fontSize: "16px", color: "var(--dark)", fontFamily: "'Clash Grotesk', sans-serif" }}>
                          {link.label}
                          {link.badge && (
                            <span
                              className="px-1.5 py-0.5 rounded-full font-semibold leading-none"
                              style={{ fontSize: "10px", background: "linear-gradient(90deg, var(--red), var(--orange))", color: "#fff" }}
                            >
                              {link.badge}
                            </span>
                          )}
                        </span>
                        <motion.span
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="inline-flex"
                        >
                          <ChevronDown size={16} strokeWidth={2.5} style={{ color: "rgba(30,30,30,0.4)" }} />
                        </motion.span>
                      </button>
                    ) : (
                      <Link
                        href={link.href}
                        className="flex items-center px-6 py-4 font-semibold"
                        style={{ fontSize: "16px", color: "var(--dark)", fontFamily: "'Clash Grotesk', sans-serif" }}
                        onClick={() => setMobileOpen(false)}
                      >
                        {link.label}
                      </Link>
                    )}

                    {/* Accordion content */}
                    <AnimatePresence initial={false}>
                      {isExpanded && subLinks && (
                        <motion.div
                          key="sub"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          style={{ overflow: "hidden", backgroundColor: "rgba(0,0,0,0.03)" }}
                        >
                          <div className="flex flex-col px-6 py-3 gap-0">
                            {/* Heading link at top if it's a navigable page */}
                            {dropdownData[link.label as DropdownKey]?.arrow && (
                              <Link
                                href={dropdownData[link.label as DropdownKey].headingHref}
                                className="py-3 font-semibold"
                                style={{ fontSize: "14px", color: "var(--dark)", fontFamily: "'Clash Grotesk', sans-serif", borderBottom: "1px solid rgba(0,0,0,0.05)" }}
                                onClick={() => { setMobileOpen(false); setMobileAccordion(null); }}
                              >
                                {dropdownData[link.label as DropdownKey].heading}
                              </Link>
                            )}
                            {subLinks.map((sub) =>
                              sub.disabled ? (
                                <span
                                  key={sub.label}
                                  className="py-3 font-semibold block"
                                  style={{ fontSize: "14px", color: "rgba(30,30,30,0.3)", fontFamily: "'Clash Grotesk', sans-serif", borderBottom: "1px solid rgba(0,0,0,0.05)", paddingLeft: dropdownData[link.label as DropdownKey]?.arrow ? "12px" : undefined }}
                                >
                                  {sub.label}
                                </span>
                              ) : (
                                <Link
                                  key={sub.label}
                                  href={sub.href}
                                  className="py-3 font-semibold"
                                  {...(sub.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                  style={{ fontSize: "14px", color: "var(--dark)", fontFamily: "'Clash Grotesk', sans-serif", borderBottom: "1px solid rgba(0,0,0,0.05)", paddingLeft: dropdownData[link.label as DropdownKey]?.arrow ? "12px" : undefined }}
                                  onClick={() => { setMobileOpen(false); setMobileAccordion(null); }}
                                >
                                  {sub.label}
                                </Link>
                              )
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {/* CTAs */}
              <div className="flex flex-col gap-2 p-4">
                <Button href="https://my.bugasura.io?go=log_in" target="_blank" rel="noopener noreferrer" variant="outline" size="md" className="w-full justify-center">
                  Log In
                </Button>
                <Button href="https://my.bugasura.io?go=sign_up" target="_blank" rel="noopener noreferrer" variant="primary" size="md" className="w-full justify-center">
                  Start Free
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.header>
  );
}
