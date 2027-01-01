"use client";

import { Box, type BoxProps } from "@mui/material";
import type { ReactNode } from "react";
import { textEntranceSx } from "@/utils/reveal";

interface RevealTextProps {
    component: "h1" | "h2" | "p" | "div";
    /** Milliseconds after the block starts. */
    delay?: number;
    sx?: BoxProps["sx"];
    children: ReactNode;
}

/** Text with the hero's entrance, inside `PageIntro` or `ScrollReveal`. */
const RevealText = ({ component, delay = 0, sx = [], children }: RevealTextProps) => (
    <Box component={component} sx={[textEntranceSx(delay), ...(Array.isArray(sx) ? sx : [sx])]}>
        {children}
    </Box>
);

export default RevealText;
