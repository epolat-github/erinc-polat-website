import en from "@/locales/en.json";
import projectsEn from "@/data/projects.en";
import projectsTr from "@/data/projects.tr";
import { localizedUrl, siteUrl } from "@/utils/seo";

// Built at build time from the same copy and project data the pages use, so it cannot drift from the site.
export const dynamic = "force-static";

const welcome = en.welcome_section;
const about = en.who_am_i_section;
const profile = en.structured_data;
const services = en.services;

function projectLines(): string[] {
    return projectsEn.map((project) => {
        const tr = projectsTr.find((entry) => entry.slug === project.slug);
        const details = [project.summary, project.role, project.highlight, `Stack: ${project.stack.join(", ")}`]
            .filter(Boolean)
            .map((part) => (part!.endsWith(".") ? part : `${part}.`))
            .join(" ");
        const trLink = tr ? ` (Turkish: ${localizedUrl("tr", `/projects/${tr.slug}`)})` : "";
        return `- [${project.title}](${localizedUrl("en", `/projects/${project.slug}`)}): ${details}${trLink}`;
    });
}

export function GET() {
    const body = [
        "# Erinç Polat",
        "",
        `> ${profile.job_title} based in Ankara, Türkiye. ${welcome.description}`,
        "",
        "The site is available in English (/en) and Turkish (/tr). Erinç works in Turkish and English.",
        "",
        "## Services",
        "",
        `- ${services.websites_text}`,
        `- ${services.mobile_text}`,
        `- ${services.backend_text}`,
        `- ${about.development_title}: ${about.development_description}`,
        `- ${about.ai_products_title}: ${about.ai_products_description}`,
        `- ${about.existing_product_title}: ${about.existing_product_description}`,
        "",
        "## Projects",
        "",
        ...projectLines(),
        "",
        "## Contact",
        "",
        `- [Contact form](${localizedUrl("en")}#contact): send a project inquiry (Turkish: ${localizedUrl("tr")}#contact)`,
        "- Email: erinc.polat@gmail.com",
        `- [Résumé (PDF)](${siteUrl}/erinc-polat-resume.pdf)`,
        "- [LinkedIn](https://www.linkedin.com/in/erin%C3%A7-polat-4bb7bb192)",
        "- [GitHub](https://github.com/epolat-github)",
        "",
        "## Optional",
        "",
        `- [All projects](${localizedUrl("en", "/projects")})`,
        `- [Privacy policy](${localizedUrl("en", "/privacy")})`,
        "",
    ].join("\n");

    return new Response(body, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
}
