import { Heading, BodyText, Eyebrow } from "@/components/ui";

interface SectionIntroProps {
  eyebrow?: string;
  eyebrowColor?: string;
  /** Title and description colour; white on blue sections. */
  color?: string;
  title: React.ReactNode;
  body?: string;
  /** "split" sets the title left and the description right on desktop. */
  align?: "center" | "split" | "left";
}

export default function SectionIntro({ eyebrow, eyebrowColor, color, title, body, align = "center" }: SectionIntroProps) {
  const center = align === "center";

  const head = (
    <div>
      {eyebrow && (
        <Eyebrow variant="badge" color={eyebrowColor} style={{ fontSize: "14px", marginBottom: "16px" }}>
          {eyebrow}
        </Eyebrow>
      )}
      <Heading
        level="section"
        as="h2"
        color={color}
        style={{
          fontSize: "clamp(32px, 4.4vw, 60px)",
          lineHeight: 1.05,
          letterSpacing: "-0.025em",
          maxWidth: center ? "860px" : "640px",
          margin: center ? "0 auto" : undefined,
        }}
      >
        {title}
      </Heading>
    </div>
  );

  const text = body && (
    <BodyText
      color={color}
      style={{
        fontSize: "16px",
        lineHeight: 1.7,
        maxWidth: center ? "560px" : "420px",
        margin: center ? "20px auto 0" : undefined,
        marginTop: align === "left" ? "20px" : undefined,
      }}
    >
      {body}
    </BodyText>
  );

  if (align === "split") {
    return (
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 lg:gap-16 mb-10 lg:mb-12">
        {head}
        {text}
      </div>
    );
  }

  return (
    <div className={`mb-10 lg:mb-14 ${center ? "text-center" : ""}`}>
      {head}
      {text}
    </div>
  );
}
