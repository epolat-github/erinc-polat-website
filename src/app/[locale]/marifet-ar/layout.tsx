import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

// Legacy Marifet demo; reachable by direct link but kept out of search results.
export const metadata: Metadata = {
    title: "Marifet demo",
    robots: { index: false, follow: false },
};

export default async function MarifetLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    setRequestLocale((await params).locale);
    return children;
}
