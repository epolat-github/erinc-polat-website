"use client";

import { Box } from "@mui/material";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import colors from "@/utils/colors";
import { openConsentSettings } from "@/utils/consent";
import { homeColors } from "@/utils/homeStyles";

const controlSx = {
    display: "inline-flex",
    alignItems: "center",
    minHeight: 44,
    p: 0,
    border: 0,
    background: "none",
    color: "inherit",
    font: "inherit",
    textDecoration: "none",
    cursor: "pointer",
    "@media (hover: hover)": { "&:hover": { color: homeColors.ink } },
    "&:focus-visible": {
        outline: `3px solid ${colors.primaryText}`,
        outlineOffset: 3,
        borderRadius: "2px",
    },
} as const;

/** One quiet line: copyright, cookie settings and the privacy policy. */
const PlainFooter = () => {
    const t = useTranslations("footer");

    return (
        <Box
            component="footer"
            sx={{
                backgroundColor: colors.background,
                color: homeColors.muted,
                fontSize: 14,
            }}
        >
            <Box
                sx={{
                    boxSizing: "border-box",
                    maxWidth: 1168,
                    mx: "auto",
                    px: 3,
                    pt: "26px",
                    pb: "28px",
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    alignItems: "center",
                    justifyContent: "space-between",
                    columnGap: 4,
                }}
            >
                <Box component="p" sx={{ m: 0 }}>
                    {t("copyright_plain", { year: new Date().getFullYear() })}
                </Box>
                <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: "26px" }}>
                    <Box component="button" type="button" onClick={openConsentSettings} sx={controlSx}>
                        {t("cookie_settings")}
                    </Box>
                    <Box component={Link} href="/privacy" sx={controlSx}>
                        {t("privacy")}
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};

export default PlainFooter;
