"use client";

import { semanticColors } from "@/utils/colors";
import FullscreenRoundedIcon from "@mui/icons-material/FullscreenRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import { Box, BoxProps, ButtonBase, IconButton, useMediaQuery, type Theme } from "@mui/material";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import type { AssetVideo } from "@/types/project.type";
import YouTubeModal from "@/components/YouTubeModal";
import SoundButton from "./SoundButton";

interface VideoRowType extends AssetVideo {
    /** Short loop beside others: tapping always toggles playback and there is no full screen button. */
    clip?: boolean;
    containerStyle?: BoxProps["sx"];
}

type FullscreenVideo = HTMLVideoElement & {
    webkitEnterFullscreen?: () => void;
    webkitDisplayingFullscreen?: boolean;
};
type LockableOrientation = ScreenOrientation & { lock?: (orientation: "landscape") => Promise<void> };

const overlayButtonSx = {
    color: semanticColors.textPrimary,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    border: `1px solid ${semanticColors.border}`,
    backdropFilter: "blur(12px)",
} as const;

/** Same width as the theme's `sm` breakpoint, for media queries outside `sx`. */
const PHONE_QUERY = "(max-width: 599.95px)";

/**
 * Project walkthrough video in the gallery's frame, without native controls. It plays muted
 * while at least half of it is on screen and pauses when it leaves; clicking (or Enter/Space)
 * toggles playback and a visitor's own pause is kept. With reduced motion it never starts on
 * its own and shows a play icon instead. Nothing downloads before it is played. A corner button
 * opens it full screen; on phones the whole frame does, since the page is too small to read.
 * With `hasSound`, a "watch with sound" button restarts it unmuted (browsers block autoplay with
 * sound, so it takes a click) and then becomes a mute toggle. It plays in place on phones too,
 * where opening full screen also starts with sound.
 * With `mobile`, phones get that 4:5 cut and frame, and only the matching file and poster download.
 * With `fullVideoId`, a button in the bottom-right corner plays the full-length cut in a dialog.
 */
