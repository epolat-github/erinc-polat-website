"use client";

import AmbientVideo from "@/components/AmbientVideo";
import { Box, keyframes } from "@mui/material";
import { useInView } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { introSx } from "@/utils/reveal";

const POSTER = "/home/jourlay-home-poster.webp";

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

// Opening: the products only settle into place, the phones a touch later than the window. Nothing
// fades, as the window is the largest paint of the page.
const settle = keyframes`from { transform: translateY(var(--settle)); }`;
const settleIntro = (delay: number) => introSx(`${settle} 900ms cubic-bezier(.2,.7,.2,1) ${delay}ms backwards`);

// Larger than the slot: the screens are full of small text, which looks soft on 1x displays when
// the file is only as wide as the slot.
const phoneSizes = "(max-aspect-ratio: 6/5) 60vw, max(420px, 34vw)";

interface StagePhoneProps {
    src: string;
    alt: string;
    height: number;
    side: "left" | "right";
    glow: string;
}

/**
 * A phone cut out along its outline, on a dark body of its own. The picture is decoded together with
 * the frame it first appears in, so it does not drop into an empty outline a few frames later. If
 * the network is slower than that, it fades in on the dark body.
 */
const StagePhone = ({ src, alt, height, side, glow }: StagePhoneProps) => {
    const imageRef = useRef<HTMLImageElement>(null);
    const [loaded, setLoaded] = useState(true);

    useLayoutEffect(() => {
        // Only while nothing of it can be on screen yet, so a visible picture never disappears.
        if (imageRef.current?.naturalWidth === 0) setLoaded(false);
    }, []);

    return (
        <Box
            sx={{
                "--settle": "26px",
                position: "absolute",
                zIndex: 2,
                top: "var(--phone-top)",
                [side]: "var(--phone-inset)",
                width: "var(--phone-width)",
                ...settleIntro(60),
                // The side buttons make the picture wider than the phone's body. The body and its glow
                // start just inside the outline, so no gap or edge shows around the picture.
                "&::before": {
                    content: '""',
                    position: "absolute",
                    zIndex: -1,
                    inset: "2%",
                    borderRadius: "15.5% / 7.4%",
                    backgroundColor: "#0B0B0F",
                    boxShadow: `0 0 80px ${glow}`,
                },
            }}
        >
            <Image
                ref={imageRef}
                loading="eager"
                decoding="sync"
                src={src}
                alt={alt}
                width={760}
                height={height}
                sizes={phoneSizes}
                quality={90}
                onLoad={() => setLoaded(true)}
                onError={() => setLoaded(true)}
                style={{
                    display: "block",
                    width: "100%",
                    height: "auto",
                    opacity: loaded ? 1 : 0,
                    transition: "opacity 400ms ease-out",
                }}
            />
        </Box>
    );
};

/** The three featured products. Fills its parent, which sets the `--window-*` and `--phone-*` sizes. */
const HeroStage = () => {
    const t = useTranslations("welcome_section");
    // The largest thing on screen at load, so it goes ahead of the fonts and the phones.
    preload(POSTER, { as: "image", fetchPriority: "high" });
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
                    "--settle": "14px",
                    ...settleIntro(0),
                }}
            >
                <AmbientVideo
                    eager
                    src="/home/jourlay-home.mp4"
                    av1Src="/home/jourlay-home-av1.mp4"
                    poster={POSTER}
                    width={1560}
                    height={916}
                    label={t("jourlay_alt")}
                />
            </Box>

            <StagePhone
                side="left"
                src="/home/phones/fitlit-home.webp"
                alt={t("fitnlit_alt")}
                height={1577}
                glow="rgba(96,64,255,.5)"
            />
            <StagePhone
                side="right"
                src="/home/phones/actio-event-details.webp"
                alt={t("actio_alt")}
                height={1570}
                glow="rgba(30,140,255,.38)"
            />
        </Box>
    );
};

export default HeroStage;
