import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Heading, BodyText } from "@/components/ui";
import AutomationHero from "@/components/sections/automation/AutomationHero";
import CodeBlock from "@/components/sections/automation/CodeBlock";
import { AUTOMATION_APP } from "@/lib/automation";
import { HUB_URL, capabilities, examples, parallelExample, stacks } from "@/lib/automationDocs";

export const metadata: Metadata = {
  title: "Docs: run your tests on our devices — Bugasura Automation",
  description: "Point your existing Appium or Selenium suite at our hub with an access key, pick a device, and run on real phones, tablets, browsers and TVs from your own CI.",
  alternates: { canonical: "/automation/docs" },
};

const toc = [
  { id: "how-it-works", label: "How it works" },
  { id: "access-key",   label: "Get your access key" },
  { id: "device-id",    label: "Find your device id" },
  { id: "connection",   label: "The connection string" },
  { id: "capabilities", label: "Capabilities" },
  { id: "examples",     label: "Example scripts" },
  { id: "parallel",     label: "Run on all devices in parallel" },
  { id: "frameworks",   label: "Languages & frameworks" },
];

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", fontSize: "0.9em", background: "rgba(30,30,30,0.08)", borderRadius: 6, padding: "1px 6px", overflowWrap: "anywhere" }}>
      {children}
    </code>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <BodyText style={{ fontSize: "16px", lineHeight: 1.75 }}>{children}</BodyText>;
}

// "How it works" is unnumbered; the numbered steps follow it.
function DocSection({ index, children }: { index: number; children: React.ReactNode }) {
  const { id, label } = toc[index];
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex flex-col gap-4" style={{ scrollMarginTop: 104 }}>
      <Heading level="step" as="h2" style={{ fontSize: "clamp(26px, 2.6vw, 32px)" }}>
        <span id={`${id}-title`}>
          {index > 0 && <span style={{ color: "#E52727", marginRight: 12 }}>{String(index).padStart(2, "0")}</span>}
          {label}
        </span>
      </Heading>
      {children}
    </section>
  );
}

function SubTitle({ children }: { children: React.ReactNode }) {
  return <Heading level="step" as="h3" style={{ fontSize: "20px", marginTop: 8 }}>{children}</Heading>;
}

const tableCard = { background: "#ffffff", border: "1px solid var(--hairline)", borderRadius: 20 };
const cell: React.CSSProperties = { padding: "12px 10px", fontSize: 14, lineHeight: 1.5, textAlign: "left", verticalAlign: "top", overflowWrap: "break-word", borderTop: "1px solid var(--hairline)" };
const mono = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

