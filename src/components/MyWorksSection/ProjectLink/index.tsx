"use client";

import AnimatedTextLink, { type AnimatedTextLinkProps } from "@/components/AnimatedTextLink";
import ChevronIcon from "@/components/ChevronIcon";
import { Link } from "@/i18n/routing";
import { homeColors } from "@/utils/homeStyles";

// Navigates in place and adds the locale to `href`. Spread, because MUI's `LinkProps` type leaves
// `component` out. The router link has to be passed from a client component.
const routerLink = { component: Link };

/** Ink text link with a chevron. `href` is written without the locale. */
const ProjectLink = (props: Omit<AnimatedTextLinkProps, "icon" | "sx">) => (
    <AnimatedTextLink
        {...routerLink}
        {...props}
        icon={<ChevronIcon />}
        sx={{
            gap: "7px",
            color: homeColors.ink,
            fontWeight: 500,
            letterSpacing: "-0.01em",
            whiteSpace: "nowrap",
        }}
    />
);

export default ProjectLink;
