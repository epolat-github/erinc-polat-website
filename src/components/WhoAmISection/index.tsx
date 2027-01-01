import { Box } from "@mui/material";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { homeColors, homeContainerSx } from "@/utils/homeStyles";
import ScrollText from "./ScrollText";

const capabilities = ["development", "ai_products", "existing_product"] as const;

const WhoAmISection = async () => {
    const [t, profile] = await Promise.all([
        getTranslations("who_am_i_section"),
        getTranslations("structured_data"),
    ]);

    return (
        <Box
            component="section"
            id="about"
            aria-labelledby="about-heading"
            sx={{ backgroundColor: "#FFFFFF", color: homeColors.ink }}
        >
            <Box sx={{ ...homeContainerSx, display: "flex", flexDirection: "column", gap: { xs: "44px", md: "88px" } }}>
                <Box sx={{ display: "flex", flexDirection: "column", gap: "40px" }}>
                    <ScrollText title={t("title")} titleId="about-heading" text={t("introduction")} />

                    <Box sx={{ display: "flex", alignItems: "center", gap: "18px" }}>
                        <Image
                            src="/home/erinc-portrait.webp"
                            alt={t("portrait_alt")}
                            width={76}
                            height={76}
                            quality={90}
                            style={{ flex: "none", borderRadius: "50%" }}
                        />
                        <Box
                            component="p"
                            sx={{ m: 0, color: homeColors.muted, fontSize: 16, lineHeight: 1.4, letterSpacing: "-0.01em" }}
                        >
                            <Box component="span" sx={{ display: "block", color: homeColors.ink, fontWeight: 600 }}>
                                Erinç Polat
                            </Box>
                            {profile("job_title")}
                        </Box>
                    </Box>
                </Box>

                <Box
                    component="ul"
                    sx={{
                        m: 0,
                        p: 0,
                        listStyle: "none",
                        display: "grid",
                        gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(3, minmax(0, 1fr))" },
                        gap: "40px 36px",
                    }}
                >
                    {capabilities.map((capability) => (
                        <Box
                            component="li"
                            key={capability}
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 1,
                                pt: "22px",
                                borderTop: "1px solid rgba(0, 0, 0, 0.14)",
                            }}
                        >
                            <Box
                                component="h3"
                                sx={{ m: 0, fontSize: 19, fontWeight: 600, lineHeight: 1.35, letterSpacing: "-0.018em" }}
                            >
                                {t(`${capability}_title`)}
                            </Box>
                            <Box
                                component="p"
                                sx={{
                                    m: 0,
                                    color: homeColors.muted,
                                    fontSize: 16,
                                    lineHeight: 1.55,
                                    letterSpacing: "-0.008em",
                                    textWrap: "pretty",
                                }}
                            >
                                {t(`${capability}_description`)}
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    );
};

export default WhoAmISection;
