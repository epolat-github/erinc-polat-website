import { Box, keyframes, useMediaQuery } from "@mui/material";
import { useTranslations } from "next-intl";
import Image from "next/image";
import type { ReactNode } from "react";

import colors from "@/utils/colors";
import { homeColors } from "@/utils/homeStyles";
import { playIn, rise, riseIn } from "./stageStyles";

const techNames = ["Gemini", "Whisper", "Ollama", "PaddleOCR"];

// Widths that make the four marks look equally large; their own proportions differ.
const services = [
    { name: "Google Play", src: "/home/process/google-play.webp", width: 90, height: 18 },
    { name: "App Store", src: "/home/process/app-store.webp", width: 28, height: 28 },
    { name: "Google Analytics", src: "/home/process/google-analytics.webp", width: 64, height: 22 },
    { name: "Sentry", src: "/home/process/sentry.webp", width: 77, height: 17 },
];

const waveHeights = [
    59, 37, 68, 24, 27, 86, 30, 64, 92, 25, 82, 45, 22, 29, 73, 71, 26,
    48, 29, 88, 72, 25, 90, 33, 46, 98, 98, 92, 25, 91, 92, 68, 24, 46,
];

const documentLines = ["44%", "70%", "88%", "80%", "84%"];
const documentFields = [
    { left: "58%", top: "12%", width: "32%" },
    { left: "8%", top: "29%", width: "40%" },
    { left: "52%", top: "46%", width: "40%" },
];

const wave = keyframes`
    from { transform: scaleY(0.35); }
    to { transform: scaleY(1); }
`;

const scan = keyframes`
    0% { opacity: 1; transform: translateY(0); }
    90% { opacity: 1; }
    100% { opacity: 0; transform: translateY(147px); }
`;

const appear = keyframes`
    from { opacity: 0; }
`;

const illustrationSx = {
    position: "relative",
    boxSizing: "border-box",
    minHeight: { xs: 98, md: 112 },
    mt: { xs: "11px", md: "13px" },
    borderRadius: "14px",
    overflow: "hidden",
} as const;

interface ResultRow {
    label: string;
    value: string;
    /** Marks a value the AI was not sure about. */
    needsCheck?: boolean;
}

interface ResultCardProps {
    title: string;
    order: number;
    rows: ResultRow[];
    children: ReactNode;
}

const ResultCard = ({ title, order, rows, children }: ResultCardProps) => (
    <Box
        sx={[
            {
                boxSizing: "border-box",
                flex: { xs: "0 0 252px", sm: "1 0 232px" },
                minWidth: 0,
                height: "max-content",
                p: { xs: "15px 15px 8px", md: "18px 18px 12px" },
                borderRadius: { xs: "20px", md: "24px" },
                backgroundColor: "#FFFFFF",
                color: homeColors.ink,
                scrollSnapAlign: "center",
            },
            riseIn(order),
        ]}
    >
        <Box
            component="h3"
            sx={{
                display: "flex",
                alignItems: "center",
                gap: "9px",
                m: 0,
                fontSize: 18,
                fontWeight: 600,
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
            }}
        >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="#6B4DFF">
                <path d="M9 0c.7 5 3.3 8.3 9 9-5.7.7-8.3 4-9 9-.7-5-3.3-8.3-9-9 5.7-.7 8.3-4 9-9z" />
            </svg>
            {title}
        </Box>
        {children}
        <Box component="dl" sx={{ m: 0, mt: { xs: "6px", md: "9px" } }}>
            {rows.map(({ label, value, needsCheck }, index) => (
                <Box
                    key={label}
                    sx={[
                        {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "12px",
                            minHeight: { xs: 34, md: 37 },
                            fontSize: { xs: 13.5, md: 14.5 },
                            letterSpacing: "-0.008em",
                            color: homeColors.muted,
                            "&:not(:last-of-type)": { borderBottom: "1px solid #ECECF0" },
                        },
                        playIn(`${rise} 0.35s ease ${0.45 + index * 0.16}s backwards`),
                    ]}
                >
                    <dt>{label}</dt>
                    <Box
                        component="dd"
                        sx={{
                            m: 0,
                            fontWeight: 600,
                            whiteSpace: "nowrap",
                            color: homeColors.ink,
                            ...(needsCheck && {
                                px: "10px",
                                py: "3px",
                                borderRadius: 999,
                                fontSize: 13,
                                backgroundColor: "#FFF0D1",
                                color: "#7A4B00",
                            }),
                        }}
                    >
                        {value}
                    </Box>
                </Box>
            ))}
        </Box>
    </Box>
);

