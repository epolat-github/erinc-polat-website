import { Box, Button, Container, Stack, Typography } from "@mui/material";

import colors from "@/utils/colors";
import spacing from "@/utils/spacing";
import ChipRow from "@/components/ProjectDetails/ChipRow";
import ImageGallery from "@/components/ProjectDetails/ImageGallery";
import { Inter } from "next/font/google";
import projectsEn from "@/data/projects.en";
import projectsTr from "@/data/projects.tr";
import { notFound } from "next/navigation";
import SubdirectoryArrowRightIcon from "@mui/icons-material/SubdirectoryArrowRight";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { createPageMetadata, projectShareImage } from "@/utils/seo";
import AnimatedTextLink from "@/components/AnimatedTextLink";
import ContactClosing from "@/components/ContactClosing";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import StickyColumn from "@/components/StickyColumn";
import { projectStructuredData } from "@/utils/structuredData";

const inter = Inter({
    // latin-ext carries Turkish ğ, ş, İ; preloading it avoids a fallback-font flash on TR pages.
    subsets: ["latin", "latin-ext"],
    weight: "500",
    style: "normal",
});

export async function generateStaticParams() {
    const en = projectsEn.map((project) => ({
        slug: project.slug,
        locale: "en",
    }));

    const tr = projectsTr.map((project) => ({
        slug: project.slug,
        locale: "tr",
    }));

    return [...en, ...tr];
}

interface ProjectDetailsType {
    params: Promise<{
        locale: string;
        slug: string;
    }>;
}

export async function generateMetadata({ params }: ProjectDetailsType) {
    const { locale, slug } = await params;
    const project = (locale === "tr" ? projectsTr : projectsEn)
        .find((entry) => entry.slug === slug);
    if (!project) notFound();

    return createPageMetadata({
        locale,
        path: `/projects/${project.slug}`,
        title: `${project.title} | Erinç Polat`,
        description: project.seoDescription,
        image: projectShareImage(project.featuredImages[0]),
    });
}

const ProjectDetails = async ({ params }: ProjectDetailsType) => {
    const { locale, slug } = await params;
    const [t, tProjects, tStructured] = await Promise.all([
        getTranslations({ locale, namespace: "project_details" }),
        getTranslations({ locale, namespace: "projects" }),
        getTranslations({ locale, namespace: "structured_data" }),
    ]);

    const projectsWithLocale = locale === "en" ? projectsEn : projectsTr;

    const projectIndex = projectsWithLocale.findIndex((project) => project.slug === slug);

    if (projectIndex === -1) {
        notFound();
    }

    const project = projectsWithLocale[projectIndex];
    const nextProject = projectsWithLocale[(projectIndex + 1) % projectsWithLocale.length];
    const { title, paragraphs, assetRows, tags, projectUrl } = project;

    return (
        <>
        <JsonLd data={projectStructuredData({
            locale,
            project,
            homeLabel: tStructured("breadcrumb_home"),
            projectsLabel: tProjects("title"),
        })} />
        <Box
            component="main"
            sx={{
                backgroundColor: colors.background,
            }}
        >
            <Container
                component={Stack}
                maxWidth="xl"
                sx={{
                    display: "flex",
                }}
                spacing={spacing.small}
            >
                <Stack
                    direction={{
                        xs: "column",
                        md: "row",
                    }}
                    spacing={spacing.medium}
                    sx={{
                        pb: spacing.medium,
                        paddingTop: {
                            xs: 14,
                            md: spacing.big * 1.5,
                        },
                    }}
                >
                    {/* Project details column */}
                    <StickyColumn
                        sx={{
                            zIndex: 1,
                            // About 60-70 characters per line for the copy; the gallery takes the rest.
                            width: {
                                md: "40%",
                                lg: "34%",
                            },
                            maxWidth: {
                                md: 520,
                            },
                            flexShrink: 0,
                            // Without flex-start the row stretches the column to the gallery's full height,
                            // pushing the copy below every image and disabling sticky.
                            alignSelf: {
                                md: "flex-start",
                            },
                            // minHeight lets long copy grow instead of overflowing into the closing section.
                            minHeight: {
                                md: "80vh",
                            },
                            position: {
                                md: "sticky",
                            },
                            top: {
                                xs: "1rem",
                                sm: "5rem",
                                md: "1rem",
                                lg: "5rem",
                            },
                            justifyContent: {
                                md: "space-between",
                            },
                        }}
                        gap={spacing.small}
                    >
                        <Stack spacing={spacing.tiny}>
                            <AnimatedTextLink
                                href={`/${locale}/projects`}
                                icon={null}
                                sx={{ alignSelf: "flex-start" }}
                            >
                                <span aria-hidden="true">←</span>
                                {t("back_to_projects")}
                            </AnimatedTextLink>
                            <Typography
                                variant="h3"
                                component="h1"
                                sx={{
                                    fontFamily: inter.style.fontFamily,
                                    fontSize: {
                                        xs: "2rem",
                                        md: "2.5rem",
                                    },
                                }}
                            >
                                {title}
                            </Typography>

                            <ChipRow labels={tags} />
                        </Stack>

                        <Stack spacing={spacing.tiny}>
                            <Stack gap={spacing.tiny}>
                                {paragraphs.map((paragraph, index) => (
                                    <Typography key={`paragraph-${index}`}>
                                        {paragraph}
                                    </Typography>
                                ))}
                            </Stack>

                            {projectUrl && (
                                <Link
                                    href={projectUrl}
                                    data-analytics-event="project_visit_click"
                                    data-analytics-project={slug}
                                    rel="noreferrer"
                                    target="_blank"
                                    style={{
                                        alignSelf: "flex-end",
                                    }}
                                >
                                    <Button
                                        startIcon={
                                            <SubdirectoryArrowRightIcon />
                                        }
                                    >
                                        {t("visit_project")}
                                    </Button>
                                </Link>
                            )}
                        </Stack>
                    </StickyColumn>

                    {/* Project assets column */}
                    <ImageGallery key={slug} assetRows={assetRows} />
                </Stack>

                {nextProject.slug !== slug && (
                    <AnimatedTextLink
                        href={`/${locale}/projects/${nextProject.slug}`}
                        data-analytics-event="project_click"
                        data-analytics-project={nextProject.slug}
                        data-analytics-location="project_detail_next"
                        sx={{ alignSelf: "flex-end" }}
                    >
                        {t("next_project", { title: nextProject.title })}
                    </AnimatedTextLink>
                )}

                <Box sx={{ pb: { xs: spacing.small, md: spacing.big } }}>
                    <ContactClosing locale={locale} analyticsLocation="project_detail_closing" />
                </Box>
            </Container>
        </Box>
        <Footer />
        </>
    );
};

export default ProjectDetails;
