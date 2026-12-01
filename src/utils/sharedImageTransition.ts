/**
 * Shared element transition between a gallery thumbnail and the fullscreen viewer: a fixed
 * copy of the image flies between the two contained image rectangles (FLIP with one uniform
 * scale), while the real elements stay hidden underneath. Pure DOM, so it works across the
 * dialog's portal and needs no layout changes in either place.
 */

type Rect = { left: number; top: number; width: number; height: number };

export const SHARED_OPEN_MS = 420;
export const SHARED_CLOSE_MS = 360;
const EASING = "cubic-bezier(0.2, 0, 0, 1)";
// Above the MUI dialog (1300) so the copy is visible over the backdrop.
const Z_INDEX = 1400;

export const prefersReducedMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The gallery thumbnail for an image URL, as rendered by SingleImageRow and MultipleImageRow. */
export const findThumbnail = (imageUrl: string) =>
    document.querySelector<HTMLImageElement>(`img[data-project-image-url="${CSS.escape(imageUrl)}"]`);

/** Where an `object-fit: contain` image is actually painted inside its box. */
export const containedRect = (box: DOMRect | Rect, ratio: number): Rect => {
    const width = box.width / box.height > ratio ? box.height * ratio : box.width;
    const height = width / ratio;
    return {
        left: box.left + (box.width - width) / 2,
        top: box.top + (box.height - height) / 2,
        width,
        height,
    };
};

/** The painted rectangle of a loaded, contained image element, or null if it cannot be measured. */
export const paintedRect = (image: HTMLImageElement): Rect | null => {
    if (!image.complete || !image.naturalWidth) return null;
    const box = image.getBoundingClientRect();
    if (!box.width || !box.height) return null;
    return containedRect(box, image.naturalWidth / image.naturalHeight);
};

/** True when at least part of the rectangle is inside the viewport. */
export const isOnScreen = (rect: Rect) =>
    rect.top < window.innerHeight && rect.top + rect.height > 0 &&
    rect.left < window.innerWidth && rect.left + rect.width > 0;

/**
 * Flies a copy of `src` from `from` to `to`. Resolves when it lands; the copy stays in place
 * until `remove()` so the caller can reveal the real element first and avoid a flicker.
 */
export const flyImage = (src: string, from: Rect, to: Rect, duration: number) => {
    const copy = document.createElement("img");
    copy.src = src;
    copy.alt = "";
    copy.setAttribute("aria-hidden", "true");
    Object.assign(copy.style, {
        position: "fixed",
        left: `${to.left}px`,
        top: `${to.top}px`,
        width: `${to.width}px`,
        height: `${to.height}px`,
        margin: "0",
        objectFit: "cover",
        transformOrigin: "0 0",
        zIndex: String(Z_INDEX),
        pointerEvents: "none",
        willChange: "transform",
    } satisfies Partial<CSSStyleDeclaration>);
    document.body.appendChild(copy);

    const scale = from.width / to.width;
    const animation = copy.animate(
        [
            { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${scale})` },
            { transform: "none" },
        ],
        { duration, easing: EASING, fill: "forwards" }
    );
    return {
        finished: animation.finished.then(() => undefined, () => undefined),
        remove: () => copy.remove(),
    };
};
