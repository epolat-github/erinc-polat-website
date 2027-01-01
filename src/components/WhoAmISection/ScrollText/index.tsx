"use client";

import { Box, useMediaQuery } from "@mui/material";
import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { homeColors } from "@/utils/homeStyles";

interface ScrollTextProps {
    /** Rendered as the section heading. */
    title: string;
    titleId: string;
    /** Continues the heading in the same paragraph look. */
    text: string;
}

/** Length of the soft edge between dark and pale text, about 20 letters. */
const EDGE = "10em";

/** `homeColors.ink` at the given opacity, `part` of the edge behind its front. */
const stop = (opacity: number, part: number) =>
    `rgba(29, 29, 31, ${opacity}) calc(var(--reveal, 0) * (100% + ${EDGE}) - ${part} * ${EDGE})`;

/**
 * One gradient for the whole statement. The wrapper is an inline box, so its background is laid out
 * as if all wrapped lines were joined into one: the edge runs on from line to line in reading order,
 * without measuring or splitting the text. The stops ease out, so the front has no visible border.
 */
const revealSx = {
    // Room for ascenders and descenders; vertical padding on an inline box does not move the lines.
    py: "0.12em",
    backgroundImage: `linear-gradient(90deg, ${[
        stop(1, 1), stop(0.95, 0.75), stop(0.8, 0.5), stop(0.55, 0.25), stop(0.2, 0),
    ].join(", ")})`,
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    // Without these, selected text would be transparent or barely visible over the selection colour.
    "&::selection, & ::selection": {
        backgroundColor: "#B4D5FE",
        color: homeColors.ink,
        WebkitTextFillColor: homeColors.ink,
    },
    "@media (forced-colors: active)": { backgroundImage: "none", WebkitTextFillColor: "currentcolor" },
} as const;

/** Large statement that darkens in one flowing, soft-edged sweep as it scrolls through the screen. */
const ScrollText = ({ title, titleId, text }: ScrollTextProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const inkRef = useRef<HTMLDivElement>(null);
    // False on the server and until hydration, so the text is plain and dark without JavaScript too.
    const allowMotion = useMediaQuery("(prefers-reduced-motion: no-preference)");
    const [complete, setComplete] = useState(false);

    // From the text's top near the bottom of the screen to its end a little above the middle.
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.82", "end 0.42"] });
    // Critically damped: wheel steps melt into one movement that settles in about 0.7s.
    const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 19, restDelta: 0.0005 });

    useMotionValueEvent(progress, "change", (value) => {
        inkRef.current?.style.setProperty("--reveal", value.toFixed(4));
        setComplete(value > 0.9999);
    });

    return (
        <Box
            ref={ref}
            sx={{
                maxWidth: 980,
                fontSize: "clamp(27px, 3.25vw, 42px)",
                fontWeight: 600,
                lineHeight: 1.2,
                letterSpacing: "-0.03em",
            }}
        >
            <Box ref={inkRef} sx={{ display: "inline", ...(allowMotion && !complete && revealSx) }}>
                <Box component="h2" id={titleId} sx={{ display: "inline", m: 0, font: "inherit", letterSpacing: "inherit" }}>
                    {title}
                </Box>
                {" "}
                <Box component="p" sx={{ display: "inline", m: 0 }}>{text}</Box>
            </Box>
        </Box>
    );
};

export default ScrollText;
