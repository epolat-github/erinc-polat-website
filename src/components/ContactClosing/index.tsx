import { Box, Stack, Typography } from "@mui/material";
import { getTranslations } from "next-intl/server";

import AnimatedTextLink from "@/components/AnimatedTextLink";
import { semanticColors } from "@/utils/colors";
import { oswald } from "@/utils/fonts";
import spacing from "@/utils/spacing";

interface ContactClosingProps {
    locale: string;
    /** `contact_cta_click` location parameter, e.g. `projects_closing`. */
    analyticsLocation: string;
}

/** Server-rendered "working on a similar product?" closing with a link to the home contact form. */
const ContactClosing = async ({ locale, analyticsLocation }: ContactClosingProps) => {
    const t = await getTranslations({ locale, namespace: "projects" });
    const titleId = `${analyticsLocation}-contact-title`;

    return (
        <Box component="section" aria-labelledby={titleId} sx={{ pt: spacing.small }}>
            <Stack
                direction={{ xs: "column", md: "row" }}
                alignItems={{ xs: "flex-start", md: "center" }}
                justifyContent="space-between"
                gap={spacing.small}
                sx={{
                    borderTop: `1px solid ${semanticColors.border}`,
                    pt: { xs: spacing.small, md: spacing.medium },
                }}
            >
                <Stack spacing={spacing.tiny} sx={{ maxWidth: 640, minWidth: 0 }}>
                    <Typography
                        id={titleId}
                        component="h2"
                        sx={{
                            fontFamily: oswald.style.fontFamily,
                            fontSize: { xs: "2rem", md: "2.5rem" },
                            fontWeight: 600,
                            lineHeight: 1.2,
                            textWrap: "balance",
                        }}
                    >
                        {t("contact_title")}
                    </Typography>
                    <Typography sx={{ color: semanticColors.textMuted }}>
                        {t("contact_description")}
                    </Typography>
                </Stack>
                <AnimatedTextLink href={`/${locale}/#contact`}
                    data-analytics-event="contact_cta_click"
                    data-analytics-location={analyticsLocation}
                    sx={{ flexShrink: 0 }}>
                    {t("contact_cta")}
                </AnimatedTextLink>
            </Stack>
        </Box>
    );
};

export default ContactClosing;
