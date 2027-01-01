import { Box } from "@mui/material";
import type { ReactNode } from "react";
import { Link } from "@/i18n/routing";
import type { Project } from "@/types/project.type";
import { homeColors } from "@/utils/homeStyles";
import ProjectLink from "../ProjectLink";
import ScreensRise from "../ScreensRise";

interface ProjectItemProps {
    project: Project;
    linkText: string;
    /** Takes the full row, with the text in columns below the stage. */
    wide?: boolean;
    /** Stage background. */
    background: string;
    /** Screens on the stage, laid out in a row and cut off by its bottom edge. */
    children: ReactNode;
}

const textSx = {
    m: 0,
    fontSize: 16,
    lineHeight: 1.55,
    letterSpacing: "-0.008em",
    textWrap: "pretty",
} as const;

const ProjectItem = ({ project, linkText, wide = false, background, children }: ProjectItemProps) => {
    const { slug, name, role, highlight, summary } = project;
    const link = {
        href: `/projects/${slug}`,
        "data-analytics-event": "project_click",
        "data-analytics-project": slug,
        "data-analytics-location": "home_works",
    };

    return (
        <Box
            component="article"
            sx={{
                gridColumn: wide ? "1 / -1" : undefined,
                display: "flex",
                flexDirection: "column",
                gap: 3,
                minWidth: 0,
                viewTimeline: "--project block",
            }}
        >
            <Box
                sx={{
                    position: "relative",
                    // The pair shrinks with its column between 900px and 1168px, so the phones still
                    // reach the bottom edge.
                    height: wide
                        ? { xs: 350, md: 520 }
                        : { xs: "min(310px, 80vw)", sm: 350, md: "clamp(390px, 39.4vw, 460px)" },
                    borderRadius: "24px",
                    overflow: "hidden",
                    background,
                    "@media (hover: hover) and (prefers-reduced-motion: no-preference)": {
                        "&:hover .project-screens": { transform: "translateY(-8px)" },
                    },
                }}
            >
                <ScreensRise>
                    <Box
                        className="project-screens"
                        sx={{
                            height: "100%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "flex-start",
                            gap: wide ? { xs: 2, md: "36px" } : { xs: 1.5, sm: 2, md: 3 },
                            "@media (prefers-reduced-motion: no-preference)": {
                                transition: "transform 400ms cubic-bezier(.2,.7,.2,1)",
                            },
                        }}
                    >
                        {children}
                    </Box>
                </ScreensRise>

                {/* Pointer shortcut; keyboard and screen readers use the text link below. */}
                <Box
                    component="span"
                    sx={{ "& > a": { position: "absolute", inset: 0 } }}
                >
                    <Link {...link} tabIndex={-1} aria-hidden="true" />
                </Box>
            </Box>

            <Box
                sx={{
                    display: { xs: "flex", md: wide ? "grid" : "flex" },
                    flexDirection: "column",
                    gridTemplateColumns: "minmax(0, 4fr) minmax(0, 6fr) auto",
                    alignItems: "start",
                    gap: { xs: "10px", md: wide ? "12px 36px" : "10px" },
                }}
            >
                <div>
                    <Box
                        component="h3"
                        sx={{ m: 0, fontSize: 24, fontWeight: 600, lineHeight: 1.25, letterSpacing: "-0.024em" }}
                    >
                        {name}
                    </Box>
                    <Box component="p" sx={{ ...textSx, fontWeight: 500 }}>
                        {[role, highlight].filter(Boolean).join(" · ")}
                    </Box>
                </div>
                <Box component="p" sx={{ ...textSx, color: homeColors.muted }}>
                    {summary}
                </Box>
                {/* Lines the 44px tall link up with the text beside or above it. */}
                <Box sx={{ mt: { xs: "-6px", md: wide ? "-9px" : "-6px" } }}>
                    <ProjectLink {...link}>
                        {linkText}
                        <Box
                            component="span"
                            sx={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clipPath: "inset(50%)" }}
                        >
                            {`: ${name}`}
                        </Box>
                    </ProjectLink>
                </Box>
            </Box>
        </Box>
    );
};

export default ProjectItem;
