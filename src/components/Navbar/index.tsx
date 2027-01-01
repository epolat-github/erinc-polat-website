"use client";

import {
    AppBar,
    Box,
    Button,
    ButtonBase,
    IconButton,
    Stack,
    useScrollTrigger,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { Barlow_Semi_Condensed } from "next/font/google";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import logo from "../../../public/logo.webp";
import logoLight from "../../../public/logo-light.webp";
import { Link, usePathname } from "@/i18n/routing";
import { glideToTop } from "@/utils/scroll";
import { useTranslations } from "next-intl";
import LanguageSelector from "../LanguageSelector";
import colors from "@/utils/colors";
import PillButton from "../PillButton";
import MobileMenu from "./MobileMenu";

const barlowSemiCondensed = Barlow_Semi_Condensed({
    subsets: ["latin", "latin-ext"],
    weight: "600",
    style: "normal",
});

const sectionButtons = [
    {
        titleTranslationKey: "about",
        to: "about",
    },
    {
        titleTranslationKey: "process",
        to: "process",
    },
    {
        titleTranslationKey: "works",
        to: "works",
    },
    {
        titleTranslationKey: "contact",
        to: "contact",
    },
] as const;

// Capsule geometry: 16px top offset + 64px bar keeps the 80px clearance
// that page top paddings are built around.
const BAR_HEIGHT = 64;
const BAR_TOP = 16;
// At rest the capsule has no inner padding and matches the content width of
// the pages' MUI `lg` Container (1200px minus 24px gutters), so the logo and
// CTA line up with the page content.
const EXPANDED_MAX_WIDTH = 1152;
const SCROLLED_MAX_WIDTH = 1080;

const CAPSULE_TRANSITION =
    "max-width 500ms ease, background-color 500ms ease, border-color 500ms ease, box-shadow 500ms ease, padding 500ms ease";
const HIGHLIGHT_TRANSITION =
    "transform 300ms ease, width 300ms ease, opacity 200ms ease";

const reducedMotion = "@media (prefers-reduced-motion: reduce)";

const pressable = {
    transition: "transform 120ms ease-out",
    "&:active": { transform: "scale(0.96)" },
    [reducedMotion]: { "&:active": { transform: "none" } },
};

const MENU_ID = "mobile-navigation-menu";

// Colors over a dark surface (the home page hero).
const LIGHT_TEXT = "rgba(255, 255, 255, 0.78)";
const LIGHT_HIGHLIGHT = "rgba(160, 175, 200, 0.16)";
const LIGHT_HIGHLIGHT_BORDER = "rgba(160, 175, 200, 0.24)";

// Share of the window width a dark surface must cover. The hero is about 0.9 wide when its top
// edge passes the bar and at most 0.54 as a tile.
const MIN_SURFACE_SPAN = 0.75;

/**
 * True while an element marked `data-navbar-surface="dark"` is behind the bar. Only the home page
 * has one, and it is there on load, so the server already renders the light colors.
 *
 * The hero shrinks to a small tile while its scene is pinned, and that tile later scrolls past
 * behind the bar with white page on both sides. So the surface only counts while it still spans
 * the page; otherwise the bar would turn light a second time.
 */
const useOverDarkSurface = (pathname: string) => {
    const mayBeDark = pathname === "/";
    const [overDark, setOverDark] = useState(true);

    useEffect(() => {
        if (!mayBeDark) return;
        let observer: IntersectionObserver | undefined;

        // Observes a 1px line through the middle of the bar; the surface also moves by transforms.
        const observe = () => {
            observer?.disconnect();
            const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const surface = document.querySelector<HTMLElement>(
                `[data-navbar-surface='${still ? "dark-static" : "dark"}']`,
            );
            if (!surface) return;
            const line = BAR_TOP + BAR_HEIGHT / 2;
            observer = new IntersectionObserver(
                (entries) => {
                    const { isIntersecting, boundingClientRect } = entries[entries.length - 1];
                    setOverDark(isIntersecting
                        && boundingClientRect.width > window.innerWidth * MIN_SURFACE_SPAN);
                },
                {
                    rootMargin: `-${line}px 0px -${Math.max(window.innerHeight - line - 1, 0)}px 0px`,
                    // The second step is the 1px line's share of the surface at the minimum span. It
                    // reports jumps between the large hero and the tile that never leave the line.
                    threshold: [0, Math.min(1 / (surface.offsetHeight * MIN_SURFACE_SPAN), 1)],
                },
            );
            observer.observe(surface);
        };

        observe();
        window.addEventListener("resize", observe);
        return () => {
            observer?.disconnect();
            window.removeEventListener("resize", observe);
            setOverDark(true);
        };
    }, [mayBeDark]);

    return mayBeDark && overDark;
};

const Navbar = () => {
    const t = useTranslations("navbar");
    const pathname = usePathname();
    const pageScrolled = useScrollTrigger({
        disableHysteresis: true,
        threshold: 48,
    });
    const light = useOverDarkSurface(pathname);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const closeMenu = useCallback(() => setIsMenuOpen(false), []);
    // Over the dark hero and the mobile menu the bar stays open; otherwise it becomes the capsule.
    const isScrolled = pageScrolled && !light && !isMenuOpen;

    const highlightRef = useRef<HTMLSpanElement>(null);

    // Slides the shared highlight under the hovered or focused link. When it is
    // hidden, it jumps to the link first and then fades in, so it never sweeps
    // in from the left edge.
    const moveHighlight = useCallback((target: HTMLElement) => {
        const highlight = highlightRef.current;
        if (!highlight) return;

        const wasHidden = highlight.style.opacity !== "1";
        if (wasHidden) {
            highlight.style.transition = "none";
        }
        highlight.style.width = `${target.offsetWidth}px`;
        highlight.style.transform = `translateX(${target.offsetLeft}px)`;
        if (wasHidden) {
            void highlight.offsetWidth;
            highlight.style.transition = "";
        }
        highlight.style.opacity = "1";
    }, []);

    const hideHighlight = useCallback(() => {
        if (highlightRef.current) {
            highlightRef.current.style.opacity = "0";
        }
    }, []);

    const onHomeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
        if (pathname === "/" && event.button === 0 && !event.metaKey
            && !event.ctrlKey && !event.shiftKey && !event.altKey) {
            event.preventDefault();
            glideToTop();
        }
    };

    const contactButton = (
        <PillButton
            variant={light ? "light" : "dark"}
            LinkComponent={Link}
            href="/#contact"
            data-analytics-event="contact_cta_click"
            data-analytics-location="navbar_cta"
            icon={<ArrowDownwardIcon sx={{ fontSize: 16 }} />}
            sx={{
                minHeight: { xs: 44, md: 38 },
                px: { xs: "14px", md: "18px" },
                fontFamily: barlowSemiCondensed.style.fontFamily,
                fontSize: { xs: 13, md: 14 },
                fontWeight: 600,
                letterSpacing: "0.02em",
                // Keeps the button off the logo on the narrowest phones.
                "@media (max-width: 359.95px)": { "& .pill-button-icon": { display: "none" } },
            }}
        >
            {t("cta_button_text")}
        </PillButton>
    );

    const homeLink = (logoWidth: number, logoHeight: number) => (
        <ButtonBase
            component={Link}
            href="/"
            onClick={onHomeClick}
            aria-label={t("home")}
            disableRipple
            sx={{
                flexShrink: 0,
                minWidth: 44,
                minHeight: 44,
                position: "relative",
                "& img": {
                    transition: "opacity 300ms ease",
                    [reducedMotion]: { transition: "none" },
                },
            }}
        >
            <Image
                src={logo}
                alt=""
                width={logoWidth * 2}
                height={logoHeight * 2}
                quality={90}
                style={{ width: logoWidth, height: logoHeight, opacity: light ? 0 : 1 }}
            />
            {pathname === "/" && (
                <Image
                    src={logoLight}
                    alt=""
                    width={logoWidth * 2}
                    height={logoHeight * 2}
                    quality={90}
                    loading="eager"
                    style={{
                        position: "absolute",
                        width: logoWidth,
                        height: logoHeight,
                        opacity: light ? 1 : 0,
                    }}
                />
            )}
        </ButtonBase>
    );

    return (
        <>
            <AppBar
                component={motion.header}
                initial={{
                    y: "-10%",
                    opacity: 0,
                }}
                animate={{
                    y: 0,
                    opacity: 1,
                }}
                transition={{
                    duration: 0.7,
                    ease: "easeOut",
                }}
                position="fixed"
                color="transparent"
                elevation={0}
                sx={{
                    top: BAR_TOP,
                    alignItems: "center",
                    px: { xs: 2, sm: 3 },
                    backgroundColor: "transparent",
                    boxShadow: "none",
                    // The wrapper spans the page; only the capsule takes clicks.
                    pointerEvents: "none",
                }}
            >
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    // The logo and the contact button stay usable above the open menu.
                    onClick={(event) => {
                        if (isMenuOpen && (event.target as Element).closest("a")) closeMenu();
                    }}
                    sx={{
                        pointerEvents: "auto",
                        width: "100%",
                        maxWidth: {
                            xs: "100%",
                            md: isScrolled ? SCROLLED_MAX_WIDTH : EXPANDED_MAX_WIDTH,
                        },
                        height: BAR_HEIGHT,
                        pl: isScrolled ? { xs: 1.5, md: 2.5 } : 0,
                        pr: isScrolled ? { xs: 1, md: 1.5 } : 0,
                        borderRadius: "16px",
                        border: "1px solid",
                        borderColor: isScrolled
                            ? alpha(colors.border, 0.7)
                            : "transparent",
                        backgroundColor: isScrolled
                            ? alpha(colors.background, 0.72)
                            : "transparent",
                        backdropFilter: isScrolled
                            ? "blur(24px) saturate(1.4)"
                            : "none",
                        WebkitBackdropFilter: isScrolled
                            ? "blur(24px) saturate(1.4)"
                            : "none",
                        boxShadow: isScrolled
                            ? `0 8px 32px ${alpha(colors.header, 0.08)}`
                            : "none",
                        transition: CAPSULE_TRANSITION,
                        [reducedMotion]: { transition: "none" },
                    }}
                >
                    {/* DESKTOP */}
                    <Stack
                        direction="row"
                        alignItems="center"
                        sx={{ display: { xs: "none", md: "flex" } }}
                    >
                        {homeLink(125, 45)}
                        <Box
                            component="span"
                            aria-hidden
                            sx={{
                                mx: 2,
                                color: light ? "rgba(255, 255, 255, 0.36)" : alpha(colors.header, 0.35),
                                fontSize: 22,
                                fontWeight: 300,
                                userSelect: "none",
                            }}
                        >
                            /
                        </Box>
                        <Stack
                            component="nav"
                            direction="row"
                            alignItems="center"
                            onMouseLeave={hideHighlight}
                            onBlur={(event) => {
                                if (!event.currentTarget.contains(event.relatedTarget)) {
                                    hideHighlight();
                                }
                            }}
                            sx={{ position: "relative", gap: 0.5 }}
                        >
                            <Box
                                component="span"
                                ref={highlightRef}
                                aria-hidden
                                sx={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    height: "100%",
                                    borderRadius: "12px",
                                    backgroundColor: light ? LIGHT_HIGHLIGHT : colors.surface,
                                    border: `1px solid ${light ? LIGHT_HIGHLIGHT_BORDER : alpha(colors.border, 0.6)}`,
                                    opacity: 0,
                                    pointerEvents: "none",
                                    transition: HIGHLIGHT_TRANSITION,
                                    [reducedMotion]: { transition: "opacity 150ms ease" },
                                }}
                            />
                            {sectionButtons.map((sectionButton) => (
                                <Button
                                    LinkComponent={Link}
                                    key={sectionButton.titleTranslationKey}
                                    href={`/#${sectionButton.to}`}
                                    data-analytics-event={sectionButton.to === "contact" ? "contact_cta_click" : undefined}
                                    data-analytics-location="navbar_desktop_menu"
                                    disableRipple
                                    onMouseEnter={(event) => moveHighlight(event.currentTarget)}
                                    onFocus={(event) => moveHighlight(event.currentTarget)}
                                    sx={{
                                        position: "relative",
                                        zIndex: 1,
                                        minWidth: 0,
                                        minHeight: 36,
                                        px: 1.5,
                                        py: 0.75,
                                        borderRadius: "12px",
                                        textTransform: "none",
                                        fontFamily:
                                            barlowSemiCondensed.style.fontFamily,
                                        color: light ? LIGHT_TEXT : colors.gray,
                                        fontSize: 14,
                                        fontWeight: 600,
                                        letterSpacing: "0.04em",
                                        lineHeight: 1.5,
                                        whiteSpace: "nowrap",
                                        ...pressable,
                                        transition:
                                            "color 150ms ease, transform 120ms ease-out",
                                        "&:hover": {
                                            color: colors.primaryText,
                                            backgroundColor: "transparent",
                                        },
                                        "&.Mui-focusVisible": {
                                            outline: `3px solid ${colors.primaryText}`,
                                            outlineOffset: 2,
                                        },
                                    }}
                                >
                                    {t(sectionButton.titleTranslationKey)}
                                </Button>
                            ))}
                        </Stack>
                    </Stack>

                    <Stack
                        direction="row"
                        alignItems="center"
                        gap={1.5}
                        sx={{ display: { xs: "none", md: "flex" } }}
                    >
                        <LanguageSelector light={light} />
                        {contactButton}
                    </Stack>

                    {/* MOBILE */}
                    <Stack
                        sx={{
                            display: {
                                xs: "flex",
                                md: "none",
                            },
                            flex: 1,
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        {homeLink(75, 25)}
                        <Stack direction="row" alignItems="center" gap={1}>
                            {contactButton}
                            <IconButton
                                onClick={() => setIsMenuOpen((open) => !open)}
                                disableRipple
                                aria-label={t(isMenuOpen ? "close_menu" : "open_menu")}
                                aria-controls={MENU_ID}
                                aria-expanded={isMenuOpen}
                                sx={{
                                    width: 44,
                                    height: 44,
                                    // The lines end where the page content does.
                                    mr: isScrolled ? 0 : "-12px",
                                    p: 0,
                                    color: light ? "#FFFFFF" : colors.header,
                                    ...pressable,
                                    transition: "margin 500ms ease, transform 120ms ease-out",
                                    "&:hover": { backgroundColor: "transparent" },
                                    // Two lines that turn into an X.
                                    "& > span": {
                                        position: "absolute",
                                        left: 12,
                                        top: "calc(50% - 1px)",
                                        width: 20,
                                        height: "2px",
                                        borderRadius: "1px",
                                        backgroundColor: "currentColor",
                                        transition: "transform 380ms cubic-bezier(.2,.7,.2,1), background-color 300ms ease",
                                        [reducedMotion]: { transition: "none" },
                                    },
                                    "& > span:first-of-type": {
                                        transform: isMenuOpen ? "rotate(45deg)" : "translateY(-4px)",
                                    },
                                    "& > span:last-of-type": {
                                        transform: isMenuOpen ? "rotate(-45deg)" : "translateY(4px)",
                                    },
                                }}
                            >
                                <span />
                                <span />
                            </IconButton>
                        </Stack>
                    </Stack>
                </Stack>
            </AppBar>
            <MobileMenu id={MENU_ID} open={isMenuOpen} dark={light} links={sectionButtons} onClose={closeMenu} />
        </>
    );
};

export default Navbar;
