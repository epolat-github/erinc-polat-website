"use client";

import { Box, ButtonBase, keyframes } from "@mui/material";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type ReactNode } from "react";

import colors from "@/utils/colors";
import { homeColors } from "@/utils/homeStyles";
import DesignScene from "./DesignScene";
import DevelopmentScene from "./DevelopmentScene";
import ImprovementScene from "./ImprovementScene";
import { compact } from "./stageStyles";

const steps = ["design", "development", "improvement"] as const;

const STEP_SECONDS = 6;
const FADE = "0.28s ease";

const fill = keyframes`
    from { transform: scaleX(0); }
    to { transform: scaleX(1); }
`;

const sceneBackgrounds = [
    "radial-gradient(70% 110% at 50% 100%, #B9AAFF, #E9E4FF 72%)",
    "radial-gradient(70% 110% at 60% 100%, #8FD8D3, #DDF3F1 72%)",
    "#07060D",
];

interface SceneProps {
    index: number;
    active: boolean;
    playing: boolean;
    /** One description for a scene made of pictures. Leave it out when the scene has its own text. */
    label?: string;
    children: ReactNode;
}

const Scene = ({ index, active, playing, label, children }: SceneProps) => (
    <Box
        {...(label && { role: "img", "aria-label": label })}
        data-playing={active && playing ? "" : undefined}
        sx={{
            position: "absolute",
            inset: 0,
            borderRadius: "inherit",
            background: sceneBackgrounds[index],
            // The new scene fades in over the old one, which leaves once it is covered.
            ...(active
                ? { zIndex: 1, transition: `opacity ${FADE}, scale 0.45s cubic-bezier(.2,.7,.2,1)` }
                : {
                    opacity: 0,
                    visibility: "hidden",
                    scale: "1.04",
                    // Out of the clipped stage, so its video counts as off screen and pauses.
                    translate: "0 120%",
                    transition: "opacity 0s 0.28s, visibility 0s 0.28s, scale 0s 0.28s, translate 0s 0.28s",
                }),
            "@media (prefers-reduced-motion: reduce)": { scale: "none", transition: "none" },
        }}
    >
        {children}
    </Box>
);

/**
 * The three process steps as one stage that advances by itself. The progress bar is the timer: the
 * next step opens when its animation ends, so whatever pauses the bar pauses the sequence.
 * Keyboard focus pauses it in CSS, leaving the screen or the tab in the effect below; the pointer
 * does not. With reduced motion there is no animation, so steps change only when chosen.
 */
