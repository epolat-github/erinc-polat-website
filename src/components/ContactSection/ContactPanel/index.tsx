"use client";

import { Box, useMediaQuery } from "@mui/material";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { SnackbarProvider } from "notistack";
import { useRef, type ReactNode } from "react";
import { useSoftProgress } from "@/utils/useSoftProgress";

const SIDE_INSET = "max(12px, 50% - 560px)";

const artStyle = { objectFit: "cover" } as const;

/**
 * Dark art panel that starts as wide as the screen and sharp. As it scrolls in, it narrows to a
 * rounded 1120px panel and its art blurs. The blur is a second, already blurred picture fading in:
 * filtering the large one on every frame is too slow on weak devices.
 */
const ContactPanel = ({ children }: { children: ReactNode }) => {
    const ref = useRef<HTMLDivElement>(null);
    // False on the server, so without JavaScript the panel shows in its final state.
    const animated = useMediaQuery("(prefers-reduced-motion: no-preference)");

    // Done when the panel is fully on screen or, if it is taller than that, when its top is where
    // links to #contact stop. Whichever comes first, so no screen height leaves it half-way.
    const { scrollYProgress: bottomProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
    const { scrollYProgress: topProgress } = useScroll({ target: ref, offset: ["start end", "start 96px"] });
    const entry = useSoftProgress(useTransform(() => Math.max(bottomProgress.get(), topProgress.get())));

    const narrowing = useTransform(entry, [0.15, 0.85], [0, 1]);
    const radius = useTransform(narrowing, [0, 1], [0, 28]);
    const clipPath = useMotionTemplate`inset(0 calc(${SIDE_INSET} * ${narrowing}) round ${radius}px)`;
    const artScale = useTransform(entry, [0.15, 0.65], [1.14, 1]);
    const blurOpacity = useTransform(entry, [0.15, 0.65], [0, 1]);

    return (
        // Outside the panel, which would clip the messages.
        <SnackbarProvider anchorOrigin={{ horizontal: "center", vertical: "bottom" }}>
            <Box
                component={motion.div}
                ref={ref}
                style={animated ? { clipPath } : undefined}
                sx={{
                    position: "relative",
                    overflow: "clip",
                    clipPath: `inset(0 ${SIDE_INSET} round 28px)`,
                    backgroundColor: "#07060D",
                    color: "#F5F5F7",
                }}
            >
                <Box
                    component={motion.div}
                    aria-hidden="true"
                    style={animated ? { scale: artScale } : undefined}
                    sx={{ position: "absolute", inset: "-80px" }}
                >
                    <Image
                        src="/home/contact/art.webp"
                        alt=""
                        fill
                        quality={90}
                        // On phones the panel is tall, so covering it takes a picture much wider than the screen.
                        sizes="(max-width: 899.95px) 300vw, 120vw"
                        style={artStyle}
                    />
                    <Box
                        component={motion.div}
                        style={animated ? { opacity: blurOpacity } : undefined}
                        sx={{ position: "absolute", inset: 0 }}
                    >
                        <Image src="/home/contact/art-blur.webp" alt="" fill unoptimized style={artStyle} />
                    </Box>
                </Box>
                <Box
                    aria-hidden="true"
                    sx={{ position: "absolute", inset: 0, backgroundColor: "rgba(7,6,13,.42)" }}
                />
                {children}
            </Box>
        </SnackbarProvider>
    );
};

export default ContactPanel;
