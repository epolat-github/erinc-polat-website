import { Box } from "@mui/material";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";

import Footer from "@/components/Footer";
import PageIntro from "@/components/ProjectList/PageIntro";
import ProjectBand, { type BandProject, type BandScreen } from "@/components/ProjectList/ProjectBand";
import RevealText from "@/components/ProjectList/RevealText";
import ScrollReveal from "@/components/ProjectList/ScrollReveal";
import SectionLink from "@/components/ProjectList/SectionLink";
import ClosingCta from "@/components/ProjectList/ClosingCta";
import projectsEn from "@/data/projects.en";
import projectsTr from "@/data/projects.tr";
import { homeColors, homeHeadingSx, homeLeadSx } from "@/utils/homeStyles";
import { createPageMetadata, pageShareImage } from "@/utils/seo";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: string }>;
}): Promise<Metadata> {
    const { locale } = await params;
    const [t, tList] = await Promise.all([
        getTranslations({ locale, namespace: "projects" }),
        getTranslations({ locale, namespace: "project_list" }),
    ]);

    return createPageMetadata({
        locale,
        path: "/projects",
        title: t("metadata_title"),
        description: t("metadata_description"),
        image: pageShareImage("projects", locale, tList("share_image_alt")),
    });
}

const glow = (from: string, middle: string, to: string) =>
    `radial-gradient(95% 80% at 50% 100%, ${from}, ${middle} 62%, ${to})`;

const phone = (name: string, width: number, height: number): BandScreen =>
    ({ src: `/home/phones/${name}.webp`, width, height });
const page = (name: string, width: number, height: number): BandScreen =>
    ({ src: `/projects-list/${name}.webp`, width, height });

/** `key` is the prefix of the project's texts in the `project_list` messages. */
type Entry = Pick<BandProject, "slug" | "background" | "type" | "screens"> & { key: string };

const sections: { id: "mobile" | "web" | "integrations"; entries: Entry[] }[] = [
    {
        id: "mobile",
        entries: [
            {
                slug: "fitnlit", key: "fitnlit", type: "phones",
                background: glow("#CFC4FF", "#ECE8FF", "#F3F1FF"),
                screens: [page("fitlit-meal-photo", 774, 1625), phone("fitlit-measurements", 760, 1567)],
            },
            {
                slug: "actio", key: "actio", type: "phones",
                background: glow("#B5E0FB", "#E1F2FD", "#ECF7FE"),
                screens: [phone("actio-events", 700, 1446), phone("actio-event-details", 760, 1570)],
            },
            {
                slug: "quartiers", key: "quartiers", type: "phones",
                background: glow("#C0DCC6", "#E4EFE6", "#EFF5F0"),
                screens: [phone("quartiers-home-control", 546, 1127), phone("quartiers-devices", 546, 1127)],
            },
        ],
    },
    {
        id: "web",
        entries: [
            {
                slug: "jourlay", key: "jourlay", type: "windows",
                background: glow("#FFCFA6", "#FFEBD9", "#FFF3E8"),
                screens: [page("jourlay-home", 2000, 1292), page("jourlay-availability", 1200, 775), page("jourlay-reservation", 1200, 775)],
            },
            {
                slug: "zeynep-dikdus-website", key: "zeynep", type: "windows",
                background: glow("#EBD9CC", "#F5ECE5", "#FAF5F1"),
                screens: [page("zeynep-home", 1400, 904), page("zeynep-contents", 1900, 1227), page("zeynep-psychotherapy", 1200, 775)],
            },
            {
                slug: "atolye-ankara-website", key: "atolye", type: "windows",
                background: glow("#C3CDF8", "#E5EAFD", "#F0F3FE"),
                screens: [page("atolye-home", 1400, 904), page("atolye-information", 3000, 1938), page("atolye-events", 1200, 775)],
            },
        ],
    },
    {
        id: "integrations",
        entries: [
            {
                slug: "construction-surveillance", key: "surveillance", type: "windows",
                background: glow("#BCD3D1", "#E0EBEA", "#EEF4F3"),
                screens: [page("surveillance-home", 2000, 1291), page("surveillance-weather", 1400, 904)],
            },
            {
                slug: "building-deficiency-management", key: "building", type: "windows",
                background: glow("#E6D9AE", "#F3EDDA", "#F9F6EC"),
                screens: [page("building-login", 2000, 1169), page("building-admin", 1400, 821)],
            },
        ],
    },
];

