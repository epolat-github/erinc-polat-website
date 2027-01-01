"use client";

import { Box, keyframes } from "@mui/material";
import Image from "next/image";
import ProjectLink from "@/components/MyWorksSection/ProjectLink";
import { Link } from "@/i18n/routing";
import { homeColors } from "@/utils/homeStyles";
import { entranceSx, textEntranceSx } from "@/utils/reveal";

export interface BandScreen {
    src: string;
    width: number;
    height: number;
}

export interface BandProject {
    slug: string;
    name: string;
    kind: string;
    fact?: string;
    /** Shown beside the title while the column is open. */
    more: string;
    /** Describes the first screen; the others only add to it. */
    alt: string;
    background: string;
    /** `phones`: the second one comes forward in the open column. `windows`: stacked web pages. */
    type: "phones" | "windows";
    screens: BandScreen[];
}

interface ProjectBandProps {
    /** Two or three. */
    projects: BandProject[];
    linkText: string;
    /** The band is on screen when the page loads, so its first screens load at once. */
    first?: boolean;
}

const EASE = "cubic-bezier(.3,.7,.1,1)";

const screensIn = keyframes`from { transform: translateY(var(--rise)); }`;
const bandIn = keyframes`from { opacity: 0; transform: translateY(36px); }`;

/** From this width there is room for a column to open; narrower ones only show the columns. */
const OPENS = "@media (min-width: 1200px) and (hover: hover)";
const motionOk = "@media (prefers-reduced-motion: no-preference)";

const textSx = { m: 0, fontSize: { xs: 15, md: 16 }, lineHeight: 1.5, letterSpacing: "-0.008em" } as const;

/**
 * Projects side by side on one wide colored band. The column under the pointer, or with keyboard
 * focus, opens: it widens, shows the summary and another screen. On phones the band becomes a row of
 * cards to swipe.
 */
