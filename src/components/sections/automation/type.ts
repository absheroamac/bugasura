// Heading sizes for the Automation pages, matched to the rest of the site.
// See .claude/skills/bugasura-page-design for the measurements behind them.
export const TYPE = {
  hero:      "clamp(44px, 5.5vw, 84px)",
  /** Lead cards, two or three to a row. */
  cardLarge: "clamp(24px, 2.2vw, 32px)",
  /** Standard cards. */
  card:      "clamp(20px, 1.7vw, 24px)",
  /** Dense grids, four or more to a row. */
  cardSmall: "20px",
  stat:      "clamp(24px, 3vw, 40px)",
} as const;