const Projects = async ({ params }: { params: Promise<{ locale: string }> }) => {
    const { locale } = await params;
    setRequestLocale(locale);
    const [tPage, t, tCard, tContact, tHome] = await Promise.all([
        getTranslations({ locale, namespace: "projects" }),
        getTranslations({ locale, namespace: "project_list" }),
        getTranslations({ locale, namespace: "my_work_card" }),
        getTranslations({ locale, namespace: "contact_header" }),
        getTranslations({ locale, namespace: "welcome_section" }),
    ]);

    const projects = locale === "en" ? projectsEn : projectsTr;
    const bandProject = ({ key, slug, ...look }: Entry): BandProject => {
        const project = projects.find((candidate) => candidate.slug === slug);
        if (!project) throw new Error(`Listed project not found: ${slug}`);
        return {
            ...look,
            slug,
            name: project.name,
            kind: t(`${key}_kind`),
            // Own texts where the project data has none, or one that is too long or too broad here.
            fact: t.has(`${key}_fact`) ? t(`${key}_fact`) : project.highlight,
            more: t.has(`${key}_more`) ? t(`${key}_more`) : project.summary,
            alt: t(`${key}_alt`),
        };
    };

    const section = ({ id, entries }: (typeof sections)[number], first = false) => {
        const Group = first ? Box : ScrollReveal;
        const delay = first ? 180 : 0;

        return (
            <Box
                component="section"
                key={id}
                id={id}
                aria-labelledby={`${id}-heading`}
                sx={{ pb: { xs: "72px", md: "128px" }, scrollMarginTop: "104px" }}
            >
                <Group
                    sx={{
                        px: 3,
                        pb: { xs: 3, md: 5 },
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        gap: { xs: 1, md: 1.5 },
                    }}
                >
                    <RevealText component="h2" delay={delay} sx={{ ...homeHeadingSx, fontSize: "clamp(32px, 3.4vw, 48px)" }}>
                        <span id={`${id}-heading`}>{t(`${id}_title`)}</span>
                    </RevealText>
                    <RevealText
                        component="p"
                        delay={delay + 90}
                        sx={{ ...homeLeadSx, fontSize: { xs: 17, md: 20 }, maxWidth: 620, color: homeColors.muted, textWrap: "balance" }}
                    >
                        {t(`${id}_description`)}
                    </RevealText>
                </Group>
                <Group>
                    <ProjectBand projects={entries.map(bandProject)} linkText={tCard("cta_button_text")} first={first} />
                </Group>
            </Box>
        );
    };

    const [firstSection, ...otherSections] = sections;
    const sectionLink = (id: string) => {
        const LinkTo = (words: ReactNode) => <SectionLink id={id}>{words}</SectionLink>;
        return LinkTo;
    };

    return (
        <>
            <Box component="main" sx={{ backgroundColor: "#FFFFFF", color: homeColors.ink }}>
                <PageIntro>
                    <Box
                        component="header"
                        sx={{
                            px: 3,
                            pt: { xs: "128px", md: "176px" },
                            pb: { xs: 8, md: "104px" },
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            textAlign: "center",
                            gap: { xs: "14px", md: "20px" },
                        }}
                    >
                        <RevealText
                            component="h1"
                            sx={{ m: 0, fontSize: "clamp(48px, 5vw, 72px)", fontWeight: 600, lineHeight: 1.05, letterSpacing: "-0.035em" }}
                        >
                            {tPage("title")}
                        </RevealText>
                        <RevealText
                            component="p"
                            delay={90}
                            sx={{
                                m: 0,
                                maxWidth: 800,
                                color: homeColors.muted,
                                fontSize: "clamp(22px, 2.1vw, 30px)",
                                lineHeight: 1.36,
                                letterSpacing: "-0.024em",
                                textWrap: "balance",
                            }}
                        >
                            {t.rich("intro", {
                                mobile: sectionLink("mobile"),
                                web: sectionLink("web"),
                                integrations: sectionLink("integrations"),
                            })}
                        </RevealText>
                    </Box>
                    {section(firstSection, true)}
                </PageIntro>
                {otherSections.map((other) => section(other))}
                <ClosingCta title={tContact("title")} text={tContact("subtitle")} buttonText={tHome("cta_button_text")} />
            </Box>
            <Footer variant="plain" />
        </>
    );
};

export default Projects;
