/** Shared look of the home and projects pages. The font comes from the MUI theme. */
export const homeColors = {
    ink: "#1D1D1F",
    muted: "#6E6E73",
    softSurface: "#F5F5F7",
} as const;

/** 1120px of content, like the design, with the same side padding as the hero. */
export const homeContainerSx = {
    boxSizing: "border-box",
    maxWidth: 1168,
    mx: "auto",
    px: 3,
    py: { xs: "72px", md: "136px" },
} as const;

export const homeHeadingSx = {
    m: 0,
    fontSize: "clamp(32px, 4vw, 52px)",
    fontWeight: 600,
    lineHeight: 1.1,
    letterSpacing: "-0.034em",
    textWrap: "balance",
} as const;

export const homeLeadSx = {
    m: 0,
    fontSize: 20,
    lineHeight: 1.45,
    letterSpacing: "-0.012em",
    textWrap: "pretty",
} as const;
