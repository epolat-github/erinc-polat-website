"use client";

import PillButton from "@/components/PillButton";
import { Link } from "@/i18n/routing";
import { homeColors, homeHeadingSx, homeLeadSx } from "@/utils/homeStyles";
import RevealText from "../RevealText";
import ScrollReveal from "../ScrollReveal";

interface ClosingCtaProps {
    title: string;
    text: string;
    buttonText: string;
}

/** Centered invitation at the end of the page; its button opens the home page's contact form. */
const ClosingCta = ({ title, text, buttonText }: ClosingCtaProps) => (
    <ScrollReveal
        sx={{
            px: 3,
            pt: { xs: 1, md: 3 },
            pb: { xs: "88px", md: "136px" },
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "14px",
        }}
    >
        <RevealText component="h2" sx={homeHeadingSx}>{title}</RevealText>
        <RevealText
            component="p"
            delay={90}
            sx={{ ...homeLeadSx, fontSize: { xs: 18, md: 20 }, maxWidth: 560, color: homeColors.muted, textWrap: "balance" }}
        >
            {text}
        </RevealText>
        <RevealText component="div" delay={180} sx={{ mt: "14px" }}>
            <PillButton
                LinkComponent={Link}
                href="/#contact"
                data-analytics-event="contact_cta_click"
                data-analytics-location="projects_closing"
            >
                {buttonText}
            </PillButton>
        </RevealText>
    </ScrollReveal>
);

export default ClosingCta;
