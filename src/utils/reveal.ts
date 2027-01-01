import { keyframes } from "@mui/material";

// Entrances shared by the home hero and the projects page. They are CSS animations, so the opening
// starts with the first paint instead of waiting for JavaScript. Two attributes on an ancestor
// start them: `data-intro="on"` on page load, and `data-reveal="in"` once `ScrollReveal` has come
// into view. The `backwards` fill leaves nothing behind at the end.

const motionOk = "@media (prefers-reduced-motion: no-preference)";

/** Plays on page load only. */
export const introSx = (animation: string) => ({
    [motionOk]: { "[data-intro='on'] &": { animation } },
});

/** Plays on page load or on scrolling into view; `waiting` is the look until then. */
export const entranceSx = (animation: string, waiting: Record<string, unknown>) => ({
    [motionOk]: {
        "[data-intro='on'] &, [data-reveal='in'] &": { animation },
        "[data-reveal='wait'] &": waiting,
    },
});

const textIn = keyframes`
    from { opacity: 0; transform: translateY(24px); filter: blur(10px); }
`;
const textAnimation = (delay: number) => `${textIn} 700ms cubic-bezier(.2,.7,.2,1) ${delay}ms backwards`;

/** Text and buttons sharpen while they rise. Stagger neighbours by about 90ms. */
export const textEntranceSx = (delay = 0) => entranceSx(textAnimation(delay), { opacity: 0 });

/**
 * Runs `check` before the first paint, but after the scroll position has settled: on a link from
 * another page, Next.js moves to the top only once the new page's own effects have run, so they
 * still see the old page's position. Returns the cleanup for an effect.
 */
export const onceScrollSettles = (check: () => void) => {
    const frame = requestAnimationFrame(check);
    return () => cancelAnimationFrame(frame);
};
