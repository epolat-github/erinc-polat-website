"use client";

import { Box } from "@mui/material";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { onceScrollSettles } from "@/utils/reveal";

/** Plays the entrances inside it on page load, unless the page was restored further down. */
const PageIntro = ({ children }: { children: ReactNode }) => {
    const ref = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => onceScrollSettles(() => {
        if (window.scrollY > 0 && ref.current) ref.current.dataset.intro = "off";
    }), []);

    return <Box ref={ref} data-intro="on">{children}</Box>;
};

export default PageIntro;
