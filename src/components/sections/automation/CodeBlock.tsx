"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CodeBlock({ title, code }: { title: string; code: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be refused; the code stays selectable.
    }
  }

  return (
    <figure className="min-w-0" style={{ background: "#1E1E1E", borderRadius: 20, overflow: "hidden" }}>
      <figcaption className="flex items-center justify-between gap-3" style={{ padding: "12px 12px 12px 20px", borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
        <span style={{ fontFamily: "'Clash Grotesk', sans-serif", fontWeight: 600, fontSize: 14, color: "#ffffff" }}>{title}</span>
        <button
          type="button"
          onClick={copy}
          aria-label={`Copy code: ${title}`}
          className="flex items-center gap-1.5 flex-shrink-0 rounded-lg bg-white/10 hover:bg-white/20 active:bg-white/25 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          style={{ border: 0, cursor: "pointer", color: "#ffffff", fontFamily: "'Clash Grotesk', sans-serif", fontWeight: 600, fontSize: 12, padding: "8px 12px" }}
        >
          {copied ? <Check size={13} aria-hidden /> : <Copy size={13} aria-hidden />}
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </figcaption>
      <pre tabIndex={0} className="overflow-x-auto" style={{ padding: 20, fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", fontSize: 13, lineHeight: 1.7, color: "#F5F5F5" }}>
        <code>{code}</code>
      </pre>
    </figure>
  );
}
