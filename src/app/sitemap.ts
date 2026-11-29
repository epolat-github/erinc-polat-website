import type { MetadataRoute } from "next";
import projectsEn from "@/data/projects.en";
import projectsTr from "@/data/projects.tr";
import contentDates from "@/data/content-dates.json";
import { languageAlternates, localizedUrl, siteLocales } from "@/utils/seo";

// Dates come from content fingerprints (`yarn content:dates`), so they change only when a page's content does.
const updatedAt: Record<string, { updatedAt: string }> = contentDates;

export default function sitemap(): MetadataRoute.Sitemap {
    return siteLocales.flatMap((locale) => {
        const projects = locale === "tr" ? projectsTr : projectsEn;
        const paths = ["", "/projects", ...projects.map(({ slug }) => `/projects/${slug}`), "/privacy"];
        return paths.map((path) => ({
            url: localizedUrl(locale, path),
            ...(updatedAt[path] ? { lastModified: new Date(updatedAt[path].updatedAt) } : {}),
            alternates: { languages: languageAlternates(path) },
        }));
    });
}
