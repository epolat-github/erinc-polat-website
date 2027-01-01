import { Stack } from "@mui/material";

import WelcomeSection from "@/components/WelcomeSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import colors from "@/utils/colors";
import WhoAmISection from "@/components/WhoAmISection";
import MyWorksSection from "@/components/MyWorksSection";
import ProcessSection from "@/components/ProcessSection";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { createPageMetadata, pageShareImage } from "@/utils/seo";
import JsonLd from "@/components/JsonLd";
import { homeStructuredData } from "@/utils/structuredData";

export async function generateMetadata({ params }: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "home_metadata" });
    return createPageMetadata({
        locale,
        title: t("title"),
        description: t("description"),
        image: pageShareImage("home", locale, t("share_image_alt")),
    });
}

const Home = async ({ params }: { params: Promise<{ locale: string }> }) => {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: "structured_data" });

    return (
        <>
            <JsonLd data={homeStructuredData(locale, t("job_title"))} />
            <Stack
                component="main"
                sx={{
                    backgroundColor: colors.background,
                    width: "100%",
                    // The phone layout has less space above the headings than the fixed navbar takes.
                    "& > section:not(#contact)": { scrollMarginTop: { xs: "28px", md: 0 } },
                }}
            >
                <WelcomeSection />
                <WhoAmISection />
                <ProcessSection />
                <MyWorksSection />
                <ContactSection />
            </Stack>
            <Footer variant="plain" />
        </>
    );
};

export default Home;
