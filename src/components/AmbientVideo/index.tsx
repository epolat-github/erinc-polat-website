"use client";

import { Box, type SxProps, type Theme } from "@mui/material";
import { useEffect, useRef, useState } from "react";

interface AmbientVideoProps {
    /** H.264 file, which every browser plays. */
    src: string;
    /** Same clip as AV1: sharper at a smaller size, used where the browser supports it. */
    av1Src?: string;
    poster: string;
    width: number;
    height: number;
    /** Describes the clip. Leave it out for decoration, which is then hidden from assistive technology. */
    label?: string;
    /** Puts the poster in the server HTML, for a video visible on load. */
    eager?: boolean;
    sx?: SxProps<Theme>;
}

/**
 * Silent looping screen recording without controls. The poster loads shortly before the video
 * scrolls into view and the file only once it is visible; it pauses whenever it is off screen.
 * With reduced motion it stays on the poster. Use `VideoRow` for a video the visitor controls.
 */
const AmbientVideo = ({ src, av1Src, poster, width, height, label, eager = false, sx = [] }: AmbientVideoProps) => {
    const ref = useRef<HTMLVideoElement>(null);
    const [near, setNear] = useState(eager);

    useEffect(() => {
        const video = ref.current;
        if (!video) return;
        // Autoplay needs the property; React does not write `muted` into server HTML.
        video.muted = true;

        const nearObserver = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            setNear(true);
            nearObserver.disconnect();
        }, { rootMargin: "600px" });
        nearObserver.observe(video);

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let visible = false;
        const sync = () => {
            if (visible && !reducedMotion.matches) video.play().catch(() => {});
            else video.pause();
        };
        const visibleObserver = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
        });
        visibleObserver.observe(video);
        reducedMotion.addEventListener("change", sync);

        return () => {
            nearObserver.disconnect();
            visibleObserver.disconnect();
            reducedMotion.removeEventListener("change", sync);
        };
    }, []);

    return (
        <Box
            component="video"
            ref={ref}
            poster={near ? poster : undefined}
            width={width}
            height={height}
            muted
            loop
            playsInline
            disablePictureInPicture
            preload="none"
            aria-label={label}
            aria-hidden={label ? undefined : true}
            sx={[
                { display: "block", width: "100%", height: "auto" },
                ...(Array.isArray(sx) ? sx : [sx]),
            ]}
        >
            {av1Src && <source src={av1Src} type={'video/mp4; codecs="av01.0.09M.08"'} />}
            <source src={src} type="video/mp4" />
        </Box>
    );
};

export default AmbientVideo;
