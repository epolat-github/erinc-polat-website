"use client";

import { ButtonBase, type ButtonBaseProps } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";

interface SoundButtonProps {
    /** Visible text of the pill. */
    text: string;
    ariaLabel: string;
    /** Pill with text while false, round icon button once true. */
    collapsed: boolean;
    /** Crossed-out speaker instead of sound waves. */
    crossed: boolean;
    onClick: () => void;
    sx?: ButtonBaseProps["sx"];
}

// Both shapes of each stroke share one command structure, so `d` can be interpolated:
// the two sound waves straighten and swing into the two strokes of the cross.
const strokes = [
    { wave: "M 15.5 9 Q 18 12 15.5 15", cross: "M 16 9.5 Q 18.5 12 21 14.5" },
    { wave: "M 18 6 Q 23.5 12 18 18", cross: "M 21 9.5 Q 18.5 12 16 14.5" },
];

/** Labeled pill that morphs into a round mute toggle; the speaker itself never moves. */
const SoundButton: React.FC<SoundButtonProps> = ({ text, ariaLabel, collapsed, crossed, onClick, sx }) => {
    const reducedMotion = useReducedMotion();
    const pillTransition = reducedMotion ? { duration: 0 } : { duration: 0.5, ease: [0.2, 0, 0, 1] as const };
    const iconTransition = reducedMotion ? { duration: 0 } : { duration: 0.32, ease: [0.2, 0, 0, 1] as const };

    return (
        <ButtonBase
            onClick={onClick}
            aria-label={ariaLabel}
            sx={[
                {
                    height: { xs: 40, md: 44 },
                    // Centers the 24px icon in the round state (1px border included).
                    px: { xs: "7px", md: "9px" },
                    justifyContent: "flex-start",
                    borderRadius: "999px",
                    fontSize: { xs: 13, sm: 15 },
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                },
                ...(Array.isArray(sx) ? sx : [sx]),
            ]}
        >
            <svg width={24} height={24} viewBox="0 0 24 24" aria-hidden style={{ flexShrink: 0 }}>
                <path
                    fill="currentColor"
                    d="M3 10v4c0 .55.45 1 1 1h3l3.29 3.29c.63.63 1.71.18 1.71-.71V6.41c0-.89-1.08-1.34-1.71-.71L7 9H4c-.55 0-1 .45-1 1z"
                />
                {strokes.map(({ wave, cross }) => (
                    <motion.path
                        key={wave}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        initial={false}
                        animate={{ d: crossed ? cross : wave }}
                        transition={iconTransition}
                    />
                ))}
            </svg>
            <motion.span
                aria-hidden
                initial={false}
                animate={{ width: collapsed ? 0 : "auto", opacity: collapsed ? 0 : 1 }}
                transition={{ ...pillTransition, opacity: { ...pillTransition, duration: reducedMotion ? 0 : 0.2 } }}
                style={{ display: "block", overflow: "hidden" }}
            >
                <span style={{ display: "block", padding: "0 8px" }}>{text}</span>
            </motion.span>
        </ButtonBase>
    );
};

export default SoundButton;
