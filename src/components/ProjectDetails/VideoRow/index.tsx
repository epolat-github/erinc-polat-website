"use client";

import { semanticColors } from "@/utils/colors";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import { Box, BoxProps, ButtonBase } from "@mui/material";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import type { AssetVideo } from "@/types/project.type";

interface VideoRowType extends AssetVideo {
    containerStyle?: BoxProps["sx"];
}

/**
 * Project walkthrough video in the gallery's frame, without native controls. It plays muted
 * while at least half of it is on screen and pauses when it leaves; clicking (or Enter/Space)
 * toggles playback and a visitor's own pause is kept. With reduced motion it never starts on
 * its own and shows a play icon instead. Nothing downloads before it is played.
 */
const VideoRow: React.FC<VideoRowType> = ({ url, poster, label, containerStyle }) => {
    const t = useTranslations("accessibility");
    const videoRef = useRef<HTMLVideoElement>(null);
    const pausedByVisitor = useRef(false);
    const [playing, setPlaying] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        const onPlay = () => setPlaying(true);
        const onPause = () => setPlaying(false);
        video.addEventListener("play", onPlay);
        video.addEventListener("pause", onPause);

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

    return (
        <ButtonBase
            onClick={toggle}
            aria-label={t(playing ? "pause_video" : "play_video", { label })}
            sx={{
                width: "100%",
                aspectRatio: "16 / 9",
                position: "relative",
                backgroundColor: semanticColors.surfaceSubtle,
                borderRadius: "12px",
                overflow: "hidden",
                ...containerStyle,
            }}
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
                    color: semanticColors.textPrimary,
                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                    border: `1px solid ${semanticColors.border}`,
                    backdropFilter: "blur(12px)",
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
    );
};

export default VideoRow;
