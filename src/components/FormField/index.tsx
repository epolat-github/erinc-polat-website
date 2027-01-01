"use client";

import { Box, useMediaQuery } from "@mui/material";
import { AnimatePresence, motion } from "framer-motion";
import type { InputHTMLAttributes } from "react";

export interface FormFieldProps
    extends Pick<
        InputHTMLAttributes<HTMLInputElement>,
        "type" | "autoComplete" | "inputMode" | "placeholder" | "required"
    > {
    /** Also the control's `id`. */
    name: string;
    label: string;
    error?: string;
    /** Renders a textarea that starts with this many rows and grows with its text. */
    rows?: number;
    onChange?: () => void;
}

// MUI's default red is too dark on the panel.
const ERROR_COLOR = "#FFB4AB";

const LINE_HEIGHT = 24;
const PADDING_Y = 10;
const TEXTAREA_PADDING_TOP = 4;

/** Height of a textarea with this many lines, including its bottom line. */
const textareaHeight = (lines: number) => lines * LINE_HEIGHT + TEXTAREA_PADDING_TOP + PADDING_Y + 1;

/** Shared with the form's other group labels. */
export const fieldLabelSx = {
    color: "#D6D5E2",
    fontSize: 13,
    fontWeight: 450,
    lineHeight: "16px",
} as const;

/** Labelled text input or textarea for dark surfaces, drawn as a line to write on. */
export default function FormField({ name, label, error, rows, ...props }: FormFieldProps) {
    const errorId = `${name}-error`;
    const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
    const errorTransition = { duration: reduceMotion ? 0 : 0.32, ease: [0.2, 0.7, 0.2, 1] as const };
    // At 50% the line keeps at least 3:1 on the brightest parts of the contact art.
    const lineColor = error ? ERROR_COLOR : "rgba(255,255,255,.5)";
    const focusColor = error ? ERROR_COLOR : "#FFFFFF";

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                minWidth: 0,
                // In a taller column the message takes the spare height, so errors and growth use that up first.
                flexGrow: rows ? 1 : undefined,
                "&:focus-within > label": { color: "#FFFFFF" },
            }}
        >
            <Box component="label" htmlFor={name} sx={{ ...fieldLabelSx, alignSelf: "flex-start" }}>
                {label}
            </Box>
            <Box
                component={rows ? "textarea" : "input"}
                {...props}
                {...(rows && { rows })}
                id={name}
                name={name}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                sx={{
                    display: "block",
                    boxSizing: "border-box",
                    width: "100%",
                    m: 0,
                    px: 0,
                    py: `${PADDING_Y}px`,
                    border: 0,
                    borderBottom: `1px solid ${lineColor}`,
                    borderRadius: 0,
                    backgroundColor: "transparent",
                    color: "#FFFFFF",
                    colorScheme: "dark",
                    fontFamily: "inherit",
                    fontSize: 16,
                    lineHeight: `${LINE_HEIGHT}px`,
                    letterSpacing: "-0.01em",
                    // Keeps the label clear of the fixed navbar when focus scrolls the field into view.
                    scrollMarginTop: "130px",
                    transition: "border-color 150ms ease, box-shadow 150ms ease",
                    ...(rows && {
                        flexGrow: 1,
                        // Part of the top padding becomes margin, so scrolled text stays clear of the label.
                        mt: `${PADDING_Y - TEXTAREA_PADDING_TOP}px`,
                        pt: `${TEXTAREA_PADDING_TOP}px`,
                        minHeight: textareaHeight(rows),
                        maxHeight: textareaHeight(12),
                        resize: "vertical",
                        // Grows with the text; browsers without it keep the drag handle.
                        "@supports (field-sizing: content)": { fieldSizing: "content", resize: "none" },
                    }),
                    "&::placeholder": { color: "#C3C2D2", opacity: 1 },
                    "@media (hover: hover)": {
                        "&:hover:not(:focus)": { borderBottomColor: error ? ERROR_COLOR : "rgba(255,255,255,.8)" },
                    },
                    // The line turns white and twice as thick. The outline only shows in forced colors.
                    "&:focus-visible": {
                        borderBottomColor: focusColor,
                        boxShadow: `0 1px 0 ${focusColor}`,
                        outline: "2px solid transparent",
                    },
                    // Browsers force their own background on autofilled fields; clipping it to the glyphs hides it behind the text.
                    "&:autofill": {
                        backgroundClip: "text",
                        WebkitTextFillColor: "#FFFFFF",
                        caretColor: "#FFFFFF",
                    },
                }}
            />
            {/* Opens its own height, so what is below glides down, while the text drops out of the line. */}
            <AnimatePresence initial={false}>
                {error && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={errorTransition}
                        style={{ flexShrink: 0, overflow: "hidden" }}
                    >
                        <Box
                            component={motion.p}
                            id={errorId}
                            initial={{ y: -10 }}
                            animate={{ y: 0 }}
                            exit={{ y: -10 }}
                            transition={errorTransition}
                            sx={{ m: 0, pt: "8px", color: ERROR_COLOR, fontSize: 13, lineHeight: "18px" }}
                        >
                            {error}
                        </Box>
                    </motion.div>
                )}
            </AnimatePresence>
        </Box>
    );
}
