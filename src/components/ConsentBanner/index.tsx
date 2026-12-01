"use client";

import { Box, Button, Link as MuiLink, Stack, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import CookieOutlinedIcon from "@mui/icons-material/CookieOutlined";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useEffect, useId, useState } from "react";

import { Link } from "@/i18n/routing";
import colors, { semanticColors } from "@/utils/colors";
import {
    OPEN_CONSENT_EVENT,
    readConsent,
    saveConsent,
    type ConsentChoice,
} from "@/utils/consent";

const pillButton = {
    flex: 1,
    minHeight: 44,
    px: 3,
    borderRadius: 999,
    fontWeight: 600,
    textTransform: "none",
    boxShadow: "none",
    transition: "background-color 200ms ease, border-color 200ms ease",
    "&:hover, &:active, &:focus-visible": { boxShadow: "none" },
} as const;

/** Analytics cookie choice. Shown until the visitor decides; reopened from the footer. */
const ConsentBanner = () => {
    const t = useTranslations("consent_banner");
    const reduceMotion = useReducedMotion();
    const titleId = useId();
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const show = () => setOpen(true);
        if (readConsent() === null) show();
        window.addEventListener(OPEN_CONSENT_EVENT, show);
        return () => window.removeEventListener(OPEN_CONSENT_EVENT, show);
    }, []);

    const choose = (choice: ConsentChoice) => {
        saveConsent(choice);
        setOpen(false);
    };

    const offset = reduceMotion ? 0 : 16;

    return (
        <AnimatePresence>
            {open && (
                <Box
                    component={motion.section}
                    key="consent-banner"
                    aria-labelledby={titleId}
                    initial={{ opacity: 0, y: offset }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: offset }}
                    transition={{ duration: reduceMotion ? 0.15 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                    sx={{
                        position: "fixed",
                        zIndex: 1300,
                        left: { xs: 16, sm: 24 },
                        right: { xs: 16, sm: "auto" },
                        bottom: { xs: 16, sm: 24 },
                        maxWidth: { sm: 480 },
                        p: { xs: 2, sm: 2.5 },
                        // Same translucent glass as the fixed navbar, lifted like its mobile menu.
                        backgroundColor: alpha(colors.background, 0.9),
                        backdropFilter: "blur(24px)",
                        WebkitBackdropFilter: "blur(24px)",
                        border: `1px solid ${alpha(colors.border, 0.8)}`,
                        borderRadius: "16px",
                        boxShadow: `0 10px 24px -3px ${alpha(colors.header, 0.12)}`,
                    }}
                >
                    <Stack spacing={2}>
                        <Stack direction="row" spacing={1.75} alignItems="flex-start">
                            <Box
                                aria-hidden="true"
                                sx={{
                                    flexShrink: 0,
                                    display: "grid",
                                    placeItems: "center",
                                    width: 40,
                                    height: 40,
                                    borderRadius: "12px",
                                    backgroundColor: alpha(colors.primary, 0.12),
                                    color: semanticColors.textPrimary,
                                }}
                            >
                                <CookieOutlinedIcon sx={{ fontSize: 22 }} />
                            </Box>
                            <Stack spacing={0.5} sx={{ minWidth: 0 }}>
                                <Typography
                                    id={titleId}
                                    component="p"
                                    sx={{
                                        color: semanticColors.textPrimary,
                                        fontSize: "1rem",
                                        fontWeight: 600,
                                        lineHeight: 1.4,
                                    }}
                                >
                                    {t("label")}
                                </Typography>
                                <Typography
                                    sx={{
                                        color: semanticColors.textMuted,
                                        fontSize: "0.875rem",
                                        lineHeight: 1.55,
                                    }}
                                >
                                    {t.rich("message", {
                                        link: (chunks) => (
                                            <MuiLink
                                                component={Link}
                                                href="/privacy"
                                                sx={{
                                                    color: semanticColors.textPrimary,
                                                    fontWeight: 600,
                                                    textDecorationColor: alpha(colors.header, 0.35),
                                                    textUnderlineOffset: "3px",
                                                    "&:hover": { textDecorationColor: "currentColor" },
                                                }}
                                            >
                                                {chunks}
                                            </MuiLink>
                                        ),
                                    })}
                                </Typography>
                            </Stack>
                        </Stack>
                        <Stack direction="row" spacing={1.25}>
                            <Button
                                onClick={() => choose("denied")}
                                sx={{
                                    ...pillButton,
                                    color: semanticColors.textPrimary,
                                    backgroundColor: alpha(colors.surface, 0.8),
                                    border: `1px solid ${alpha(colors.border, 0.6)}`,
                                    "&:hover": {
                                        boxShadow: "none",
                                        backgroundColor: colors.surface,
                                        borderColor: colors.border,
                                    },
                                }}
                            >
                                {t("reject")}
                            </Button>
                            <Button
                                variant="contained"
                                disableElevation
                                onClick={() => choose("granted")}
                                sx={{
                                    ...pillButton,
                                    color: semanticColors.onActionPrimary,
                                    backgroundColor: semanticColors.actionPrimary,
                                    border: "1px solid transparent",
                                    "&:hover": {
                                        boxShadow: "none",
                                        backgroundColor: alpha(colors.primary, 0.88),
                                    },
                                }}
                            >
                                {t("accept")}
                            </Button>
                        </Stack>
                    </Stack>
                </Box>
            )}
        </AnimatePresence>
    );
};

export default ConsentBanner;
