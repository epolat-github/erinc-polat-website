// Smooth scrolling is not set globally on <html>: a global `scroll-behavior: smooth` also animates
// Next.js's scroll reset on every page change and the browser's scroll restore on Back.
// Only in-page jumps glide, through these helpers. Client-only.

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// A closing MUI menu keeps `overflow: hidden` on <body> for a few frames; scrolling then is ignored.
const whenScrollUnlocked = (run: () => void, framesLeft = 60) => {
    if (framesLeft > 0 && getComputedStyle(document.body).overflow === "hidden") {
        requestAnimationFrame(() => whenScrollUnlocked(run, framesLeft - 1));
        return;
    }
    run();
};

/**
 * Scrolls to the element with `id`, smoothly unless the visitor prefers reduced motion, and puts
 * `#id` in the address like a normal anchor would. Returns false when there is no such element,
 * so the caller can fall back to a normal navigation.
 */
export const glideToId = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return false;
    whenScrollUnlocked(() => {
        target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    });
    if (window.location.hash !== `#${id}`) window.history.pushState(null, "", `#${id}`);
    return true;
};

/** Glides the page back to its top, smoothly unless the visitor prefers reduced motion. */
export const glideToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
};
