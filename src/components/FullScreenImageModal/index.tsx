"use client";

import {
    Box,
    CircularProgress,
    Dialog,
    DialogContent,
    IconButton,
    Typography,
} from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CloseIcon from "@mui/icons-material/Close";
import Image from "next/image";
import { useTranslations } from "next-intl";
import spacing from "@/utils/spacing";
import { useEffect, useRef, useState } from "react";
import {
    containedRect,
    findThumbnail,
    flyImage,
    isOnScreen,
    paintedRect,
    prefersReducedMotion,
    SHARED_CLOSE_MS,
    SHARED_OPEN_MS,
} from "@/utils/sharedImageTransition";
import { getModalImageSizes, MODAL_MAX_WIDTH } from "@/utils/projectImageSizes";

type HiddenThumbnail = { current: HTMLImageElement | null };

const showThumbnail = (hidden: HiddenThumbnail) => {
    if (hidden.current) hidden.current.style.visibility = "";
    hidden.current = null;
};

const hideThumbnail = (hidden: HiddenThumbnail, thumbnail: HTMLImageElement | null) => {
    if (thumbnail === hidden.current) return;
    showThumbnail(hidden);
    if (!thumbnail) return;
    thumbnail.style.visibility = "hidden";
    hidden.current = thumbnail;
};

const navigationButtonSx = {
    color: "white",
    bgcolor: "rgba(0, 0, 0, 0.7)",
    width: 44,
    height: 44,
    "&:hover": { bgcolor: "rgba(0, 0, 0, 0.85)" },
};

interface FullScreenImageModalType {
    onClose: () => void;
    imageUrl?: string;
    isOpen: boolean;
    alt?: string;
    previewUrl?: string;
    navigation?: {
        index: number;
        count: number;
        onPrevious: () => void;
        onNext: () => void;
    };
}

// Mounted inside Dialog so each opening starts with its own loading state.
const ModalImage = ({ imageUrl, previewUrl, alt, controlsHeight }: {
    imageUrl: string;
    previewUrl?: string;
    alt: string;
    controlsHeight: number;
}) => {
    const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
    const t = useTranslations("accessibility");
    const loaded = status === "loaded";
    return (
        <>
            {!previewUrl && status !== "loaded" && (
                <Box sx={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: "white" }}>
                    {status === "loading" ? (
                        <CircularProgress color="inherit" aria-label={t("loading_image")} />
                    ) : (
                        <Typography role="alert">{t("image_load_error")}</Typography>
                    )}
                </Box>
            )}
            {previewUrl && !loaded && (
                <Image
                    src={previewUrl}
                    data-modal-image="preview"
                    alt=""
                    aria-hidden="true"
                    unoptimized
                    fill
                    style={{ objectFit: "contain" }}
                />
            )}
            <Image
                src={imageUrl}
                data-modal-image={loaded ? "full" : "loading"}
                alt={alt}
                fill
                quality={90}
                sizes={getModalImageSizes(imageUrl, controlsHeight)}
                loading="eager"
                fetchPriority="high"
                onLoad={() => setStatus("loaded")}
                onError={() => setStatus("error")}
                style={{
                    objectFit: "contain",
                    opacity: loaded ? 1 : 0,
                }}
            />
        </>
    );
};

