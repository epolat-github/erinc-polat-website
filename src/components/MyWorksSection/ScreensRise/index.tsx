"use client";

import { Box, useMediaQuery } from "@mui/material";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { SOFT_FOLLOW, useSoftProgress } from "@/utils/useSoftProgress";

/**
 * Raises the screens of a project stage by 48px while it scrolls in. With a mouse it follows the
 * scroll softly; elsewhere a CSS scroll timeline does it, which runs off the main thread. That one
 * needs `viewTimeline: "--project block"` on an ancestor.
 */
const ScreensRise = ({ children }: { children: ReactNode }) => {
    const ref = useRef<HTMLDivElement>(null);
    const soft = useMediaQuery(`${SOFT_FOLLOW} and (prefers-reduced-motion: no-preference)`);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const y = useTransform(useSoftProgress(scrollYProgress), [0, 0.45], [48, 0]);

    return (
        <Box
            component={motion.div}
            ref={ref}
            style={soft ? { y } : undefined}
            sx={{
                height: "100%",
                "@keyframes projectScreensRise": { from: { translate: "0 48px" } },
                // Movement only, so browsers without scroll timelines just skip it.
                "@media (prefers-reduced-motion: no-preference)": {
                    "@supports (animation-timeline: view())": {
                        animation: "projectScreensRise linear both",
                        animationTimeline: "--project",
                        animationRange: "entry 0% cover 45%",
                    },
                },
                [`@media ${SOFT_FOLLOW}`]: { "&&": { animation: "none" } },
            }}
        >
            {children}
        </Box>
    );
};

export default ScreensRise;
