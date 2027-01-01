"use client";

import { Button, type ButtonProps } from "@mui/material";
import type { ReactNode } from "react";
import colors from "@/utils/colors";

export type PillButtonProps = Omit<ButtonProps, "children" | "variant" | "color" | "size" | "startIcon" | "endIcon"> & {
    children: ReactNode;
    variant?: "primary" | "dark" | "light";
    /** Sits after the label and rolls downwards on hover and keyboard focus. */
    icon?: ReactNode;
};

const variantColors = {
    primary: { backgroundColor: colors.primary, color: colors.onPrimary },
    dark: { backgroundColor: colors.header, color: "#FFFFFF" },
    light: { backgroundColor: "#FFFFFF", color: colors.header },
};

const iconRoll = {
    "& .pill-button-icon > :first-of-type": { transform: "translateY(100%)" },
    "& .pill-button-icon > :last-of-type": { transform: "translateY(0)" },
};

export default function PillButton({
    children,
    variant = "primary",
    icon,
    sx = [],
    ...props
}: PillButtonProps) {
    return (
        <Button
            disableRipple
            {...props}
            sx={[
                {
                    flexShrink: 0,
                    minWidth: 0,
                    minHeight: 44,
                    gap: "6px",
                    px: "22px",
                    py: 0,
                    border: 0,
                    borderRadius: 999,
                    boxShadow: "none",
                    fontFamily: "inherit",
                    fontSize: 16,
                    fontWeight: 550,
                    lineHeight: 1.5,
                    letterSpacing: "-0.01em",
                    textTransform: "none",
                    whiteSpace: "nowrap",
                    transition: "background-color 200ms ease, color 200ms ease, transform 120ms ease-out",
                    ...variantColors[variant],
                    // Touch screens keep :hover after a tap, so only real pointers get the green.
                    "&:hover": variantColors[variant],
                    "@media (hover: hover)": { "&:hover": variantColors.primary },
                    "&:active": { transform: "scale(0.97)" },
                    "& .pill-button-icon": {
                        position: "relative",
                        display: "inline-flex",
                        overflow: "hidden",
                    },
                    "& .pill-button-icon > span": {
                        display: "inline-flex",
                        transition: "transform 300ms cubic-bezier(.2,.7,.2,1)",
                    },
                    "& .pill-button-icon > :last-of-type": {
                        position: "absolute",
                        inset: 0,
                        transform: "translateY(-100%)",
                    },
                    "@media (hover: hover) and (prefers-reduced-motion: no-preference)": { "&:hover": iconRoll },
                    "@media (prefers-reduced-motion: no-preference)": { "&.Mui-focusVisible": iconRoll },
                    "@media (prefers-reduced-motion: reduce)": { "&:active": { transform: "none" } },
                },
                ...(Array.isArray(sx) ? sx : [sx]),
            ]}
        >
            {children}
            {icon && (
                <span className="pill-button-icon">
                    <span>{icon}</span>
                    <span aria-hidden="true">{icon}</span>
                </span>
            )}
        </Button>
    );
}
