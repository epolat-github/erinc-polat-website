import dimensions from "@/data/project-image-dimensions.json";

const imageDimensions: Record<string, { width: number; height: number }> = dimensions;

export function getProjectImageRatio(imageUrl: string): number | undefined {
    const image = imageDimensions[imageUrl];
    return image ? image.width / image.height : undefined;
}

/** Share of the row taken by the project details column (its 520px cap never applies below 1536px). */
const DETAILS_SHARE = { md: 0.4, lg: 0.34 };
const CONTAINER_PADDING = 48;
const COLUMN_GAP = 64;
/** Row width inside the 1536px xl Container. */
const XL_ROW = 1536 - CONTAINER_PADDING;
const round = (value: number) => Math.round(value * 100) / 100;

/** Account for contain's height limit before the browser applies its device pixel ratio. */
export function getProjectImageSizes(imageUrl: string, columns = 1, multiple = false): string {
    const ratio = getProjectImageRatio(imageUrl);
    const height = (mobile: boolean) => {
        const aspectRatio = ratio ?? 1;
        const [min, vw, max] = multiple
            ? mobile ? [220, 75, 400] : [280, 45, 640]
            : [220, 56, 640];
        return `clamp(${min * aspectRatio}px, ${vw * aspectRatio}vw, ${max * aspectRatio}px)`;
    };
    const slot = (width: string, mobile = false) => ratio
        ? `min(${width}, ${height(mobile)})` : width;
    const gap = (columns - 1) * 16;
    // Gallery width = row - details column - 64px column gap; the row is the xl Container minus
    // its 24px side padding. Keep in sync with the details column in projects/[slug]/page.tsx.
    const gallery = (share: number) =>
        `calc((${round(share * 100)}vw - ${round(share * CONTAINER_PADDING + COLUMN_GAP + gap)}px) / ${columns})`;
    return [
        `(min-width: 1536px) ${slot(`${round((XL_ROW * (1 - DETAILS_SHARE.lg) - COLUMN_GAP - gap) / columns)}px`)}`,
        `(min-width: 1200px) ${slot(gallery(1 - DETAILS_SHARE.lg))}`,
        `(min-width: 900px) ${slot(gallery(1 - DETAILS_SHARE.md))}`,
        `(min-width: 600px) ${slot(`calc((100vw - ${48 + gap}px) / ${columns})`)}`,
        slot("calc(100vw - 32px)", true),
    ].join(", ");
}

/** Fullscreen viewer width cap; the dialog paper uses the same value. */
export const MODAL_MAX_WIDTH = 1600;

export function getModalImageSizes(imageUrl: string, controlsHeight = 0): string {
    const ratio = getProjectImageRatio(imageUrl);
    return ratio
        ? `min(${MODAL_MAX_WIDTH}px, calc(100vw - 64px), calc(${90 * ratio}vh - ${controlsHeight * ratio}px), calc(${100 * ratio}dvh - ${(64 + controlsHeight) * ratio}px))`
        : `(min-width: ${MODAL_MAX_WIDTH + 64}px) ${MODAL_MAX_WIDTH}px, calc(100vw - 64px)`;
}

/** Reuse the exact already-decoded resource, rather than requesting another thumbnail. */
export function getLoadedPreview(container: HTMLElement): string | undefined {
    const image = container.querySelector("img");
    return image?.complete && image.naturalWidth > 0 ? image.currentSrc : undefined;
}
