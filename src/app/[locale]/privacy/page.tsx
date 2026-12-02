import { Box, Container, Link, Stack, Typography } from "@mui/material";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import Footer from "@/components/Footer";
import colors, { semanticColors } from "@/utils/colors";
import { oswald } from "@/utils/fonts";
import { createPageMetadata } from "@/utils/seo";
import spacing from "@/utils/spacing";

interface PrivacySection {
    title: string;
    paragraphs: string[];
    items?: string[];
}

interface PrivacyPageProps {
    params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PrivacyPageProps): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "privacy" });

    return createPageMetadata({
        locale,
        path: "/privacy",
        title: t("metadata_title"),
        description: t("metadata_description"),
    });
}

const Privacy = async ({ params }: PrivacyPageProps) => {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: "privacy" });
    const sections = t.raw("sections") as PrivacySection[];

    return (
        <>
            <Box component="main" sx={{ backgroundColor: colors.background }}>
                <Container
                    component={Stack}
                    maxWidth="md"
                    spacing={spacing.small}
                    sx={{
                        paddingTop: { xs: 14, sm: 16 },
                        paddingBottom: { xs: spacing.small, md: spacing.big },
                    }}
                >
                    <Stack component="header" spacing={spacing.tiny}>
                        <Typography
                            component="h1"
                            sx={{
                                fontFamily: oswald.style.fontFamily,
                                fontSize: { xs: "2.5rem", sm: "3.5rem" },
                                fontWeight: 600,
                                lineHeight: 1.1,
                                letterSpacing: "-0.02em",
                                color: semanticColors.textPrimary,
                            }}
                        >
                            {t("title")}
                        </Typography>
                        <Typography sx={{ color: semanticColors.textMuted, fontSize: "0.875rem" }}>
                            {t("updated")}
                        </Typography>
                        <Typography sx={{ color: semanticColors.textPrimary, lineHeight: 1.7, maxWidth: "70ch" }}>
                            {t("intro")}
                        </Typography>
                    </Stack>

                    {sections.map((section) => (
                        <Stack
                            key={section.title}
                            component="section"
                            spacing={1.5}
                            sx={{
                                borderTop: `1px solid ${semanticColors.border}`,
                                pt: spacing.small,
                                maxWidth: "70ch",
                            }}
                        >
                            <Typography
                                component="h2"
                                sx={{
                                    fontSize: "1.5rem",
                                    fontWeight: 700,
                                    lineHeight: 1.3,
                                    color: semanticColors.textPrimary,
                                }}
                            >
                                {section.title}
                            </Typography>
                            {section.paragraphs.map((paragraph) => (
                                <Typography key={paragraph} sx={{ lineHeight: 1.7, color: semanticColors.textPrimary }}>
                                    {paragraph}
                                </Typography>
                            ))}
                            {section.items && (
                                <Box
                                    component="ul"
                                    sx={{
                                        m: 0,
                                        pl: 3,
                                        display: "grid",
                                        gap: 1,
                                        color: semanticColors.textPrimary,
                                        lineHeight: 1.7,
                                    }}
                                >
                                    {section.items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </Box>
                            )}
                        </Stack>
                    ))}

                    <Typography
                        sx={{
                            borderTop: `1px solid ${semanticColors.border}`,
                            pt: spacing.small,
                            color: semanticColors.textPrimary,
                            overflowWrap: "anywhere",
                        }}
                    >
                        {t.rich("contact_line", {
                            email: (chunks) => (
                                <Link
                                    href="mailto:erinc.polat@gmail.com"
                                    sx={{ color: semanticColors.actionPrimaryText, fontWeight: 600 }}
                                >
                                    {chunks}
                                </Link>
                            ),
                        })}
                    </Typography>
                </Container>
            </Box>
            <Footer />
        </>
    );
};

export default Privacy;
