"use client";

import { Box } from "@mui/material";
import type { MouseEvent, ReactNode } from "react";
import { homeColors } from "@/utils/homeStyles";
import colors from "@/utils/colors";
import { glideToId } from "@/utils/scroll";

/** Underlined words in a sentence that glide to a section of the same page. */
const SectionLink = ({ id, children }: { id: string; children: ReactNode }) => (
    <Box
        component="a"
        href={`#${id}`}
        onClick={(event: MouseEvent) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            if (glideToId(id)) event.preventDefault();
        }}
        sx={{
            color: homeColors.ink,
            fontWeight: 500,
            textDecoration: "underline",
            textDecorationThickness: "1.5px",
            textUnderlineOffset: "0.22em",
            textDecorationColor: "#B9B9C0",
            transition: "text-decoration-color 200ms ease",
            "@media (hover: hover)": { "&:hover": { textDecorationColor: colors.primary } },
            "&:focus-visible": {
                outline: `3px solid ${colors.primaryText}`,
                outlineOffset: 3,
                borderRadius: "2px",
            },
        }}
    >
        {children}
    </Box>
);

export default SectionLink;
