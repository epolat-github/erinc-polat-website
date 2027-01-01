"use client";

import { useMediaQuery } from "@mui/material";
import { useSpring, useTransform, type MotionValue } from "framer-motion";

/** Where scroll-linked motion follows softly: a mouse or trackpad. Also usable as a CSS media query. */
export const SOFT_FOLLOW = "(hover: hover) and (pointer: fine)";

/**
 * Lets a scroll-linked scene glide after the scroll, so wheel steps melt into one movement. The page
 * itself scrolls as usual. Touch scrolling is already smooth and has to stay under the finger, so
 * there the progress comes back unchanged.
 */
export const useSoftProgress = (progress: MotionValue<number>) => {
    const finePointer = useMediaQuery(SOFT_FOLLOW);
    const soft = useSpring(progress, {
        stiffness: 170,
        damping: 26,
        restDelta: 0.0002,
        // A page restored half-way starts there.
        skipInitialAnimation: true,
    });
    return useTransform(() => {
        // Both are read every time, as Framer subscribes to what the first run reads.
        const following = soft.get();
        const direct = progress.get();
        return finePointer ? following : direct;
    });
};
