"use client";

import { Box, type BoxProps } from "@mui/material";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { onceScrollSettles } from "@/utils/reveal";

interface ScrollRevealProps {
    children: ReactNode;
    sx?: BoxProps["sx"];
}

/**
 * Starts the entrances inside it (`utils/reveal`) once its top is well on screen. Only a block that
 * is still below the screen when the page loads waits for that; everything else is simply there, and
 * so is all of it without JavaScript.
 */
const ScrollReveal = ({ children, sx }: ScrollRevealProps) => {
    const ref = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const element = ref.current;
        if (!element) return;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            element.dataset.reveal = "in";
            observer.disconnect();
        }, {
            // The large top margin also counts what a jump further down has left above the screen.
            rootMargin: "100000px 0px -14% 0px",
        });
        const cancel = onceScrollSettles(() => {
            if (element.getBoundingClientRect().top < window.innerHeight) return;
            element.dataset.reveal = "wait";
            observer.observe(element);
        });
        return () => {
            cancel();
            observer.disconnect();
            delete element.dataset.reveal;
        };
    }, []);

    return <Box ref={ref} sx={sx}>{children}</Box>;
};

export default ScrollReveal;
