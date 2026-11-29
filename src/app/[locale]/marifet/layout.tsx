import type { Metadata } from "next";

// Legacy Marifet demo; reachable by direct link but kept out of search results.
export const metadata: Metadata = {
    title: "Marifet demo",
    robots: { index: false, follow: false },
};

export default function MarifetLayout({ children }: { children: React.ReactNode }) {
    return children;
}
