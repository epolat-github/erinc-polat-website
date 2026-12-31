"use client";

import { Box, CircularProgress, Dialog, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useLocale, useTranslations } from "next-intl";
import spacing from "@/utils/spacing";
import { MODAL_MAX_WIDTH } from "@/utils/projectImageSizes";

interface YouTubeModalProps {
    isOpen: boolean;
    onClose: () => void;
    /** The id in youtu.be/<id>; the video must be public or unlisted. */
    videoId: string;
    /** Accessible name of the dialog and the player. */
    title: string;
}

/** Height of the close button's row; it sits above the player, whose own controls fill its corners. */
const CLOSE_ROW = 56;

/**
 * YouTube player in the same blurred dark viewer as FullScreenImageModal. The player exists only
 * while the dialog is open: nothing is requested from YouTube before, and closing stops the video.
 */
const YouTubeModal: React.FC<YouTubeModalProps> = ({ isOpen, onClose, videoId, title }) => {
    const t = useTranslations("accessibility");
    const locale = useLocale();
    const margin = { xs: 8, sm: 32 };
    const width = (side: number) =>
        `min(${MODAL_MAX_WIDTH}px, calc(100vw - ${2 * side}px), calc((100dvh - ${2 * side + CLOSE_ROW}px) * 16 / 9))`;

    return (
        <Dialog
            open={isOpen}
            onClose={onClose}
            aria-label={title}
            maxWidth={false}
            PaperProps={{
                sx: {
                    width: { xs: width(margin.xs), sm: width(margin.sm) },
                    maxWidth: "none",
                    maxHeight: "none",
                    m: 0,
                    backgroundColor: "transparent",
                    boxShadow: "none",
                    overflow: "visible",
                },
            }}
            sx={{ backdropFilter: "blur(4px)" }}
        >
            <Box sx={{ height: CLOSE_ROW, display: "flex", justifyContent: "flex-end", alignItems: "flex-start" }}>
                <IconButton
                    onClick={onClose}
                    aria-label={t("close_video")}
                    sx={{
                        width: 44,
                        height: 44,
                        color: "white",
                        bgcolor: "rgba(0, 0, 0, 0.7)",
                        "&:hover": { bgcolor: "rgba(0, 0, 0, 0.85)" },
                    }}
                >
                    <CloseIcon />
                </IconButton>
            </Box>
            <Box
                sx={{
                    position: "relative",
                    aspectRatio: "16 / 9",
                    borderRadius: { xs: "12px", sm: spacing.small },
                    overflow: "hidden",
                    backgroundColor: "#000",
                    color: "white",
                    display: "grid",
                    placeItems: "center",
                }}
            >
                <CircularProgress color="inherit" aria-label={t("loading_video")} />
                <iframe
                    src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1&hl=${locale}`}
                    title={title}
                    allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                    allowFullScreen
                    // YouTube refuses to play embeds that arrive without a referrer.
                    referrerPolicy="strict-origin-when-cross-origin"
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
                />
            </Box>
        </Dialog>
    );
};

export default YouTubeModal;
