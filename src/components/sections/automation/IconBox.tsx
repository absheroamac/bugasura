import type { LucideIcon } from "lucide-react";

export const ACCENTS = {
  red:    { tint: "#FDD9C8", box: "rgba(229,39,39,0.1)",   icon: "#C22020" },
  orange: { tint: "#FFDAA8", box: "rgba(255,168,64,0.22)", icon: "#8F5600" },
  blue:   { tint: "#B2D9EC", box: "rgba(0,119,194,0.12)",  icon: "#005E99" },
  gray:   { tint: "#DCDCDC", box: "rgba(30,30,30,0.08)",   icon: "#1E1E1E" },
} as const;

export type Accent = keyof typeof ACCENTS;

export default function IconBox({ Icon, accent = "red" }: { Icon: LucideIcon; accent?: Accent }) {
  const a = ACCENTS[accent];
  return (
    <div
      className="flex items-center justify-center flex-shrink-0"
      style={{ width: 44, height: 44, borderRadius: 12, background: a.box }}
    >
      <Icon size={22} strokeWidth={1.6} color={a.icon} aria-hidden />
    </div>
  );
}
