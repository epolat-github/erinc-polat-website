"use client";

import { Box, useMediaQuery } from "@mui/material";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { Link, routing, usePathname } from "@/i18n/routing";
import colors from "@/utils/colors";
import { homeColors } from "@/utils/homeStyles";

interface MobileMenuProps {
    id: string;
    open: boolean;
    /** Over the black hero the sheet is black too. */
    dark: boolean;
    links: readonly { titleTranslationKey: "about" | "process" | "works" | "contact"; to: string }[];
    onClose: () => void;
}

const languageNames: Record<string, string> = { tr: "Türkçe", en: "English" };

const EASE = [0.2, 0.7, 0.2, 1] as const;

const sheet: Variants = {
    closed: { clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.38, ease: [0.4, 0, 0.2, 1] } },
    open: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.5, ease: EASE } },
};

// The same entrance as the headings of the pages, one line after the other.
const line: Variants = {
    closed: { opacity: 0, y: 24, filter: "blur(10px)", transition: { duration: 0.16 } },
    open: (order: number) => ({
        opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: EASE, delay: 0.12 + order * 0.06 },
    }),
};

const focusSx = {
    "&:focus-visible": { outline: `3px solid ${colors.primaryText}`, outlineOffset: 4, borderRadius: "4px" },
} as const;

/**
 * Full-screen menu below 900px. It lies under the bar, whose trigger also closes it. While it is
 * open the page behind it does not scroll and takes no focus.
 */
const MobileMenu = ({ id, open, dark, links, onClose }: MobileMenuProps) => {
    const t = useTranslations("navbar");
    const tLanguage = useTranslations("accessibility");
    const locale = useLocale();
    const pathname = usePathname();
    const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
    const closeRef = useRef(onClose);
    useEffect(() => { closeRef.current = onClose; });

    useEffect(() => {
        if (!open) return;
        const close = () => closeRef.current();
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            close();
            document.querySelector<HTMLElement>(`[aria-controls="${id}"]`)?.focus();
        };
        // Turning the phone or widening the window brings the full bar back.
        const wide = window.matchMedia("(min-width: 900px)");
        const behind = document.querySelectorAll<HTMLElement>("main, footer");
        behind.forEach((element) => { element.inert = true; });
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", onKeyDown);
        wide.addEventListener("change", close);
        return () => {
            behind.forEach((element) => { element.inert = false; });
            document.body.style.overflow = "";
            document.removeEventListener("keydown", onKeyDown);
            wide.removeEventListener("change", close);
        };
    }, [open, id]);

    const motionLine = (order: number) => (reduceMotion ? {} : { variants: line, custom: order });
    const muted = dark ? "rgba(255, 255, 255, 0.6)" : homeColors.muted;

    return (
        <AnimatePresence>
            {open && (
                <Box
                    component={motion.div}
                    id={id}
                    initial={reduceMotion ? false : "closed"}
                    animate="open"
                    exit={reduceMotion ? undefined : "closed"}
                    variants={reduceMotion ? undefined : sheet}
                    sx={{
                        position: "fixed",
                        // Just below the bar (1100).
                        zIndex: 1099,
                        inset: 0,
                        display: { xs: "flex", md: "none" },
                        flexDirection: "column",
                        justifyContent: "space-between",
                        gap: 5,
                        // In line with the logo.
                        px: { xs: 2, sm: 3 },
                        pt: "116px",
                        pb: "max(28px, env(safe-area-inset-bottom))",
                        overflowY: "auto",
                        overscrollBehavior: "contain",
                        backgroundColor: dark ? "#000000" : "#FFFFFF",
                        color: dark ? "#F5F5F7" : homeColors.ink,
                    }}
                >
                    <Box component="nav" aria-label={t("menu")}>
                        <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none" }}>
                            {links.map(({ titleTranslationKey, to }, order) => (
                                <motion.li key={to} {...motionLine(order)}>
                                    <Box
                                        component={Link}
                                        href={`/#${to}`}
                                        onClick={onClose}
                                        data-analytics-event={to === "contact" ? "contact_cta_click" : undefined}
                                        data-analytics-location="navbar_mobile_menu"
                                        sx={{
                                            display: "block",
                                            py: "11px",
                                            color: "inherit",
                                            fontSize: "clamp(34px, 10.4vw, 48px)",
                                            fontWeight: 600,
                                            lineHeight: 1.15,
                                            letterSpacing: "-0.035em",
                                            textDecoration: "none",
                                            transition: "opacity 150ms ease",
                                            "&:active": { opacity: 0.5 },
                                            ...focusSx,
                                        }}
                                    >
                                        {t(titleTranslationKey)}
                                    </Box>
                                </motion.li>
                            ))}
                        </Box>
                    </Box>

                    <motion.div {...motionLine(links.length)}>
                        <Box
                            sx={{
                                display: "flex",
                                gap: 3,
                                pt: 1.5,
                                borderTop: `1px solid ${dark ? "rgba(255, 255, 255, 0.18)" : "rgba(0, 0, 0, 0.12)"}`,
                                fontSize: 17,
                                fontWeight: 500,
                                letterSpacing: "-0.01em",
                                "& > *": { display: "inline-flex", alignItems: "center", minHeight: 44 },
                            }}
                        >
                            {routing.locales.map((language) => (language === locale ? (
                                <Box component="span" key={language} aria-current="true">{languageNames[language]}</Box>
                            ) : (
                                <Box
                                    component={Link}
                                    key={language}
                                    href={pathname}
                                    locale={language}
                                    hrefLang={language}
                                    lang={language}
                                    replace
                                    onClick={onClose}
                                    aria-label={`${languageNames[language]}: ${tLanguage(language === "tr" ? "switch_to_turkish" : "switch_to_english")}`}
                                    sx={{ color: muted, textDecoration: "none", ...focusSx }}
                                >
                                    {languageNames[language]}
                                </Box>
                            )))}
                        </Box>
                    </motion.div>
                </Box>
            )}
        </AnimatePresence>
    );
};

export default MobileMenu;
