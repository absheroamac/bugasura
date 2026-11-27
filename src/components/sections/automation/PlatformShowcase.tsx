import Image from "next/image";
import { Check } from "lucide-react";
import { Heading, BodyText, Eyebrow } from "@/components/ui";
import SectionIntro from "./SectionIntro";
import { ACCENTS, type Accent } from "./IconBox";
import { ApiMock, BrowserMock, MobileWebMock, NativeAppMock, TvMock } from "./DeviceMocks";

const platforms: {
  label: string;
  title: string;
  body: string;
  points: string[];
  accent: Accent;
  Mock: () => React.ReactElement;
  asura: { src: string; width: number; height: number; className: string };
}[] = [
  {
    label: "Real browsers",
    title: "Web automation",
    body: "Real Chrome, driven step-by-step. Locators are found by intent — role, text, label — so a UI change heals instead of failing.",
    points: ["Grounded generation from the live page", "Per-step screenshots & timing", "Self-healing locators"],
    accent: "blue",
    Mock: BrowserMock,
    asura: { src: "/asuras/char-browser.avif", width: 501, height: 542, className: "w-[96px] lg:w-[128px]" },
  },
  {
    label: "Responsive viewports",
    title: "Mobile-web automation",
    body: "The same scenario, run in real mobile-web viewports — touch gestures, responsive layouts and msite-only flows, without a separate suite.",
    points: ["One scenario across desktop & msite", "Touch gestures & viewport asserts", "Same per-step evidence"],
    accent: "orange",
    Mock: MobileWebMock,
    asura: { src: "/asuras/char-duplicate.avif", width: 501, height: 542, className: "w-[96px] lg:w-[128px]" },
  },
  {
    label: "Chained requests",
    title: "API automation",
    body: "Collections, environments, assertions and chaining. Import a Swagger spec and get one lifecycle-ordered scenario — ids and tokens flow forward automatically.",
    points: ["Swagger & Postman import", "Response values chained forward", "RestAssured code generation"],
    accent: "red",
    Mock: ApiMock,
    asura: { src: "/asuras/char-api.avif", width: 501, height: 542, className: "w-[96px] lg:w-[128px]" },
  },
  {
    label: "Real devices",
    title: "Mobile automation",
    body: "Native apps on real phones through the device bridge — tap, type, swipe and assert like a user, streamed live to your browser and auto-recorded as evidence.",
    points: ["Live screen streaming", "Semantic finding survives app updates", "Runs auto-recorded as evidence"],
    accent: "gray",
    Mock: NativeAppMock,
    asura: { src: "/asuras/char-mobile.avif", width: 501, height: 542, className: "w-[96px] lg:w-[128px]" },
  },
  {
    label: "Couch screen",
    title: "OTT & Smart-TV automation",
    body: "Real Samsung, LG and Android TV hardware — remote-key navigation, focus assertions and playback checks, with one scenario that adapts per TV OS.",
    points: ["Playback grading & zap-time benchmarks", "Focus-path asserts via remote keys", "Device logs & crash evidence attached"],
    accent: "blue",
    Mock: TvMock,
    asura: { src: "/asura-lying-on-ground.png", width: 933, height: 622, className: "w-[140px] lg:w-[190px]" },
  },
];

export default function PlatformShowcase() {
  return (
    <section id="showcase" className="rounded-[32px]" style={{ padding: "clamp(48px, 8vw, 80px) clamp(16px, 6vw, 80px)" }}>
      <SectionIntro
        eyebrow="Every platform"
        title="One Asura, five battlegrounds."
        body="Author once, run anywhere it matters — the same scenario drives every surface."
      />

      <div className="flex flex-col gap-16 lg:gap-24">
        {platforms.map(({ label, title, body, points, accent, Mock, asura }, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={title} className={`flex flex-col gap-8 lg:gap-16 lg:items-center ${flip ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
              {/* Visual */}
              <div data-mock aria-hidden className="relative lg:w-[55%] flex-shrink-0">
                <div
                  className="flex items-center justify-center rounded-[24px] px-3 pt-8 pb-16 lg:px-8 lg:pt-12 lg:pb-16"
                  style={{ background: ACCENTS[accent].tint }}
                >
                  <Mock />
                </div>
                <Image
                  src={asura.src}
                  alt=""
                  width={asura.width}
                  height={asura.height}
                  sizes="190px"
                  className={`absolute -bottom-4 h-auto pointer-events-none ${flip ? "left-0 lg:-left-4" : "right-0 lg:-right-4"} ${asura.className}`}
                  loading="lazy"
                />
              </div>

              {/* Copy */}
              <div className="flex-1 min-w-0">
                <Eyebrow variant="badge" style={{ fontSize: "14px", marginBottom: "14px" }}>{label}</Eyebrow>
                <Heading level="subsection" as="h3" style={{ fontSize: "clamp(28px, 3.2vw, 45px)", marginBottom: "16px" }}>
                  {title}
                </Heading>
                <BodyText style={{ fontSize: "16px", lineHeight: 1.7, marginBottom: "24px" }}>{body}</BodyText>
                <ul className="flex flex-col gap-3" style={{ listStyle: "none" }}>
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="flex items-center justify-center flex-shrink-0" style={{ width: 20, height: 20, borderRadius: "50%", background: "#E52727", marginTop: 1 }}>
                        <Check size={12} strokeWidth={3} color="#ffffff" aria-hidden />
                      </span>
                      <BodyText as="span" style={{ fontSize: "15px", lineHeight: 1.5 }}>{point}</BodyText>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
