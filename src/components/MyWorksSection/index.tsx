import { Box } from "@mui/material";
import { getLocale, getTranslations } from "next-intl/server";
import AmbientVideo from "@/components/AmbientVideo";
import projectsEn from "@/data/projects.en";
import projectsTr from "@/data/projects.tr";
import { homeColors, homeContainerSx, homeHeadingSx, homeLeadSx } from "@/utils/homeStyles";
import PhoneScreen from "./PhoneScreen";
import ProjectItem from "./ProjectItem";
import ProjectLink from "./ProjectLink";

const glow = (size: string, from: string, middle: string, to: string) =>
    `radial-gradient(${size} at 50% 100%, ${from}, ${middle} 62%, ${to})`;

const trioWidth = { xs: 210, sm: "min(210px, 30%)", md: 252 };
const trioSideSx = { display: { xs: "none", sm: "block" }, width: trioWidth, mt: { xs: "76px", md: "92px" } };

const pairWidth = { xs: "min(172px, 43%)", sm: 210, md: "min(226px, 41.5%)" };
const pairHighSx = { width: pairWidth, mt: { xs: "44px", md: "56px" } };
const pairLowSx = { width: pairWidth, mt: { xs: "80px", md: "112px" } };

const MyWorksSection = async () => {
    const [t, tCard, locale] = await Promise.all([
        getTranslations("my_works_section"),
        getTranslations("my_work_card"),
        getLocale(),
    ]);

    const projects = locale === "en" ? projectsEn : projectsTr;
    // Chosen by slug, so reordering the projects list does not change the home page.
    const item = (slug: string) => {
        const project = projects.find((candidate) => candidate.slug === slug);
        if (!project) throw new Error(`Home project not found: ${slug}`);
        return { project, linkText: tCard("cta_button_text") };
    };

    return (
        <Box
            component="section"
            id="works"
            aria-labelledby="works-heading"
            sx={{ backgroundColor: "#FFFFFF", color: homeColors.ink }}
        >
            <Box sx={{ ...homeContainerSx, display: "flex", flexDirection: "column", gap: { xs: "44px", md: "72px" } }}>
                <Box
                    sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "flex-end",
                        justifyContent: "space-between",
                        gap: "16px 40px",
                    }}
                >
                    <Box sx={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: 640 }}>
                        <Box component="h2" id="works-heading" data-analytics-section="works" sx={homeHeadingSx}>
                            {t("title")}
                        </Box>
                        <Box component="p" sx={{ ...homeLeadSx, color: homeColors.muted }}>
                            {t("description")}
                        </Box>
                    </Box>
                    <ProjectLink href="/projects">{t("cta_button_text")}</ProjectLink>
                </Box>

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))" },
                        gap: { xs: "52px", md: "72px 24px" },
                    }}
                >
                    <ProjectItem {...item("fitnlit")} wide background={glow("70% 90%", "#CFC4FF", "#ECE8FF", "#F3F1FF")}>
                        <PhoneScreen
                            src="/home/phones/fitlit-workout-day.webp"
                            alt={t("fitnlit_workout_alt")}
                            width={640}
                            height={1320}
                            sizes="400px"
                            sx={trioSideSx}
                        />
                        {/* The recording has the phone frame on opaque corners. Cropping 4px on every side
                            and rounding the corners leaves only the frame's black edge. A box shadow,
                            because a filter would be redrawn with every video frame. */}
                        <Box
                            sx={{
                                flex: "none",
                                width: trioWidth,
                                mt: { xs: "44px", md: "52px" },
                                borderRadius: "15.8% / 7.4%",
                                overflow: "hidden",
                                boxShadow: "0 24px 44px rgba(20, 16, 60, 0.24)",
                            }}
                        >
                            <AmbientVideo
                                src="/home/fitlit-onboarding.mp4"
                                av1Src="/home/fitlit-onboarding-av1.mp4"
                                poster="/home/fitlit-onboarding-poster.webp"
                                width={540}
                                height={1140}
                                label={t("fitnlit_video_label")}
                                sx={{ width: "101.5%", m: "-0.75%" }}
                            />
                        </Box>
                        <PhoneScreen
                            src="/home/phones/fitlit-nutrition-goal.webp"
                            alt={t("fitnlit_nutrition_alt")}
                            width={640}
                            height={1320}
                            sizes="400px"
                            sx={trioSideSx}
                        />
                    </ProjectItem>

                    <ProjectItem {...item("actio")} background={glow("90% 90%", "#B5E0FB", "#E1F2FD", "#ECF7FE")}>
                        <PhoneScreen
                            src="/home/phones/actio-events.webp"
                            alt={t("actio_events_alt")}
                            width={700}
                            height={1446}
                            sizes="360px"
                            sx={pairHighSx}
                        />
                        <PhoneScreen
                            src="/home/phones/actio-notifications.webp"
                            alt={t("actio_notifications_alt")}
                            width={760}
                            height={1571}
                            sizes="360px"
                            sx={pairLowSx}
                        />
                    </ProjectItem>

                    <ProjectItem {...item("quartiers")} background={glow("90% 90%", "#C0DCC6", "#E4EFE6", "#EFF5F0")}>
                        <PhoneScreen
                            src="/home/phones/quartiers-devices.webp"
                            alt={t("quartiers_devices_alt")}
                            width={546}
                            height={1127}
                            sizes="360px"
                            sx={pairLowSx}
                        />
                        <PhoneScreen
                            src="/home/phones/quartiers-home-control.webp"
                            alt={t("quartiers_control_alt")}
                            width={546}
                            height={1127}
                            sizes="360px"
                            sx={pairHighSx}
                        />
                    </ProjectItem>

                    <ProjectItem {...item("jourlay")} wide background={glow("70% 90%", "#FFCFA6", "#FFEBD9", "#FFF3E8")}>
                        <Box sx={{ flex: "none", width: "100%" }}>
                            {/* Too wide for small stages: there it starts at the left and runs off the right edge. */}
                            <Box
                                sx={{
                                    width: { xs: "max(560px, 100%)", md: 860 },
                                    mt: { xs: "44px", md: "52px" },
                                    ml: { xs: 3, md: "max(24px, calc(50% - 430px))" },
                                    borderRadius: "12px",
                                    overflow: "hidden",
                                    boxShadow: "0 0 0 1px rgba(0, 0, 0, 0.08), 0 24px 60px rgba(90, 45, 10, 0.2)",
                                }}
                            >
                                <AmbientVideo
                                    src="/home/jourlay-search.mp4"
                                    av1Src="/home/jourlay-search-av1.mp4"
                                    poster="/home/jourlay-search-poster.webp"
                                    width={1720}
                                    height={968}
                                    label={t("jourlay_video_label")}
                                />
                            </Box>
                        </Box>
                    </ProjectItem>
                </Box>
            </Box>
        </Box>
    );
};

export default MyWorksSection;