export default function AutomationDocsPage() {
  return (
    <main className="flex flex-col gap-2">
      <Navbar />

      <AutomationHero
        tone="orange"
        eyebrow="Docs"
        title={<>Run your tests on our devices.</>}
        body="Keep your existing Appium or Selenium suite. Point it at our hub with your access key, pick a device, and it runs on our real phones, tablets and browsers — from your own CI, anywhere. No BrowserStack, no local device setup."
        image={{ src: "/illustrations/integrations.avif", width: 1518, height: 1425, alt: "Asura leaping out of a laptop surrounded by integration icons" }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-10 lg:gap-16" style={{ padding: "clamp(40px, 6vw, 80px) clamp(16px, 5vw, 64px)" }}>
        {/* Contents */}
        <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
          <p style={{ fontFamily: "'Clash Grotesk', sans-serif", fontWeight: 600, fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "#E52727", marginBottom: 12 }}>On this page</p>
          <ul className="flex flex-col" style={{ listStyle: "none" }}>
            {toc.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="flex gap-3 py-2 transition-opacity hover:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E52727]"
                  style={{ fontFamily: "'Clash Grotesk', sans-serif", fontWeight: 600, fontSize: 14, lineHeight: 1.35, color: "#1E1E1E" }}
                >
                  <span aria-hidden style={{ width: 18, flexShrink: 0, color: "#E52727" }}>{i > 0 ? String(i).padStart(2, "0") : ""}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-14 min-w-0" style={{ maxWidth: 860 }}>
          <DocSection index={0}>
            <P>
              You don&apos;t upload or rewrite your code. You change one thing — the WebDriver/Appium <em>remote URL</em> — to our hub, and add a capability naming the device. Your test connects to our hub, we route the session to that real device, and stream the results back. It&apos;s the same model as a device cloud, hosted by us.
            </P>
          </DocSection>

          <DocSection index={1}>
            <P>
              In your dashboard go to <strong>Organization → Access keys → Create key</strong>. The key (<Code>ak_…</Code>) is shown once — copy it and store it as a CI secret. It&apos;s the credential in your connection string; you can revoke or rotate it any time.
            </P>
          </DocSection>

          <DocSection index={2}>
            <P>
              In <strong>Organization → Connect your tests</strong> you&apos;ll see the available devices grid. Each device has a stable <strong>device id</strong> (e.g. an Android serial like <Code>R58N…</Code>, or <Code>ios:&lt;udid&gt;</Code> for iPhones). Copy the id of the device you want and put it in the <Code>bugasura:device</Code> capability.
            </P>
          </DocSection>

          <DocSection index={3}>
            <P>Point your Appium/WebDriver client here (the access key is the basic-auth user):</P>
            <CodeBlock title="Hub URL" code={HUB_URL} />
          </DocSection>

          <DocSection index={4}>
            <P>Standard Appium capabilities, plus <Code>bugasura:device</Code> to pick the device.</P>
            <BodyText style={{ fontSize: 15, lineHeight: 1.7, background: "#FFDAA8", borderRadius: 16, padding: 20 }}>
              Scripts written against <Code>moolya:device</Code> keep working — it is a permanent alias, so there is nothing to change in a suite you already have running.
            </BodyText>
            {capabilities.map(({ platform, rows }) => (
              <div key={platform} className="flex flex-col gap-3">
                <SubTitle>{platform}</SubTitle>
                <div className="overflow-hidden" style={tableCard}>
                  <dl>
                    {rows.map(([key, value], i) => (
                      <div key={key} className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-4 px-4 py-3" style={{ borderTop: i ? "1px solid var(--hairline)" : undefined }}>
                        <dt style={{ fontFamily: mono, fontSize: 13, fontWeight: 600, overflowWrap: "anywhere" }}>{key}</dt>
                        <dd style={{ fontSize: 14, lineHeight: 1.5, color: "rgba(30,30,30,0.8)", overflowWrap: "anywhere" }}>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            ))}
            <P>
              <strong>TVs:</strong> platform, automation name, device routing, secure pairing and the vendor tooling are all resolved by the hub and the device host — you only pass the device id (plus your app id). The OS is detected from the id prefix (<Code>tizen:</Code> / <Code>webos:</Code> / <Code>ios:</Code>, Android otherwise), so the same script runs on every TV by changing one string.
            </P>
          </DocSection>

          <DocSection index={5}>
            {examples.map((example) => (
              <CodeBlock key={example.title} {...example} />
            ))}
            <P>
              That&apos;s it — the same script you run locally, with the remote URL pointed at us and a <Code>bugasura:device</Code> id. Run it from your laptop or CI; it executes on our device.
            </P>
          </DocSection>

          <DocSection index={6}>
            <P>
              Provide a list of device ids and run the same test across all of them at once — no code changes, just a data-driven config. Each entry gets its own hub session; the OS (Android / iOS / Tizen / webOS) is auto-detected from the id. Works with any parallel runner (TestNG <Code>parallel</Code>, pytest-xdist <Code>-n</Code>, or a CI matrix).
            </P>
            <CodeBlock title="DeviceMatrix (Java)" code={parallelExample} />
            <P>
              Set your runner&apos;s thread count to how many devices you want running simultaneously (e.g. TestNG <Code>{'<suite parallel="methods" thread-count="10">'}</Code>). Every session runs independently on its own real device, in parallel.
            </P>
          </DocSection>

          <DocSection index={7}>
            <P>Two ways in, and both are supported: bring a suite you already have, or author scenarios here and export them to the stack your team writes.</P>
            <SubTitle>Bring your own suite</SubTitle>
            <P>
              The hub speaks standard <strong>W3C WebDriver</strong>, so any Appium or Selenium client language works · Java, Python, JavaScript/TypeScript, C#, Ruby and PHP. Connect a repo instead and we detect and run it as-is: Maven / Gradle (Java, Kotlin), npm (Playwright, WebdriverIO, Cypress), pytest, <Code>dotnet test</Code>, <Code>gradlew connectedAndroidTest</Code> and <Code>xcodebuild test</Code>.
            </P>
            <SubTitle>Author here, export to your stack</SubTitle>
            <div className="overflow-x-auto" style={tableCard} tabIndex={0} role="region" aria-label="Export stacks">
              <table className="w-full" style={{ borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    {["Stack", "Language", "Where it runs"].map((h) => (
                      <th key={h} scope="col" style={{ ...cell, borderTop: 0, fontFamily: "'Clash Grotesk', sans-serif", fontSize: 12, letterSpacing: "0.04em", textTransform: "uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {stacks.map(([stack, language, where]) => (
                    <tr key={stack}>
                      <th scope="row" style={{ ...cell, fontFamily: "'Clash Grotesk', sans-serif" }}>{stack}</th>
                      <td style={cell}>{language}</td>
                      <td style={cell}>{where}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <P>
              Compose and XCUITest are <strong>native, in-process</strong> tests · they live inside your own app project (<Code>app/src/androidTest</Code> and a UI-test target), so we generate them straight into your connected repo and run them on our devices with <Code>gradlew connectedAndroidTest</Code> / <Code>xcodebuild test</Code>. Tag your composables with <Code>Modifier.testTag(…)</Code> and your SwiftUI views with <Code>.accessibilityIdentifier(…)</Code> for the most stable locators · untagged screens still automate by visible text.
            </P>
            <P>
              Your app itself can be built with anything · Compose, XML views, SwiftUI, UIKit, React Native or Flutter. Automation drives the accessibility tree, so the app&apos;s own language never limits what we can test.
            </P>
          </DocSection>
        </div>
      </div>

      <Footer highlightCompliance cta={{
        heading: <>Point your suite</>,
        subheading: <>at our devices.</>,
        body: "Grab an access key, pick a device, change one URL — your tests run on our real phones and browsers.",
        primaryLabel: "Get started",
        primaryHref: AUTOMATION_APP,
        secondaryLabel: "Tour the product",
        secondaryHref: "/automation#features",
        secondarySameTab: true,
      }} />
    </main>
  );
}
