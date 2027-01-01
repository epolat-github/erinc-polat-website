import { Box } from "@mui/material";
import { useTranslations } from "next-intl";
import ChevronIcon from "@/components/ChevronIcon";
import colors from "@/utils/colors";
import { homeHeadingSx, homeLeadSx } from "@/utils/homeStyles";
import ContactForm from "./ContactForm";
import ContactPanel from "./ContactPanel";
import Reveal from "./Reveal";

const HEADING_ID = "contact-heading";

const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

const ContactSection = () => {
    const t = useTranslations("contact_header");
    const tForm = useTranslations("contact_form");

    const links = [
        {
            label: "erinc.polat@gmail.com",
            href: "mailto:erinc.polat@gmail.com",
            "data-analytics-event": "contact_cta_click",
            "data-analytics-location": "contact_email",
        },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/erinç-polat-4bb7bb192", ...newTab },
        { label: "GitHub", href: "https://github.com/epolat-github", ...newTab },
        { label: tForm("resume_text"), href: "/erinc-polat-resume.pdf", ...newTab },
    ];

    return (
        <Box
            component="section"
            id="contact"
            aria-labelledby={HEADING_ID}
            sx={{
                backgroundColor: colors.background,
                // Links to #contact stop below the fixed navbar instead of under it.
                scrollMarginTop: "96px",
            }}
        >
            <ContactPanel>
                {/* In the phone's reading order; from `md` the form takes the right column. */}
                <Box
                    sx={{
                        position: "relative",
                        boxSizing: "border-box",
                        maxWidth: 1120,
                        mx: "auto",
                        px: { xs: 4, md: 7 },
                        pt: { xs: "52px", md: 7 },
                        pb: { xs: 5, md: 7 },
                        display: "grid",
                        gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 5fr) minmax(0, 6fr)" },
                        gridTemplateRows: { md: "auto 1fr" },
                        gap: { xs: "40px", md: "44px 88px" },
                    }}
                >
                    <Reveal sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        <Box
                            component="h2"
                            id={HEADING_ID}
                            data-analytics-section="contact"
                            sx={homeHeadingSx}
                        >
                            {t("title")}
                        </Box>
                        <Box component="p" sx={{ ...homeLeadSx, color: "#E4E3EE" }}>
                            {t("subtitle")}
                        </Box>
                    </Reveal>

                    <Reveal
                        sx={{
                            gridColumn: { md: 2 },
                            gridRow: { md: "1 / span 2" },
                            // Stretches the form, so its button ends level with the last link.
                            display: "grid",
                            pt: { md: "10px" },
                        }}
                    >
                        <ContactForm labelledBy={HEADING_ID} />
                    </Reveal>

                    <Reveal sx={{ alignSelf: "end" }}>
                        <Box
                            component="ul"
                            sx={{
                                m: 0,
                                p: 0,
                                listStyle: "none",
                                borderTop: "1px solid rgba(255,255,255,.24)",
                                "& > li": { borderBottom: "1px solid rgba(255,255,255,.24)" },
                            }}
                        >
                            {links.map(({ label, ...link }) => (
                                <li key={link.href}>
                                    <Box
                                        component="a"
                                        {...link}
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            gap: 2,
                                            boxSizing: "border-box",
                                            minHeight: 52,
                                            py: "4px",
                                            color: "#FFFFFF",
                                            fontSize: 16,
                                            fontWeight: 500,
                                            letterSpacing: "-0.01em",
                                            textDecoration: "none",
                                            overflowWrap: "anywhere",
                                            "@media (hover: hover)": { "&:hover": { opacity: 0.75 } },
                                            "&:focus-visible": {
                                                outline: "3px solid #FFFFFF",
                                                outlineOffset: 3,
                                                borderRadius: "2px",
                                            },
                                        }}
                                    >
                                        {label}
                                        <ChevronIcon />
                                    </Box>
                                </li>
                            ))}
                        </Box>
                    </Reveal>
                </Box>
            </ContactPanel>
        </Box>
    );
};

export default ContactSection;
