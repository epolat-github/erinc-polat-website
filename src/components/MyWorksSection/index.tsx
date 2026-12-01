import colors from "@/utils/colors";
import { Box, Container, Stack, Typography } from "@mui/material";
import AnimatedTextLink from "../AnimatedTextLink";

import spacing from "@/utils/spacing";
import MyWorkCard from "../MyWorkCard";
import projectsEn from "@/data/projects.en";
import projectsTr from "@/data/projects.tr";
import { oswald } from "@/utils/fonts";
import { getLocale, getTranslations } from "next-intl/server";

// Home cards are chosen by slug, so reordering the projects list does not change the home page.
const HOME_PROJECTS = {
    left: ["fitnlit", "quartiers"],
    right: ["actio", "jourlay"],
} as const;

const MyWorksSection = async () => {
    const [t, locale] = await Promise.all([
        getTranslations("my_works_section"),
        getLocale(),
    ]);

    const projectsWithLocale = locale === "en" ? projectsEn : projectsTr;
    const cards = (slugs: readonly string[], animationDirection: "left" | "right") =>
        slugs.map((slug) => {
            const project = projectsWithLocale.find((item) => item.slug === slug);
            if (!project) throw new Error(`Home project not found: ${slug}`);
            return (
                <MyWorkCard
                    key={project.slug}
                    title={project.name}
                    description={project.summary}
                    category={project.category}
                    role={project.role}
                    highlight={project.highlight}
                    stack={project.stack}
                    images={project.featuredImages}
                    href={`/projects/${project.slug}`}
                    animationDirection={animationDirection}
                />
            );
        });

    return (
        <Box
            id="works"
            sx={{
                backgroundColor: colors.background,
            }}
        >
            <Container
                component={Stack}
                maxWidth="lg"
                sx={{
                    display: "flex",
                    paddingTop: { xs: spacing.medium, sm: spacing.big, md: spacing.big * 2 },
                }}
            >
                <Stack
                    direction={{
                        xs: "column",
                        md: "row",
                    }}
                    gap={{ xs: spacing.small, md: spacing.medium }}
                >
                    {/* LEFT COLUMN */}
                    <Stack
                        gap={{ xs: spacing.small, md: spacing.medium }}
                        flex={{
                            xs: 1,
                            md: 0.5,
                        }}
                    >
                        <Stack
                            sx={{
                                alignItems: "flex-start",
                                minHeight: { xs: 0, md: 150 },
                            }}
                            gap={spacing.tiny}
                        >
                            <Typography
                                data-analytics-section="works"
                                fontWeight={500}
                                variant="h3"
                                component="h2"
                                sx={{ fontFamily: oswald.style.fontFamily }}
                            >
                                {t("title")}
                            </Typography>

                            <Stack
                                sx={{
                                    alignItems: "flex-start",
                                }}
                            >
                                <Typography
                                    color={colors.gray}
                                    variant="subtitle1"
                                    component="p"
                                    fontSize={20}
                                >
                                    {t("description")}
                                </Typography>

                                <AnimatedTextLink href={`/${locale}/projects`}>
                                    {t("cta_button_text")}
                                </AnimatedTextLink>
                            </Stack>
                        </Stack>

                        {cards(HOME_PROJECTS.left, "left")}
                    </Stack>

                    {/* RIGHT COLUMN */}
                    <Stack
                        gap={{ xs: spacing.small, md: spacing.medium }}
                        flex={{
                            xs: 1,
                            md: 0.5,
                        }}
                    >
                        {cards(HOME_PROJECTS.right, "right")}
                    </Stack>
                </Stack>
            </Container>
        </Box>
    );
};

export default MyWorksSection;