const VideoRow: React.FC<VideoRowType> = ({ url, poster, label, mobile, hasSound = false, fullVideoId, clip = false, containerStyle }) => {
    const t = useTranslations("accessibility");
    const videoRef = useRef<HTMLVideoElement>(null);
    const pausedByVisitor = useRef(false);
    const [playing, setPlaying] = useState(false);
    const [started, setStarted] = useState(false);
    const [muted, setMuted] = useState(true);
    const [soundStarted, setSoundStarted] = useState(false);
    const [fullVideoOpen, setFullVideoOpen] = useState(false);
    const resumeAfterFullVideo = useRef(false);
    const phone = useMediaQuery((theme: Theme) => theme.breakpoints.down("sm")) && !clip;

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        const onPlay = () => setPlaying(true);
        const onPause = () => setPlaying(false);
        // Also covers the volume control in the browser's own full screen player.
        const onVolumeChange = () => {
            setMuted(video.muted);
            if (!video.muted) setSoundStarted(true);
        };
        video.addEventListener("volumechange", onVolumeChange);
        video.addEventListener("play", onPlay);
        video.addEventListener("pause", onPause);
        // Native controls only while full screen, so the visitor can pause, seek and leave.
        const onFullscreenChange = () => {
            const fullscreen = document.fullscreenElement === video;
            video.controls = fullscreen;
            if (!fullscreen) screen.orientation?.unlock?.();
        };
        document.addEventListener("fullscreenchange", onFullscreenChange);
        // The first frame replaces the poster drawn behind the video (see `mobile`).
        const onPlaying = () => setStarted(true);
        video.addEventListener("playing", onPlaying);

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
            video.removeEventListener("volumechange", onVolumeChange);
            video.removeEventListener("play", onPlay);
            video.removeEventListener("pause", onPause);
            video.removeEventListener("playing", onPlaying);
            document.removeEventListener("fullscreenchange", onFullscreenChange);
        };
    }, []);

    // Browsers pick a <source> once, so pick again when the page itself changes between the phone
    // and the wide layout. Turning the phone while the video is full screen keeps the file.
    const mobileUrl = mobile?.url;
    useEffect(() => {
        const video = videoRef.current as FullscreenVideo | null;
        if (!video || !mobileUrl) return;
        const query = window.matchMedia(PHONE_QUERY);
        const onChange = () => {
            if (document.fullscreenElement === video || video.webkitDisplayingFullscreen) return;
            if (video.currentSrc.endsWith(query.matches ? mobileUrl : url)) return;
            const resume = !video.paused;
            setStarted(false);
            video.load();
            if (resume) video.play().catch(() => {});
        };
        query.addEventListener("change", onChange);
        return () => query.removeEventListener("change", onChange);
    }, [mobileUrl, url]);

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

    /** First time: from the start, so the music and the edit line up. */
    const startWithSound = (video: HTMLVideoElement) => {
        video.muted = false;
        video.currentTime = 0;
    };

    const toggleSound = () => {
        const video = videoRef.current;
        if (!video) return;
        if (soundStarted) {
            video.muted = !video.muted;
            return;
        }
        startWithSound(video);
        pausedByVisitor.current = false;
        video.play().catch(() => {});
    };

    /** This video waits behind the dialog, so the two soundtracks never overlap. */
    const openFullVideo = () => {
        const video = videoRef.current;
        resumeAfterFullVideo.current = !!video && !video.paused;
        pausedByVisitor.current = true;
        video?.pause();
        setFullVideoOpen(true);
    };

    const closeFullVideo = () => {
        setFullVideoOpen(false);
        if (!resumeAfterFullVideo.current) return;
        pausedByVisitor.current = false;
        videoRef.current?.play().catch(() => {});
    };

    const openFullscreen = () => {
        const video = videoRef.current as FullscreenVideo | null;
        if (!video) return;
        if (phone && hasSound && !soundStarted) startWithSound(video);
        pausedByVisitor.current = false;
        video.play().catch(() => {});
        if (video.requestFullscreen) {
            video.requestFullscreen()
                // Turn phones sideways for wide videos where the browser allows it (Android); iOS ignores this.
                .then(() => video.videoWidth > video.videoHeight
                    ? (screen.orientation as LockableOrientation | undefined)?.lock?.("landscape")
                    : undefined)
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
                aspectRatio: mobile ? { xs: "4 / 5", sm: "16 / 9" } : "16 / 9",
                // `poster` cannot follow the screen size, a background can.
                ...(mobile && {
                    backgroundImage: { xs: `url("${mobile.poster}")`, sm: `url("${poster}")` },
                    backgroundSize: "cover",
                }),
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
                    src={mobile ? undefined : url}
                    poster={mobile ? undefined : poster}
                    muted={muted}
                    loop
                    playsInline
                    preload="none"
                    aria-hidden
                    style={{ display: "block", width: "100%", height: "100%", objectFit: "contain", opacity: mobile && !started ? 0 : 1 }}
                >
                    {mobile && (
                        <>
                            <source src={mobile.url} type="video/mp4" media={PHONE_QUERY} />
                            <source src={url} type="video/mp4" />
                        </>
                    )}
                </video>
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
            {hasSound && (
                <SoundButton
                    text={t("watch_with_sound")}
                    ariaLabel={t(
                        !soundStarted ? "watch_with_sound_video" : muted ? "unmute_video" : "mute_video",
                        { label }
                    )}
                    collapsed={soundStarted}
                    crossed={soundStarted && muted}
                    onClick={toggleSound}
                    sx={{
                        ...overlayButtonSx,
                        position: "absolute",
                        bottom: { xs: 8, md: 12 },
                        left: { xs: 8, md: 12 },
                        "&:hover": { backgroundColor: "#FFFFFF" },
                    }}
                />
            )}
            {fullVideoId && (
                <ButtonBase
                    onClick={openFullVideo}
                    aria-haspopup="dialog"
                    aria-label={t("watch_full_video_label", { label })}
                    sx={{
                        ...overlayButtonSx,
                        position: "absolute",
                        bottom: { xs: 8, md: 12 },
                        right: { xs: 8, md: 12 },
                        height: { xs: 40, md: 44 },
                        pl: { xs: "9px", md: "11px" },
                        pr: { xs: "13px", md: "17px" },
                        gap: { xs: 0.5, sm: 1 },
                        borderRadius: "999px",
                        fontSize: { xs: 13, sm: 15 },
                        fontWeight: 600,
                        whiteSpace: "nowrap",
                        // Both pills share one row; the narrowest phones only have room for the text.
                        "@media (max-width: 359px)": { pl: "11px", pr: "11px", "& svg": { display: "none" } },
                        "&:hover": { backgroundColor: "#FFFFFF" },
                    }}
                >
                    <PlayArrowRoundedIcon />
                    {t("watch_full_video")}
                </ButtonBase>
            )}
            {!clip && <IconButton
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
            </IconButton>}
            {fullVideoId && (
                <YouTubeModal
                    isOpen={fullVideoOpen}
                    onClose={closeFullVideo}
                    videoId={fullVideoId}
                    title={label}
                />
            )}
        </Box>
    );
};

export default VideoRow;