const ProjectBand = ({ projects, linkText, first = false }: ProjectBandProps) => {
    const pair = projects.length === 2;
    // Shares of the band. The text keeps the width of a narrow column in every state, so it never
    // wraps anew while the columns move.
    const narrow = pair ? 0.351 : 0.26;
    const open = pair ? 0.649 : 0.48;

    return (
        <Box
            className="band"
            sx={{
                "--band": "min(100vw - 48px, 1680px)",
                "--pad": { xs: "24px", md: "clamp(24px, 2.8vw, 40px)" },
                "--text": {
                    xs: "248px",
                    md: "calc(var(--band) / " + projects.length + " - 2 * var(--pad))",
                    lg: `min(${pair ? 420 : 300}px, calc(var(--band) * ${narrow} - var(--pad) - 12px))`,
                },
                "--phone": { xs: "216px", md: "calc(var(--band) * 0.226)", lg: "min(288px, calc(var(--band) * 0.205))" },
                "--top": pair ? { xs: "220px", md: "232px" } : { xs: "192px", md: "236px", lg: "216px" },
                "--rise": "64px",
                boxSizing: "border-box",
                display: "flex",
                gap: { xs: "12px", md: 0 },
                width: { xs: "100%", md: "var(--band)" },
                height: { xs: 540, md: "min(740px, calc(var(--top) + var(--phone) * 1.84))" },
                mx: "auto",
                px: { xs: 3, md: 0 },
                borderRadius: { md: "28px" },
                overflowX: { xs: "auto", md: "clip" },
                overflowY: { xs: "hidden", md: "clip" },
                scrollSnapType: { xs: "x mandatory", md: "none" },
                scrollPadding: "0 24px",
                scrollbarWidth: "none",
                "&::-webkit-scrollbar": { display: "none" },
                ...entranceSx(`${bandIn} 800ms cubic-bezier(.2,.7,.2,1) backwards`, { opacity: 0 }),
                // On page load the band is there at once and only its screens settle into place.
                "[data-intro='on'] &": { "--rise": "26px", animation: "none !important" },
                [OPENS]: {
                    "&:has(.column:hover) .column:not(:hover), &:not(:has(.column:hover)):has(a:focus-visible) .column:not(:has(a:focus-visible))": {
                        flexGrow: 0.78,
                    },
                    "& .column:hover, &:not(:has(.column:hover)) .column:has(a:focus-visible)": {
                        flexGrow: 1.44,
                        "& .more": { opacity: 1, transitionDelay: "160ms", transitionDuration: "350ms" },
                        "& .phone-front": { transform: "translateX(-104%)" },
                        "& .phone-back": { opacity: 1, transform: "translate(4%, 56px)" },
                        "& .windows": { transform: "translateY(-20px)" },
                    },
                },
            }}
        >
            {projects.map((project, index) => {
                const link = {
                    href: `/projects/${project.slug}`,
                    "data-analytics-event": "project_click",
                    "data-analytics-project": project.slug,
                    "data-analytics-location": "project_list",
                };
                const delay = (first ? 270 : 80) + index * 90;
                const loading = first ? "eager" : "lazy";

                return (
                    <Box
                        component="article"
                        className="column"
                        key={project.slug}
                        sx={{
                            position: "relative",
                            flex: { xs: "0 0 296px", md: "1 1 0" },
                            minWidth: 0,
                            overflow: "hidden",
                            borderRadius: { xs: "24px", md: 0 },
                            scrollSnapAlign: "start",
                            background: project.background,
                            color: homeColors.ink,
                            [motionOk]: { transition: `flex-grow 600ms ${EASE}` },
                        }}
                    >
                        {/* Pointer shortcut; keyboard and screen readers use the text link. */}
                        <Box component="span" sx={{ "& > a": { position: "absolute", inset: 0, zIndex: 3 } }}>
                            <Link {...link} tabIndex={-1} aria-hidden="true" />
                        </Box>

                        <Box
                            sx={{
                                position: "absolute",
                                zIndex: 2,
                                top: { xs: "24px", md: "38px" },
                                left: "var(--pad)",
                                width: "var(--text)",
                                ...textEntranceSx(delay),
                            }}
                        >
                            <Box
                                component="h3"
                                sx={{
                                    m: 0,
                                    fontSize: { xs: 24, lg: 28 },
                                    fontWeight: 600,
                                    lineHeight: 1.16,
                                    letterSpacing: "-0.03em",
                                    textWrap: "balance",
                                }}
                            >
                                {project.name}
                            </Box>
                            <Box component="p" sx={{ ...textSx, mt: "6px", fontSize: { xs: 16, lg: 17 }, lineHeight: 1.4, fontWeight: 500, letterSpacing: "-0.01em" }}>
                                {project.kind}
                            </Box>
                            {project.fact && (
                                <Box component="p" sx={{ ...textSx, color: "#5A5A5F" }}>{project.fact}</Box>
                            )}
                            <ProjectLink {...link}>
                                {linkText}
                                <Box
                                    component="span"
                                    sx={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clipPath: "inset(50%)" }}
                                >
                                    {`: ${project.name}`}
                                </Box>
                            </ProjectLink>
                        </Box>

                        <Box
                            component="p"
                            className="more"
                            sx={{
                                ...textSx,
                                display: "none",
                                position: "absolute",
                                zIndex: 2,
                                top: "42px",
                                left: "calc(var(--pad) + var(--text) + 24px)",
                                width: `min(280px, calc(var(--band) * ${open} - var(--text) - 2 * var(--pad) - 24px))`,
                                color: "#3A3A3D",
                                textWrap: "pretty",
                                opacity: 0,
                                [OPENS]: { display: "block" },
                                [motionOk]: { transition: "opacity 200ms ease" },
                            }}
                        >
                            {project.more}
                        </Box>

                        <Box
                            sx={{
                                position: "absolute",
                                inset: 0,
                                ...entranceSx(`${screensIn} 1000ms cubic-bezier(.2,.7,.2,1) ${first ? index * 60 : delay}ms backwards`, {}),
                            }}
                        >
                            {project.type === "phones" ? project.screens.map((screen, order) => (
                                <Box
                                    key={screen.src}
                                    className={order ? "phone-back" : "phone-front"}
                                    sx={{
                                        position: "absolute",
                                        top: "var(--top)",
                                        left: "50%",
                                        width: "var(--phone)",
                                        transform: order ? "translate(20%, 110px)" : "translateX(-50%)",
                                        opacity: order ? 0 : 1,
                                        display: order ? "none" : "block",
                                        filter: "drop-shadow(0 24px 40px rgba(20, 16, 60, 0.24))",
                                        [OPENS]: { display: "block" },
                                        [motionOk]: { transition: `transform 600ms ${EASE}, opacity 350ms ease` },
                                    }}
                                >
                                    <Image
                                        src={screen.src}
                                        alt={order ? "" : project.alt}
                                        width={screen.width}
                                        height={screen.height}
                                        sizes="460px"
                                        quality={90}
                                        loading={order ? "lazy" : loading}
                                        decoding={first && !order ? "sync" : "async"}
                                        style={{ display: "block", width: "100%", height: "auto" }}
                                    />
                                </Box>
                            )) : (
                                <Box
                                    className="windows"
                                    sx={{
                                        position: "absolute",
                                        top: "var(--top)",
                                        left: 0,
                                        right: 0,
                                        mx: "auto",
                                        width: { xs: "calc(100% - 32px)", md: "calc(100% - 2 * var(--pad))" },
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: { xs: "14px", md: "32px" },
                                        [motionOk]: { transition: `transform 700ms ${EASE}` },
                                    }}
                                >
                                    {project.screens.map((screen, order) => (
                                        <Image
                                            key={screen.src}
                                            src={screen.src}
                                            alt={order ? "" : project.alt}
                                            width={screen.width}
                                            height={screen.height}
                                            sizes={`(max-width: 899.95px) 440px, (max-width: 1199.95px) ${pair ? 70 : 50}vw, ${pair ? 1080 : 960}px`}
                                            quality={90}
                                            loading={loading}
                                            style={{
                                                display: "block",
                                                width: "100%",
                                                height: "auto",
                                                borderRadius: 10,
                                                boxShadow: "0 0 0 1px rgba(0, 0, 0, 0.07), 0 20px 50px rgba(30, 30, 50, 0.16)",
                                            }}
                                        />
                                    ))}
                                </Box>
                            )}
                        </Box>
                    </Box>
                );
            })}
        </Box>
    );
};

export default ProjectBand;
