"use client";

import { Box, useMediaQuery, type Theme } from "@mui/material";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { useTranslations } from "next-intl";
import { useLayoutEffect, useRef } from "react";
import AnimatedTextLink from "@/components/AnimatedTextLink";
import ChevronIcon from "@/components/ChevronIcon";
import PillButton from "@/components/PillButton";
import colors from "@/utils/colors";
import { onceScrollSettles, textEntranceSx } from "@/utils/reveal";
import { useSoftProgress } from "@/utils/useSoftProgress";
import HeroStage from "./HeroStage";
import ProjectWall from "./ProjectWall";

/** Extra scroll distance over which the hero shrinks into the middle of the project wall. */
const SCENE_SCROLL = 950;
/** Share of that distance after which the scene is complete. The rest lets the soft follow catch up. */
const SCENE_END = 0.9;

/**
 * Sizes the hero as one composition, so the text and the products stay together on any screen
 * shape. The products take the height left under the text: on low screens the bottom edge cuts
 * them off, on tall ones they grow, and what still remains is shared above, between and below.
 * All heights use `svh`, so mobile browser bars do not move anything.
 */
const heroLayout = {
    "--screen": "max(100svh, 640px)",
    "--title-size": "clamp(40px, min(5vw, 9svh), 104px)",
    "--text-height": "calc(var(--title-size) * 1.06 + 109px)",
    "--text-gap": "72px",
    "--available": "max(240px, calc(var(--screen) - 110px - var(--text-height) - var(--text-gap)))",
    // Wide: phones in front of the sides of the browser window. Ratios are shares of the stage width.
    "--stage-width": "min(100vw - 48px, clamp(1120px, var(--available) * 1.85, 2000px))",
    "--stage-height": "calc(var(--stage-width) * 0.562)",
    "--window-width": "70%",
    "--phone-width": "23.4%",
    "--phone-top": "calc(var(--stage-width) * 0.077)",
    "--phone-inset": "2.6%",
    // Upright: the window spans the stage and the phones hang lower and larger.
    "@media (max-aspect-ratio: 6/5)": {
        "--title-size": "clamp(40px, min(6vw, 9svh), 96px)",
        "--stage-width": "min(100vw - 24px, max(560px, var(--available) * 1.1))",
        "--stage-height": "calc(var(--stage-width) * 1.178)",
        "--window-width": "100%",
        "--phone-width": "41%",
        "--phone-top": "calc(var(--stage-width) * 0.328)",
        "--phone-inset": "3.3%",
    },
    // The title and lead wrap to two lines, and the links may too.
    "@media (max-width: 599.95px)": { "--text-height": "271px", "--text-gap": "20px" },
    "@media (max-width: 374.95px)": { "--title-size": "30px" },
    // With little room to spare the products run off the bottom edge instead of floating just
    // above it. `* 999` turns the 60px threshold into an on/off switch.
    "--spare": "calc(var(--available) - var(--stage-height))",
    "--floats": "max(0px, (var(--spare) - 60px) * 999)",
    "--stage-visible": "min(var(--available), var(--stage-height) * 0.93 + min(var(--floats), var(--stage-height) * 0.07))",
    "--below": "min(var(--floats), max(0px, var(--spare)) * 0.5)",
    "--text-top": "calc(110px + (var(--available) - var(--stage-visible) - var(--below)) * 0.5)",
    // The hero fills the large viewport; browser bars cover its bottom on load.
    "--stage-bottom": "calc(max(100lvh, 640px) - var(--screen) + var(--below) + var(--stage-visible) - var(--stage-height))",
    // From the resting place to the middle of the hero.
    "--stage-rise": "calc(var(--stage-bottom) + var(--stage-height) / 2 - max(100lvh, 640px) / 2)",
};

