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
import { getMessages, setRequestLocale } from "next-intl/server";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { siteUrl } from "@/utils/seo";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import ConsentBanner from "@/components/ConsentBanner";
import SmoothAnchorScroll from "@/components/SmoothAnchorScroll";
import Script from "next/script";
import { consentDefaultScript } from "@/utils/consent";

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    colorScheme: "light",
    themeColor: colors.background,
};

// Fallback only: every indexable page sets its own localized title and description.
export const metadata: Metadata = {
    title: "Erinç Polat",
    metadataBase: new URL(siteUrl),
};

// Only the live Vercel production deployment reports to GA; localhost and previews stay out of the data.
const analyticsEnabled = process.env.VERCEL_ENV === "production";

// Prerender both locales at build time; without this next-intl reads request headers and every page renders per request.
export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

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

    setRequestLocale(locale);

    const messages = await getMessages();

    return (
        <html lang={locale}>
            <body
                style={{
                    background: colors.background,
                }}
            >
                {analyticsEnabled && (
                    <>
                        {/* Consent Mode default must run before the Google tag's config call. */}
                        <Script id="consent-default" strategy="beforeInteractive">
                            {consentDefaultScript}
                        </Script>
                        <GoogleAnalytics gaId="G-JTWXYNF41H" />
                    </>
                )}
                <NextIntlClientProvider messages={messages}>
                    <AnalyticsTracker />
                    <SmoothAnchorScroll />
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
