"use client";

import { semanticColors } from "@/utils/colors";
import FullscreenRoundedIcon from "@mui/icons-material/FullscreenRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import { Box, BoxProps, ButtonBase, IconButton, useMediaQuery, type Theme } from "@mui/material";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import type { AssetVideo } from "@/types/project.type";

interface VideoRowType extends AssetVideo {
    containerStyle?: BoxProps["sx"];
}

type FullscreenVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };
type LockableOrientation = ScreenOrientation & { lock?: (orientation: "landscape") => Promise<void> };

const overlayButtonSx = {
    color: semanticColors.textPrimary,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    border: `1px solid ${semanticColors.border}`,
    backdropFilter: "blur(12px)",
} as const;

/**
 * Project walkthrough video in the gallery's frame, without native controls. It plays muted
 * while at least half of it is on screen and pauses when it leaves; clicking (or Enter/Space)
 * toggles playback and a visitor's own pause is kept. With reduced motion it never starts on
 * its own and shows a play icon instead. Nothing downloads before it is played. A corner button
 * opens it full screen; on phones the whole frame does, since the page is too small to read.
 */
const VideoRow: React.FC<VideoRowType> = ({ url, poster, label, containerStyle }) => {
    const t = useTranslations("accessibility");
    const videoRef = useRef<HTMLVideoElement>(null);
    const pausedByVisitor = useRef(false);
    const [playing, setPlaying] = useState(false);
    const phone = useMediaQuery((theme: Theme) => theme.breakpoints.down("sm"));

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        const onPlay = () => setPlaying(true);
        const onPause = () => setPlaying(false);
        video.addEventListener("play", onPlay);
        video.addEventListener("pause", onPause);
        // Native controls only while full screen, so the visitor can pause, seek and leave.
        const onFullscreenChange = () => {
            const fullscreen = document.fullscreenElement === video;
            video.controls = fullscreen;
            if (!fullscreen) screen.orientation?.unlock?.();
        };
        document.addEventListener("fullscreenchange", onFullscreenChange);

        let observer: IntersectionObserver | undefined;
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting && !pausedByVisitor.current) {
                        video.play().catch(() => {});
                    } else if (!entry.isIntersecting && !video.paused) {
                        video.pause();
                    }
                },
                { threshold: 0.5 }
            );
            observer.observe(video);
        }

        return () => {
            observer?.disconnect();
            video.removeEventListener("play", onPlay);
            video.removeEventListener("pause", onPause);
            document.removeEventListener("fullscreenchange", onFullscreenChange);
        };
    }, []);

    const toggle = () => {
        const video = videoRef.current;
        if (!video) return;
        if (video.paused) {
            pausedByVisitor.current = false;
            video.play().catch(() => {});
        } else {
            pausedByVisitor.current = true;
            video.pause();
        }
    };

    const openFullscreen = () => {
        const video = videoRef.current as FullscreenVideo | null;
        if (!video) return;
        pausedByVisitor.current = false;
        video.play().catch(() => {});
        if (video.requestFullscreen) {
            video.requestFullscreen()
                // Turn phones sideways where the browser allows it (Android); iOS ignores this.
                .then(() => (screen.orientation as LockableOrientation | undefined)?.lock?.("landscape"))
                .catch(() => {});
        } else {
            // iPhone Safari only supports full screen on the video element itself.
            video.webkitEnterFullscreen?.();
        }
    };

    return (
        <Box
            sx={{
                position: "relative",
                aspectRatio: "16 / 9",
                backgroundColor: semanticColors.surfaceSubtle,
                overflow: "hidden",
                // Edge to edge on phones (past the 16px page padding) for every pixel of width.
                width: { xs: "calc(100% + 32px)", sm: "100%" },
                mx: { xs: -2, sm: 0 },
                borderRadius: { xs: 0, sm: "12px" },
                ...containerStyle,
            }}
        >
            <ButtonBase
                onClick={phone ? openFullscreen : toggle}
                aria-label={phone
                    ? t("fullscreen_video", { label })
                    : t(playing ? "pause_video" : "play_video", { label })}
                sx={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            >
                <video
                    ref={videoRef}
                    src={url}
                    poster={poster}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-hidden
                    style={{ display: "block", width: "100%", height: "100%", objectFit: "contain" }}
                />
                <Box
                    aria-hidden
                    sx={{
                        position: "absolute",
                        width: { xs: 56, md: 72 },
                        height: { xs: 56, md: 72 },
                        borderRadius: "50%",
                        display: "grid",
                        placeItems: "center",
                        ...overlayButtonSx,
                        opacity: playing ? 0 : 1,
                        transform: playing ? "scale(0.9)" : "scale(1)",
                        transition: "opacity 200ms ease, transform 200ms ease",
                        pointerEvents: "none",
                        "@media (prefers-reduced-motion: reduce)": { transition: "opacity 150ms ease", transform: "none" },
                    }}
                >
                    <PlayArrowRoundedIcon sx={{ fontSize: { xs: 32, md: 40 } }} />
                </Box>
            </ButtonBase>
            <IconButton
                onClick={openFullscreen}
                aria-label={t("fullscreen_video", { label })}
                // On phones the whole frame already opens full screen; keep one control for assistive tech.
                aria-hidden={phone || undefined}
                tabIndex={phone ? -1 : undefined}
                sx={{
                    ...overlayButtonSx,
                    position: "absolute",
                    top: { xs: 8, md: 12 },
                    right: { xs: 8, md: 12 },
                    width: { xs: 40, md: 44 },
                    height: { xs: 40, md: 44 },
                    "&:hover": { backgroundColor: "#FFFFFF" },
                }}
            >
                <FullscreenRoundedIcon />
            </IconButton>
        </Box>
    );
};

export default VideoRow;
