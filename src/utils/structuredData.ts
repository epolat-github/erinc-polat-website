import type { Project } from "@/types/project.type";
import { localizedUrl, siteUrl } from "@/utils/seo";

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

// Keep in sync with the public profile links in ContactForm.
const sameAs = [
    "https://www.linkedin.com/in/erinç-polat-4bb7bb192",
    "https://github.com/epolat-github",
    "https://www.instagram.com/erincpolat",
];

// Mirrors the services shown on the home page; do not list skills that are not shown there.
const knowsAbout: Record<string, string[]> = {
    en: [
        "Web development",
        "Mobile app development",
        "iOS",
        "Android",
        "Backend development",
        "System integration",
        "AI integration",
    ],
    tr: [
        "Web geliştirme",
        "Mobil uygulama geliştirme",
        "iOS",
        "Android",
        "Backend geliştirme",
        "Sistem entegrasyonu",
        "Yapay zekâ entegrasyonu",
    ],
};

const absolute = (path: string) => new URL(path, siteUrl).href;

function person(locale: string, jobTitle: string) {
    return {
        "@type": "Person",
        "@id": personId,
        name: "Erinç Polat",
        alternateName: "Erinç Tuna Polat",
        jobTitle,
        url: siteUrl,
        image: absolute("/erinc-polat.webp"),
        email: "mailto:erinc.polat@gmail.com",
        sameAs,
        knowsAbout: knowsAbout[locale] ?? knowsAbout.en,
        // From the résumé (public/erinc-polat-resume.pdf): location and languages.
        address: {
            "@type": "PostalAddress",
            addressLocality: "Ankara",
            addressCountry: "TR",
        },
        knowsLanguage: [
            { "@type": "Language", name: "Turkish", alternateName: "tr" },
            { "@type": "Language", name: "English", alternateName: "en" },
        ],
    };
}

function website() {
    return {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: "Erinç Polat",
        inLanguage: ["en", "tr"],
        publisher: { "@id": personId },
    };
}

export function homeStructuredData(locale: string, jobTitle: string) {
    const url = localizedUrl(locale);
    return {
        "@context": "https://schema.org",
        "@graph": [
            person(locale, jobTitle),
            website(),
            {
                "@type": "ProfilePage",
                "@id": `${url}#profilepage`,
                url,
                inLanguage: locale,
                isPartOf: { "@id": websiteId },
                mainEntity: { "@id": personId },
            },
        ],
    };
}

interface ProjectStructuredDataOptions {
    locale: string;
    project: Project;
    homeLabel: string;
    projectsLabel: string;
}

export function projectStructuredData({
    locale, project, homeLabel, projectsLabel,
}: ProjectStructuredDataOptions) {
    const url = localizedUrl(locale, `/projects/${project.slug}`);
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CreativeWork",
                "@id": `${url}#project`,
                url,
                name: project.title,
                // The card summary defines the project; seoDescription is written as a search snippet ("Explore …").
                description: project.summary,
                image: project.featuredImages.map((image) => absolute(image.url)),
                keywords: project.tags.join(", "),
                inLanguage: locale,
                creator: { "@id": personId },
                isPartOf: { "@id": websiteId },
                ...(project.projectUrl ? { sameAs: project.projectUrl } : {}),
            },
            {
                "@type": "BreadcrumbList",
                "@id": `${url}#breadcrumb`,
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: homeLabel, item: localizedUrl(locale) },
                    { "@type": "ListItem", position: 2, name: projectsLabel, item: localizedUrl(locale, "/projects") },
                    { "@type": "ListItem", position: 3, name: project.title, item: url },
                ],
            },
        ],
    };
}