const FullScreenImageModal: React.FC<FullScreenImageModalType> = (props) => {
    const { onClose, imageUrl, isOpen, alt, previewUrl, navigation } = props;
    const canNavigate = navigation && navigation.count > 1;
    const controlsHeight = canNavigate ? 56 : 0;
    const t = useTranslations("accessibility");

    // Shared element transition: the image flies from its gallery thumbnail into the viewer and
    // back. The viewer's own image stays hidden while a copy is in flight.
    const [frame, setFrame] = useState<HTMLDivElement | null>(null);
    const [flight, setFlight] = useState<"none" | "opening" | "closing">("none");
    const inFlight = useRef(false);

    // The open image's gallery thumbnail stays hidden until the viewer has fully closed, so the
    // image reads as one element that moved into the viewer. Navigating hides the new one instead.
    const hiddenThumbnail = useRef<HTMLImageElement | null>(null);

    // Start the opening flight in the same render the viewer opens, so its image never shows
    // before the copy covers it. Only a loaded thumbnail (previewUrl) has something to fly.
    const [wasOpen, setWasOpen] = useState(isOpen);
    if (isOpen !== wasOpen) {
        setWasOpen(isOpen);
        if (isOpen && previewUrl && !prefersReducedMotion()) setFlight("opening");
    }

    useEffect(() => {
        if (isOpen && imageUrl) hideThumbnail(hiddenThumbnail, findThumbnail(imageUrl));
        // A closing flight shows the thumbnail itself when the copy lands.
        else if (!isOpen && flight !== "closing") showThumbnail(hiddenThumbnail);
    }, [isOpen, imageUrl, flight]);

    // Never leave a gallery image hidden if the viewer unmounts mid-way.
    useEffect(() => () => showThumbnail(hiddenThumbnail), []);

    useEffect(() => {
        if (flight !== "opening" || !frame || !imageUrl || !previewUrl || inFlight.current) return;
        const thumbnail = findThumbnail(imageUrl);
        const from = thumbnail && paintedRect(thumbnail);
        if (!thumbnail || !from) {
            requestAnimationFrame(() => setFlight("none"));
            return;
        }
        inFlight.current = true;
        const to = containedRect(frame.getBoundingClientRect(), from.width / from.height);
        const copy = flyImage(previewUrl, from, to, SHARED_OPEN_MS);
        copy.finished.then(() => {
            inFlight.current = false;
            setFlight("none");
            // Remove the copy after the viewer's image has painted in the same place.
            requestAnimationFrame(() => requestAnimationFrame(() => copy.remove()));
        });
    }, [flight, frame, imageUrl, previewUrl]);

    const close = () => {
        const thumbnail = imageUrl ? findThumbnail(imageUrl) : null;
        const target = thumbnail && paintedRect(thumbnail);
        const shown = frame?.querySelector<HTMLImageElement>('img[data-modal-image="full"]') ??
            frame?.querySelector<HTMLImageElement>('img[data-modal-image="preview"]');
        const from = shown && paintedRect(shown);
        if (prefersReducedMotion() || flight !== "none" || !thumbnail || !target || !shown || !from ||
            !isOnScreen(target)) {
            onClose();
            return;
        }
        setFlight("closing");
        const copy = flyImage(shown.currentSrc, from, target, SHARED_CLOSE_MS);
        onClose();
        copy.finished.then(() => {
            showThumbnail(hiddenThumbnail);
            requestAnimationFrame(() => copy.remove());
            setFlight("none");
        });
    };

    return (
        <Dialog
            open={isOpen}
            onClose={close}
            transitionDuration={{ enter: SHARED_OPEN_MS, exit: 300 }}
            onKeyDown={(event) => {
                if (!isOpen || !canNavigate || event.altKey || event.ctrlKey ||
                    event.metaKey || event.shiftKey) return;
                if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                    event.preventDefault();
                    if (event.key === "ArrowLeft") navigation.onPrevious();
                    else navigation.onNext();
                }
            }}
            fullWidth
            // Wider than any gallery slot so opening an image actually enlarges it (MODAL_MAX_WIDTH).
            maxWidth={false}
            PaperProps={{
                sx: {
                    width: `min(${MODAL_MAX_WIDTH}px, calc(100vw - 64px))`,
                    maxWidth: "none",
                    backgroundColor: "transparent",
                    boxShadow: "none",
                },
            }}
            sx={{
                backdropFilter: "blur(4px)",
            }}
        >
            <IconButton
                onClick={close}
                aria-label={t("close_image")}
                sx={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    color: "white",
                    bgcolor: "rgba(0, 0, 0, 0.7)",
                    zIndex: 999,
                }}
            >
                <CloseIcon />
            </IconButton>
            <DialogContent
                sx={{
                    backgroundColor: "transparent",
                    padding: 0,
                    height: `min(calc(90vh - ${controlsHeight}px), calc(100dvh - ${64 + controlsHeight}px))`,
                    flexShrink: 0,
                }}
            >
                <Box
                    ref={setFrame}
                    sx={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        borderRadius: spacing.small,
                        overflow: "hidden",
                        // Hidden while the shared copy is flying in or out.
                        opacity: flight === "none" ? 1 : 0,
                    }}
                >
                    {imageUrl && (
                        <ModalImage
                            key={imageUrl}
                            imageUrl={imageUrl}
                            previewUrl={previewUrl}
                            controlsHeight={controlsHeight}
                            alt={alt ?? t("project_image")}
                        />
                    )}
                </Box>
            </DialogContent>
            {canNavigate && (
                <Box sx={{
                    height: 56,
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 2,
                }}>
                    <IconButton
                        onClick={navigation.onPrevious}
                        aria-label={t("previous_image")}
                        sx={navigationButtonSx}
                    >
                        <ChevronLeftIcon />
                    </IconButton>
                    <Box
                        component="span"
                        role="status"
                        aria-live="polite"
                        aria-atomic="true"
                        aria-label={t("image_position", { current: navigation.index + 1, total: navigation.count })}
                        sx={{
                            color: "white",
                            bgcolor: "rgba(0, 0, 0, 0.7)",
                            borderRadius: "12px",
                            px: 2,
                            py: 1,
                            fontVariantNumeric: "tabular-nums",
                        }}
                    >
                        {navigation.index + 1} / {navigation.count}
                    </Box>
                    <IconButton
                        onClick={navigation.onNext}
                        aria-label={t("next_image")}
                        sx={navigationButtonSx}
                    >
                        <ChevronRightIcon />
                    </IconButton>
                </Box>
            )}
        </Dialog>
    );
};

export default FullScreenImageModal;