const ProcessStage = () => {
    const t = useTranslations("process_section");
    const stageRef = useRef<HTMLDivElement>(null);
    const barRef = useRef<HTMLSpanElement>(null);
    const [step, setStep] = useState(0);
    // Changes on every selection, so choosing the open step also restarts its bar.
    const [run, setRun] = useState(0);
    const [started, setStarted] = useState(false);
    const [onScreen, setOnScreen] = useState(false);
    const [reached, setReached] = useState(false);

    const select = (index: number) => {
        setStep(index);
        setRun((value) => value + 1);
    };
    const restart = () => setRun((value) => value + 1);

    useEffect(() => {
        const stage = stageRef.current;
        if (!stage) return;
        const observer = new IntersectionObserver(([entry]) => {
            const visible = entry.intersectionRatio >= 0.3;
            setStarted(true);
            setOnScreen(visible);
            if (visible) setReached(true);
        }, { threshold: [0, 0.3] });
        observer.observe(stage);

        // A hidden tab keeps the animation clock running without painting, so put the bar back.
        let heldAt: CSSNumberish | null = null;
        const syncTab = () => {
            const animation = barRef.current?.getAnimations()[0];
            if (!animation) return;
            if (document.hidden) heldAt = animation.currentTime;
            else if (heldAt !== null) animation.currentTime = heldAt;
        };
        document.addEventListener("visibilitychange", syncTab);

        return () => {
            observer.disconnect();
            document.removeEventListener("visibilitychange", syncTab);
        };
    }, []);

    return (
        <Box
            style={{ "--play": onScreen ? "running" : "paused" } as React.CSSProperties}
            sx={{
                mt: { xs: "28px", md: "48px" },
                "& .process-bar": { animationPlayState: "var(--play)" },
                "&:has(:focus-visible) .process-bar": { animationPlayState: "paused" },
            }}
        >
            <Box
                ref={stageRef}
                // Swiping through the cards is reading, so the step starts over after each touch.
                onTouchStart={restart}
                onTouchEnd={restart}
                sx={{
                    position: "relative",
                    containerType: "inline-size",
                    height: { xs: 340, md: 456 },
                    borderRadius: { xs: "24px", md: "32px" },
                    overflow: "hidden",
                    "& > *": {
                        "--k": "min(1px, 100cqw / 1120)",
                        "--u": "calc(var(--k) * 0.86)",
                        [compact]: { "--u": "min(0.6px, 100cqw / 584)" },
                    },
                }}
            >
                <Scene index={0} active={step === 0} playing={started} label={t("design_alt")}>
                    <DesignScene />
                </Scene>
                <Scene index={1} active={step === 1} playing={started} label={t("development_alt")}>
                    {(reached || step === 1) && <DevelopmentScene />}
                </Scene>
                <Scene index={2} active={step === 2} playing={started}>
                    <ImprovementScene showMedia={reached || step === 2} />
                </Scene>
            </Box>

            <Box
                role="group"
                aria-label={t("steps_label")}
                sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(3, minmax(0, 1fr))" },
                    gap: { xs: "14px", md: "28px" },
                    mt: { xs: "20px", md: "24px" },
                }}
            >
                {steps.map((name, index) => {
                    const active = step === index;
                    return (
                        <ButtonBase
                            key={name}
                            disableRipple
                            aria-pressed={active}
                            aria-labelledby={`process-${name}-title`}
                            aria-describedby={`process-${name}-description`}
                            onClick={() => select(index)}
                            sx={{
                                flexDirection: "column",
                                alignItems: "stretch",
                                justifyContent: "flex-start",
                                gap: "6px",
                                borderRadius: "8px",
                                fontFamily: "inherit",
                                textAlign: "left",
                                color: active ? homeColors.ink : homeColors.muted,
                                transition: "color 0.2s",
                                "@media (hover: hover)": { "&:hover": { color: homeColors.ink } },
                                "&.Mui-focusVisible": {
                                    outline: `3px solid ${colors.primaryText}`,
                                    outlineOffset: "6px",
                                },
                            }}
                        >
                            <Box
                                component="span"
                                sx={{
                                    display: "block",
                                    height: 3,
                                    mb: { xs: "5px", md: "10px" },
                                    borderRadius: "3px",
                                    overflow: "hidden",
                                    backgroundColor: "#DCDCE2",
                                }}
                            >
                                {active && (
                                    <Box
                                        key={run}
                                        ref={barRef}
                                        component="span"
                                        className="process-bar"
                                        onAnimationEnd={() => select((index + 1) % steps.length)}
                                        sx={{
                                            display: "block",
                                            height: "100%",
                                            backgroundColor: homeColors.ink,
                                            transformOrigin: "0 0",
                                            "@media (prefers-reduced-motion: no-preference)": {
                                                animationName: `${fill}`,
                                                animationDuration: `${STEP_SECONDS}s`,
                                                animationTimingFunction: "linear",
                                                animationFillMode: "both",
                                            },
                                        }}
                                    />
                                )}
                            </Box>
                            <Box
                                component="span"
                                id={`process-${name}-title`}
                                sx={{ fontSize: 21, fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.022em" }}
                            >
                                {t(`${name}_title`)}
                            </Box>
                            <Box
                                component="span"
                                id={`process-${name}-description`}
                                sx={{
                                    fontSize: { xs: 14, md: 15 },
                                    lineHeight: 1.5,
                                    letterSpacing: "-0.008em",
                                    color: active ? "#424245" : homeColors.muted,
                                    textWrap: "pretty",
                                }}
                            >
                                {t(`${name}_description`)}
                            </Box>
                        </ButtonBase>
                    );
                })}
            </Box>
        </Box>
    );
};

export default ProcessStage;
