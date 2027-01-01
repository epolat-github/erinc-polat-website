import { keyframes } from "@mui/material";

/** Below this width the scenes show one phone and the swipeable cards instead of the full layout. */
export const compact = "@media (max-width: 719.95px)";

/** The scenes are drawn for a 1120px wide stage; `--k` is one of those pixels at the current width. */
export const k = (value: number) => `calc(var(--k) * ${value})`;
/** One pixel of a 312px wide phone. Cards that pop out of it are placed in this unit. */
export const u = (value: number) => `calc(var(--u) * ${value})`;

export const rise = keyframes`
    from { opacity: 0; transform: translateY(22px); }
`;

/**
 * Entrance that replays whenever its scene opens. Only the start is defined, so without the
 * animation (no JavaScript, reduced motion) everything simply sits in its final place.
 */
export const playIn = (animation: string) => ({
    "@media (prefers-reduced-motion: no-preference)": {
        "[data-playing] &": { animation, animationPlayState: "var(--play)" },
    },
});

export const riseIn = (order = 0) =>
    playIn(`${rise} 0.42s cubic-bezier(.2,.8,.2,1) ${order * 0.04}s backwards`);

export const windowShadow = "0 0 0 1px rgba(0,0,0,.1), 0 24px 60px rgba(20,16,60,.2)";

export const fillImageStyle = {
    display: "block",
    width: "100%",
    height: "auto",
} as const;