const WelcomeSection = () => {
    const t = useTranslations("welcome_section");
    const desktop = useMediaQuery((theme: Theme) => theme.breakpoints.up("md"));
    const lowScreen = useMediaQuery("(max-height: 720px)");
    // Unlike Framer's hook, this one matches the server HTML while hydrating.
    const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

    const sceneRef = useRef<HTMLDivElement>(null);
    // A page restored further down shows the hero as it is, without the opening.
    useLayoutEffect(() => onceScrollSettles(() => {
        if (window.scrollY > 0 && sceneRef.current) sceneRef.current.dataset.intro = "off";
    }), []);

    const { scrollYProgress } = useScroll({ target: sceneRef, offset: ["start start", "end end"] });
    const progress = useSoftProgress(scrollYProgress);

    const wallScale = useTransform(progress, [0.04, SCENE_END], [1, desktop ? 0.42 : 0.54]);
    const heroRadius = useTransform(progress, [0, 0.12], [0, desktop ? 57 : 44]);
    // Once the text is gone the products move to the middle of the tile, where they show in full.
    const stageProgress = useTransform(progress, [0.1, SCENE_END], [0, 1]);
    const stageY = useMotionTemplate`calc(var(--stage-rise) * ${stageProgress})`;
    const stageScale = useTransform(stageProgress, [0, 1], [1, lowScreen ? 0.95 : 1.06]);
    const textOpacity = useTransform(progress, [0.02, 0.3], [1, 0]);
    const textY = useTransform(progress, [0.02, 0.3], [0, -46]);
    const textFilter = useTransform(progress, [0.02, 0.3], ["blur(0px)", "blur(10px)"]);
    // Faded-out links must not take clicks or keyboard focus.
    const textVisibility = useTransform(textOpacity, (opacity) => (opacity === 0 ? "hidden" : "visible"));

    return (
        <Box
            component="section"
            aria-labelledby="hero-heading"
            ref={sceneRef}
            data-intro="on"
            sx={{
                "--wall-gap": { xs: "30px", md: "58px" },
                "--wall-radius": { xs: "44px", md: "57px" },
                ...heroLayout,
                position: "relative",
                height: `calc(100lvh + ${SCENE_SCROLL}px)`,
                minHeight: 640 + SCENE_SCROLL,
                backgroundColor: colors.background,
                // The static version is the black hero alone.
                "@media (prefers-reduced-motion: reduce)": { height: "100lvh", minHeight: 640 },
            }}
        >
            <Box sx={{ position: "sticky", top: 0, height: "100lvh", minHeight: 640, overflow: "clip" }}>
                <Box
                    component={motion.div}
                    style={reduceMotion ? undefined : {
                        opacity: textOpacity,
                        y: textY,
                        filter: textFilter,
                        visibility: textVisibility,
                    }}
                    sx={{
                        position: "absolute",
                        zIndex: 3,
                        top: "var(--text-top)",
                        left: 24,
                        right: 24,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "14px",
                        textAlign: "center",
                    }}
                >
                    <Box
                        component="h1"
                        id="hero-heading"
                        sx={{
                            m: 0,
                            color: "#F5F5F7",
                            fontSize: "var(--title-size)",
                            fontWeight: 600,
                            lineHeight: 1.06,
                            letterSpacing: "-0.035em",
                            textWrap: "balance",
                            ...textEntranceSx(),
                        }}
                    >
                        {t("title")}
                    </Box>
                    <Box
                        component="p"
                        sx={{
                            m: 0,
                            maxWidth: 680,
                            color: "#A1A1A6",
                            fontSize: 20,
                            lineHeight: 1.45,
                            letterSpacing: "-0.012em",
                            ...textEntranceSx(90),
                        }}
                    >
                        {t("description")}
                    </Box>
                    <Box
                        sx={{
                            display: "flex",
                            flexWrap: "wrap",
                            justifyContent: "center",
                            gap: "4px 26px",
                            mt: 1,
                            ...textEntranceSx(180),
                        }}
                    >
                        <PillButton
                            href="#contact"
                            data-analytics-event="contact_cta_click"
                            data-analytics-location="hero"
                        >
                            {t("cta_button_text")}
                        </PillButton>
                        <AnimatedTextLink
                            href="#works"
                            icon={<ChevronIcon />}
                            sx={{
                                gap: "6px",
                                color: "#F5F5F7",
                                fontWeight: 500,
                                letterSpacing: "-0.01em",
                            }}
                        >
                            {t("secondary_button_text")}
                        </AnimatedTextLink>
                    </Box>
                </Box>

                <Box
                    component={motion.div}
                    style={reduceMotion ? undefined : { scale: wallScale }}
                    sx={{ position: "absolute", inset: 0 }}
                >
                    {!reduceMotion && <ProjectWall />}

                    {/* The navbar switches to its light colors while this surface is under it. */}
                    <Box
                        component={motion.div}
                        data-navbar-surface="dark"
                        style={reduceMotion ? undefined : { borderRadius: heroRadius }}
                        sx={{
                            position: "absolute",
                            inset: 0,
                            zIndex: 2,
                            overflow: "clip",
                            backgroundColor: "#000",
                            color: "#F5F5F7",
                        }}
                    >
                        {/* With reduced motion the hero scrolls away at full size, products and all. There
                            the light colors end with this empty part above the products. */}
                        <Box
                            aria-hidden="true"
                            data-navbar-surface="dark-static"
                            sx={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: "calc(var(--stage-bottom) + var(--stage-height))",
                                pointerEvents: "none",
                            }}
                        />
                        <Box
                            component={motion.div}
                            style={reduceMotion ? undefined : { y: stageY, scale: stageScale }}
                            sx={{
                                position: "absolute",
                                left: "calc(50% - var(--stage-width) / 2)",
                                bottom: "var(--stage-bottom)",
                                width: "var(--stage-width)",
                                height: "var(--stage-height)",
                            }}
                        >
                            <HeroStage />
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};

export default WelcomeSection;
