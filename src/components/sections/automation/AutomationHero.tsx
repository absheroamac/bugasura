import Image from "next/image";
import { Heading, BodyText, Button, Eyebrow } from "@/components/ui";
import { TYPE } from "./type";

type Tone = "blue" | "orange";

// Matches the heroes elsewhere on the site: white on blue, dark on orange.
const TONES = {
  blue: {
    bg: "linear-gradient(160deg, #0077C2 0%, #29A5FF 60%, #4DB8FF 100%)",
    text: "#ffffff",
    eyebrow: "#ffffff",
    primary: "white",
    secondary: "outline-light",
  },
  orange: {
    bg: "#FFA840",
    text: "#1E1E1E",
    eyebrow: "#1E1E1E",
    primary: "dark",
    secondary: "outline",
  },
} as const;

interface HeroAction {
  label: string;
  href: string;
}

interface AutomationHeroProps {
  tone: Tone;
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  primary?: HeroAction;
  secondary?: HeroAction;
  note?: string;
  image: { src: string; width: number; height: number; alt: string };
  /** Optional content along the bottom of the hero. */
  children?: React.ReactNode;
}

const external = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

export default function AutomationHero({
  tone,
  eyebrow,
  title,
  body,
  primary,
  secondary,
  note,
  image,
  children,
}: AutomationHeroProps) {
  const t = TONES[tone];

  const copy = (
    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
      <Eyebrow variant="badge" color={t.eyebrow} style={{ fontSize: "14px", marginBottom: "20px" }}>
        {eyebrow}
      </Eyebrow>
      <Heading
        level="hero"
        as="h1"
        color={t.text}
        style={{
          fontSize: TYPE.hero,
          lineHeight: 1.0,
          letterSpacing: "-0.025em",
          marginBottom: "24px",
        }}
      >
        {title}
      </Heading>
      <BodyText color={t.text} opacity={0.9} style={{ fontSize: "17px", lineHeight: 1.7, maxWidth: "500px" }}>
        {body}
      </BodyText>

      {(primary || secondary) && (
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mt-9">
          {primary && (
            <Button href={primary.href} {...external(primary.href)} variant={t.primary} className="justify-center">
              {primary.label}
            </Button>
          )}
          {secondary && (
            <Button href={secondary.href} {...external(secondary.href)} variant={t.secondary} className="justify-center">
              {secondary.label}
            </Button>
          )}
        </div>
      )}

      {note && (
        <BodyText color={t.text} opacity={0.9} size="sm" style={{ marginTop: "18px" }}>
          {note}
        </BodyText>
      )}
    </div>
  );

  return (
    <section className="rounded-[32px] overflow-hidden pt-20 lg:pt-28" style={{ background: t.bg }}>
      <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-10 px-6 lg:px-20 pt-8 lg:pt-0 pb-10 lg:pb-14">
        <div className="flex-1 min-w-0">{copy}</div>
        <div className="mx-auto w-full max-w-[420px] lg:max-w-none lg:w-[42%] flex-shrink-0">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(max-width: 1023px) 420px, 42vw"
            className="w-full h-auto block"
            priority
          />
        </div>
      </div>
      {children}
    </section>
  );
}
