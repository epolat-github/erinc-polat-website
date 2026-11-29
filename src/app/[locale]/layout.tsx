import "../global.css";
import type { Metadata, Viewport } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import theme from "@/utils/theme";
import { CssBaseline } from "@mui/material";
import Navbar from "@/components/Navbar";
import colors from "@/utils/colors";
import { GoogleAnalytics } from "@next/third-parties/google";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { getMessages } from "next-intl/server";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { siteUrl } from "@/utils/seo";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import ConsentBanner from "@/components/ConsentBanner";
import Script from "next/script";
import { consentDefaultScript } from "@/utils/consent";

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    colorScheme: "light",
    themeColor: colors.background,
};

export const metadata: Metadata = {
    title: "Erinç Polat, Freelance Software Developer",
    description:
        "Hello, I'm Erinç Polat. I build websites and mobile applications with special designs. You can find detailed information in my website.",
    keywords: [
        "Erinç",
        "Tuna",
        "Polat",
        "Erinç Tuna Polat",
        "mobile",
        "application",
        "development",
        "website",
        "engineer",
        "software",
        "developer",
    ],
    metadataBase: new URL(siteUrl),
};

const RootLayout = async ({
    children,
    params,
}: Readonly<{
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}>) => {
    const { locale } = await params;

    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }

    const messages = await getMessages();

    return (
        <html lang={locale}>
            <body
                style={{
                    background: colors.background,
                }}
            >
                {/* Consent Mode default must run before the Google tag's config call. */}
                <Script id="consent-default" strategy="beforeInteractive">
                    {consentDefaultScript}
                </Script>
                <GoogleAnalytics gaId="G-JTWXYNF41H" />
                <NextIntlClientProvider messages={messages}>
                    <AnalyticsTracker />
                    <AppRouterCacheProvider>
                        <ThemeProvider theme={theme}>
                            <CssBaseline />
                            <Navbar />
                            {children}
                            <ConsentBanner />
                        </ThemeProvider>
                    </AppRouterCacheProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
};

export default RootLayout;
