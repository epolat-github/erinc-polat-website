"use client";

import { Box, useMediaQuery, type BoxProps } from "@mui/material";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useSoftProgress } from "@/utils/useSoftProgress";

interface RevealProps {
    children: ReactNode;
    sx?: BoxProps["sx"];
}

/** Fades its content in while the content's top scrolls up the lowest part of the screen. */
const Reveal = ({ children, sx = [] }: RevealProps) => {
    const ref = useRef<HTMLDivElement>(null);
    // False on the server, so without JavaScript the content is simply there.
    const animated = useMediaQuery("(prefers-reduced-motion: no-preference)");
    // Fixed distances: a share of the screen height would leave the last block of the page
    // half faded on tall monitors, where the page ends before the block gets far enough up.
    const { scrollYProgress } = useScroll({ target: ref, offset: ["40px end", "240px end"] });
    const opacity = useSoftProgress(scrollYProgress);
    const y = useTransform(opacity, [0, 1], [24, 0]);

    return (
        <Box
            component={motion.div}
            ref={ref}
            style={animated ? { opacity, y } : undefined}
            sx={[
                { "&:focus-within": { opacity: "1 !important", transform: "none !important" } },
                ...(Array.isArray(sx) ? sx : [sx]),
            ]}
        >
            {children}
        </Box>
    );
};

export default Reveal;