interface ImprovementSceneProps {
    /** The text is always in the page; the pictures wait until the visitor reaches the stage. */
    showMedia: boolean;
}

/** AI features added to a live product, with the tools and services behind them. */
const ImprovementScene = ({ showMedia }: ImprovementSceneProps) => {
    const t = useTranslations("process_section");
    // The cards only scroll below `md`, where they need a keyboard stop.
    const scrolls = useMediaQuery("(max-width: 899.95px)");

    return (
        <>
            {showMedia && (
                // Blurred in the file: a CSS blur this large would be repainted on every transition.
                <Image
                    src="/home/contact/art-blur.webp"
                    alt=""
                    fill
                    sizes="640px"
                    loading="eager"
                    style={{ objectFit: "cover" }}
                />
            )}
            <Box
                {...(scrolls && { role: "group", tabIndex: 0, "aria-label": t("improvement_title") })}
                sx={{
                    position: "absolute",
                    display: { xs: "flex", md: "grid" },
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    alignItems: "start",
                    gap: { xs: "12px", md: "clamp(12px, 1.6vw, 18px)" },
                    inset: { xs: 0, md: "32px clamp(20px, 3.2vw, 36px) auto" },
                    p: { xs: "16px", md: 0 },
                    overflowX: { xs: "auto", md: "visible" },
                    overflowY: { xs: "hidden", md: "visible" },
                    overscrollBehaviorX: "contain",
                    scrollSnapType: { xs: "x mandatory", md: "none" },
                    scrollbarWidth: "none",
                    borderRadius: "inherit",
                    "&:focus-visible": { outline: `3px solid ${colors.primaryText}`, outlineOffset: "-3px" },
                }}
            >
                <ResultCard
                    title={t("voice_title")}
                    order={0}
                    rows={[
                        { label: t("voice_rooms_label"), value: t("voice_rooms_value") },
                        { label: t("voice_area_label"), value: t("voice_area_value") },
                        { label: t("voice_price_label"), value: t("voice_price_value") },
                        { label: t("voice_heating_label"), value: t("voice_heating_value"), needsCheck: true },
                    ]}
                >
                    <Box
                        sx={{
                            ...illustrationSx,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "space-between",
                            px: "15px",
                            py: { xs: "10px", md: "13px" },
                            background: "linear-gradient(120deg, #5B2BFF, #8C6BFF)",
                            color: "#FFFFFF",
                        }}
                    >
                        <Box
                            aria-hidden="true"
                            sx={{ display: "flex", alignItems: "center", gap: "4px", height: { xs: 26, lg: 34 } }}
                        >
                            {waveHeights.map((height, index) => (
                                <Box
                                    key={index}
                                    sx={[
                                        { flex: 1, height: `${height}%`, borderRadius: "3px", backgroundColor: "rgba(255,255,255,.92)" },
                                        // Five rounds stay under five seconds, then the voice has been heard.
                                        playIn(`${wave} 0.9s ease-in-out -${((index * 0.13) % 1.8).toFixed(2)}s 5 alternate`),
                                    ]}
                                />
                            ))}
                        </Box>
                        <Box
                            component="p"
                            sx={{ m: 0, fontSize: { xs: 12.5, lg: 13.5 }, lineHeight: 1.36, letterSpacing: "-0.011em" }}
                        >
                            {t("voice_quote")}
                        </Box>
                    </Box>
                </ResultCard>

                <ResultCard
                    title={t("document_title")}
                    order={2}
                    rows={[
                        { label: t("document_number_label"), value: t("document_number_value") },
                        { label: t("document_subtotal_label"), value: t("document_subtotal_value") },
                        { label: t("document_tax_label"), value: t("document_tax_value") },
                        { label: t("document_total_label"), value: t("document_total_value") },
                    ]}
                >
                    <Box
                        aria-hidden="true"
                        sx={{ ...illustrationSx, height: 0, display: "flex", justifyContent: "center", backgroundColor: "#E9EEF8" }}
                    >
                        <Box
                            sx={{
                                position: "relative",
                                boxSizing: "border-box",
                                width: "64%",
                                height: 150,
                                mt: "12px",
                                p: "13px 15px",
                                borderRadius: "8px 8px 0 0",
                                backgroundColor: "#FFFFFF",
                                boxShadow: "0 8px 24px rgba(30,40,80,.16)",
                            }}
                        >
                            {documentLines.map((width, index) => (
                                <Box
                                    key={width}
                                    sx={{
                                        width,
                                        height: 5,
                                        mt: index === 2 ? "15px" : 0,
                                        mb: "8px",
                                        borderRadius: "3px",
                                        backgroundColor: "#D5DAE6",
                                    }}
                                />
                            ))}
                            {documentFields.map((field, index) => (
                                <Box
                                    key={field.top}
                                    sx={[
                                        {
                                            position: "absolute",
                                            ...field,
                                            boxSizing: "content-box",
                                            height: 13,
                                            border: "2px solid #2F6BFF",
                                            borderRadius: "4px",
                                            backgroundColor: "rgba(47,107,255,.14)",
                                        },
                                        playIn(`${appear} 0.3s ease ${0.6 + index * 0.3}s backwards`),
                                    ]}
                                />
                            ))}
                            <Box
                                sx={[
                                    {
                                        position: "absolute",
                                        left: -14,
                                        right: -14,
                                        top: 0,
                                        height: 2,
                                        opacity: 0,
                                        backgroundColor: "#2F6BFF",
                                        boxShadow: "0 0 14px 3px rgba(47,107,255,.5)",
                                    },
                                    playIn(`${scan} 1.6s ease-in-out 0.2s backwards`),
                                ]}
                            />
                        </Box>
                    </Box>
                </ResultCard>

                <ResultCard
                    title={t("photo_title")}
                    order={4}
                    rows={[
                        { label: t("photo_calories_label"), value: t("photo_calories_value") },
                        { label: t("photo_carbs_label"), value: t("photo_carbs_value") },
                        { label: t("photo_protein_label"), value: t("photo_protein_value") },
                        { label: t("photo_fat_label"), value: t("photo_fat_value") },
                    ]}
                >
                    <Box sx={{ ...illustrationSx, backgroundColor: "#15131F" }}>
                        {showMedia && (
                            <Image
                                src="/home/process/meal-photo.webp"
                                alt={t("photo_alt")}
                                fill
                                sizes="480px"
                                quality={90}
                                loading="eager"
                                style={{ objectFit: "cover" }}
                            />
                        )}
                    </Box>
                </ResultCard>
            </Box>

            <Box
                sx={{
                    position: "absolute",
                    left: "clamp(20px, 3.2vw, 36px)",
                    right: "clamp(20px, 3.2vw, 36px)",
                    bottom: "20px",
                    display: { xs: "none", md: "flex" },
                    justifyContent: "space-between",
                }}
            >
                <Box sx={[{ display: "flex", gap: "8px" }, riseIn(6)]}>
                    {techNames.map((name) => (
                        <Box
                            key={name}
                            component="span"
                            sx={{
                                display: "inline-flex",
                                alignItems: "center",
                                boxSizing: "border-box",
                                height: 42,
                                px: { xs: "12px", lg: "16px" },
                                border: "1px solid rgba(255,255,255,.22)",
                                borderRadius: "13px",
                                backgroundColor: "rgba(14,13,24,.7)",
                                color: "#F5F5F7",
                                fontSize: 15,
                                fontWeight: 550,
                                letterSpacing: "-0.01em",
                            }}
                        >
                            {name}
                        </Box>
                    ))}
                </Box>
                <Box sx={[{ display: "flex", gap: "8px" }, riseIn(7)]}>
                    {services.map(({ name, src, width, height }) => (
                        <Box
                            key={name}
                            component="span"
                            sx={{
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                height: 42,
                                px: "13px",
                                borderRadius: "13px",
                                backgroundColor: "#FFFFFF",
                            }}
                        >
                            <Box component="span" sx={{ position: "relative", width, height }}>
                                {showMedia && (
                                    <Image
                                        src={src}
                                        alt={name}
                                        fill
                                        sizes="(max-width: 899.95px) 1px, 160px"
                                        quality={90}
                                        loading="eager"
                                        style={{ objectFit: "contain" }}
                                    />
                                )}
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Box>
        </>
    );
};

export default ImprovementScene;
