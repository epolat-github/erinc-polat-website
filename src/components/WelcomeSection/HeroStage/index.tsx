"use client";

import AmbientVideo from "@/components/AmbientVideo";
import { Box, keyframes } from "@mui/material";
import { useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRef } from "react";

// One light behind each product. Different lengths keep them from ever pulsing together.
const glows = [
    { left: "-20%", width: "72%", color: "rgba(104,74,255,.56)", duration: 5 },
    { left: "48%", width: "72%", color: "rgba(30,130,240,.52)", duration: 6.5 },
    { left: "0%", width: "100%", color: "rgba(90,170,230,.4)", duration: 8 },
];

// Only opacity and scale change, which the GPU handles without repainting the page.
const breathe = keyframes`
    from { opacity: 0.35; transform: scale(0.9); }
    to { opacity: 1; transform: scale(1.15); }
`;

const phoneSx = {
    position: "absolute",
    zIndex: 2,
    top: "var(--phone-top)",
    width: "var(--phone-width)",
} as const;

// The images are cut out along the phone, whose side buttons make them wider than its body. The
// glow starts just inside that outline, so no gap or edge shows between the two.
const phoneGlow = (color: string) => ({
    "&::before": {
        content: '""',
        position: "absolute",
        zIndex: -1,
        inset: "2%",
        borderRadius: "15.5% / 7.4%",
        boxShadow: `0 0 80px ${color}`,
    },
});

const phoneImageStyle = {
    display: "block",
    width: "100%",
    height: "auto",
} as const;

// Larger than the slot: the screens are full of small text, which looks soft on 1x displays when
// the file is only as wide as the slot.
const phoneSizes = "(max-aspect-ratio: 6/5) 60vw, max(420px, 34vw)";

/** The three featured products. Fills its parent, which sets the `--window-*` and `--phone-*` sizes. */
const HeroStage = () => {
    const t = useTranslations("welcome_section");
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref);

    return (
        <Box ref={ref} sx={{ position: "relative", width: "100%", height: "100%" }}>
            {glows.map(({ left, width, color, duration }) => (
                <Box
                    key={left}
                    aria-hidden="true"
                    sx={{
                        position: "absolute",
                        left,
                        top: "6%",
                        width,
                        height: "102%",
                        background: `radial-gradient(closest-side, ${color}, rgba(0,0,0,0))`,
                        opacity: 0.7,
                        pointerEvents: "none",
                        "@media (prefers-reduced-motion: no-preference)": {
                            animation: `${breathe} ${duration}s ease-in-out infinite alternate`,
                            animationPlayState: inView ? "running" : "paused",
                            willChange: "transform, opacity",
                        },
                    }}
                />
            ))}

            <Box
                sx={{
                    position: "absolute",
                    top: 0,
                    left: "calc(50% - var(--window-width) / 2)",
                    width: "var(--window-width)",
                    borderRadius: "max(14px, calc(var(--stage-width) * 0.0125))",
                    overflow: "hidden",
                    boxShadow: "0 0 0 1px rgba(200,225,255,.30), 0 0 90px rgba(70,150,230,.34)",
                }}
            >
                <AmbientVideo
                    eager
                    src="/home/jourlay-home.mp4"
                    av1Src="/home/jourlay-home-av1.mp4"
                    poster="/home/jourlay-home-poster.webp"
                    width={1560}
                    height={916}
                    label={t("jourlay_alt")}
                />
            </Box>

            <Box
                sx={{
                    ...phoneSx,
                    left: "var(--phone-inset)",
                    ...phoneGlow("rgba(96,64,255,.5)"),
                }}
            >
                <Image
                    preload
                    src="/home/phones/fitlit-home.webp"
                    alt={t("fitnlit_alt")}
                    width={760}
                    height={1577}
                    sizes={phoneSizes}
                    quality={90}
                    style={phoneImageStyle}
                />
            </Box>
            <Box
                sx={{
                    ...phoneSx,
                    right: "var(--phone-inset)",
                    ...phoneGlow("rgba(30,140,255,.38)"),
                }}
            >
                <Image
                    preload
                    src="/home/phones/actio-event-details.webp"
                    alt={t("actio_alt")}
                    width={760}
                    height={1570}
                    sizes={phoneSizes}
                    quality={90}
                    style={phoneImageStyle}
                />
            </Box>
        </Box>
    );
};

export default HeroStage;
