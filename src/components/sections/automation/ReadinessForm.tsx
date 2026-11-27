"use client";

import { useState } from "react";
import { Button, Heading, BodyText } from "@/components/ui";
import { TALK_TO_US } from "@/lib/automation";
import { TYPE } from "./type";

// Front end only: nothing is sent or checked until a backend is connected.

const choiceGroups = [
  { name: "builtWith", legend: "What is this built with?", options: ["Cursor", "Lovable", "Bolt", "Claude Code", "Replit", "Other / unsure"] },
  { name: "login",     legend: "Does it have a login?",    options: ["Yes", "No"] },
  { name: "audience",  legend: "Who's it for?",            options: ["One org", "Many customers", "AI in the loop"] },
];

const FIELD_NAMES = ["url", "name", "email", "consent"] as const;
type FieldName = (typeof FIELD_NAMES)[number];
type Errors = Partial<Record<FieldName, string>>;

const labelStyle: React.CSSProperties = {
  display: "block",
  fontFamily: "'Clash Grotesk', sans-serif",
  fontWeight: 600,
  fontSize: 15,
  marginBottom: 8,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "14px 16px",
  borderRadius: 12,
  border: "1px solid rgba(30,30,30,0.25)",
  background: "#ffffff",
  fontFamily: "var(--font-inter), Inter, sans-serif",
  fontSize: 16,
  color: "#1E1E1E",
};

function validate(data: FormData): Errors {
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const errors: Errors = {};
  if (!/^(https?:\/\/)?[^\s/]+\.[^\s]{2,}$/i.test(value("url"))) errors.url = "Enter the address of your product, such as https://app.yourproduct.com";
  if (!value("name")) errors.name = "Enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) errors.email = "Enter a valid email address";
  if (!data.get("consent")) errors.consent = "Please confirm you are authorised to have this URL assessed";
  return errors;
}

function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return <p id={id} style={{ color: "#AC1515", fontSize: 13, marginTop: 6 }}>{message}</p>;
}

export default function ReadinessForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const found = validate(new FormData(form));
    setErrors(found);
    const first = FIELD_NAMES.find((key) => found[key]);
    if (first) {
      (form.elements.namedItem(first) as HTMLInputElement).focus();
      return;
    }
    setReady(true);
  }

  const fieldProps = (name: FieldName) => ({
    id: `readiness-${name}`,
    name,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `readiness-${name}-error` : undefined,
  });

  const card = { background: "#ffffff", borderRadius: 24, padding: "clamp(20px, 3vw, 36px)", border: "1px solid var(--hairline)" };

  if (ready) {
    return (
      <div role="status" style={card}>
        <Heading level="step" as="h3" style={{ fontSize: TYPE.card, marginBottom: 12 }}>Online submission isn&apos;t connected yet.</Heading>
        <BodyText style={{ fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>
          Nothing was sent and your URL was not checked. Book a call to start your assessment.
        </BodyText>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button href={TALK_TO_US} target="_blank" rel="noopener noreferrer" variant="primary" className="justify-center">Book a call</Button>
          <Button onClick={() => setReady(false)} variant="outline" className="justify-center">Back to the form</Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6" style={card}>
      <div>
        <label htmlFor="readiness-url" style={labelStyle}>Product URL or platform address</label>
        <input {...fieldProps("url")} type="url" inputMode="url" placeholder="https://app.yourproduct.com" style={inputStyle} />
        <p style={{ fontSize: 13, marginTop: 6, color: "rgba(30,30,30,0.75)" }}>
          The address you&apos;d show a first customer. Staging is fine — tell us which in the notes.
        </p>
        <ErrorText id="readiness-url-error" message={errors.url} />
      </div>

      {choiceGroups.map((group) => (
        <fieldset key={group.name} style={{ border: 0 }}>
          <legend style={labelStyle}>{group.legend}</legend>
          <div className="flex flex-wrap gap-2">
            {group.options.map((option) => (
              <label key={option} className="cursor-pointer">
                <input type="radio" name={group.name} value={option} className="peer sr-only" />
                <span
                  className="block rounded-full border border-black/25 bg-white text-[#1E1E1E] transition-colors hover:border-black peer-checked:border-[#1E1E1E] peer-checked:bg-[#1E1E1E] peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#E52727]"
                  style={{ fontFamily: "'Clash Grotesk', sans-serif", fontWeight: 600, fontSize: 14, padding: "10px 16px" }}
                >
                  {option}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      <div>
        <label htmlFor="readiness-notes" style={labelStyle}>Anything we should know? (optional)</label>
        <textarea
          id="readiness-notes"
          name="notes"
          rows={4}
          placeholder="Compliance scope (DPDP / GDPR), the one area that worries you most, staging vs. production, your deadline…"
          style={{ ...inputStyle, resize: "vertical" }}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="readiness-name" style={labelStyle}>Your name</label>
          <input {...fieldProps("name")} type="text" autoComplete="name" placeholder="Priya Nair" style={inputStyle} />
          <ErrorText id="readiness-name-error" message={errors.name} />
        </div>
        <div>
          <label htmlFor="readiness-email" style={labelStyle}>Work email</label>
          <input {...fieldProps("email")} type="email" autoComplete="email" placeholder="priya@yourproduct.com" style={inputStyle} />
          <ErrorText id="readiness-email-error" message={errors.email} />
        </div>
      </div>

      <BodyText style={{ fontSize: 13, lineHeight: 1.6, background: "#FFF6E2", borderRadius: 12, padding: 16 }}>
        This runs a passive check only. We load your URL once with a normal browser request and read what the server returns — TLS, headers, cookie flags and any exposed errors. We send no attacks, no payloads and no login attempts, and we touch no other page. Deeper, hands-on testing happens only later, with your go-ahead.
      </BodyText>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input {...fieldProps("consent")} type="checkbox" style={{ width: 18, height: 18, marginTop: 2, accentColor: "#E52727", flexShrink: 0 }} />
          <BodyText as="span" style={{ fontSize: 14, lineHeight: 1.6 }}>
            I own this URL, or am authorised to have it assessed, and I consent to a passive, read-only check of it now. I understand deeper testing starts only after scope and access are agreed in writing.
          </BodyText>
        </label>
        <ErrorText id="readiness-consent-error" message={errors.consent} />
      </div>

      <Button type="submit" variant="primary" size="md" className="justify-center !whitespace-normal text-center">
        Run passive check &amp; prepare request →
      </Button>
    </form>
  );
}
