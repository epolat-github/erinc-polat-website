"use client";

import AmbientVideo from "@/components/AmbientVideo";
import { Box } from "@mui/material";
import Image from "next/image";
import { useEffect, useState } from "react";

type Screen = {
    src: string;
    width: number;
    height: number;
    /** `back` phones sit lower and are the ones phones-only layouts drop. */
    kind: "window" | "front" | "back";
};

type Tile = {
    column: -1 | 0 | 1;
    row: -1 | 0 | 1;
    background: string;
    screens?: Screen[];
    video?: { src: string; poster: string; width: number; height: number };
};

const glow = (from: string, to: string) => `radial-gradient(80% 90% at 50% 100%, ${from}, ${to} 70%)`;

// The eight tiles around the hero, which is the middle one.
const tiles: Tile[] = [
    {
        column: -1, row: -1, background: glow("#C0DCC6", "#EAF3EC"),
        screens: [{ src: "/home/phones/quartiers-devices.webp", width: 546, height: 1127, kind: "front" }],
    },
    {
        column: 0, row: -1, background: glow("#FFCFA6", "#FFF1E5"),
        screens: [{ src: "/home/jourlay-reservation.webp", width: 1500, height: 969, kind: "window" }],
    },
    {
        column: 1, row: -1, background: "#EFEAFF",
        video: { src: "/home/fitlit-dial.mp4", poster: "/home/fitlit-dial-poster.jpg", width: 716, height: 610 },
    },
    {
        column: -1, row: 0, background: glow("#CFC4FF", "#F0ECFF"),
        screens: [
            { src: "/home/phones/fitlit-exercise.webp", width: 760, height: 1577, kind: "back" },
            { src: "/home/phones/fitlit-nutrition.webp", width: 760, height: 1577, kind: "front" },
        ],
    },
    {
        column: 1, row: 0, background: glow("#B5E0FB", "#E8F5FE"),
        screens: [
            { src: "/home/phones/actio-events.webp", width: 700, height: 1446, kind: "back" },
            { src: "/home/phones/actio-qr-login.webp", width: 640, height: 1322, kind: "front" },
        ],
    },
    {
        column: -1, row: 1, background: glow("#E8D5C8", "#F7F0EB"),
        screens: [{ src: "/home/zeynep-home.webp", width: 1600, height: 1033, kind: "window" }],
    },
    {
        column: 0, row: 1, background: glow("#BFD4F7", "#EBF2FD"),
        screens: [{ src: "/home/atolye-home.webp", width: 1600, height: 1033, kind: "window" }],
    },
    {
        column: 1, row: 1, background: glow("#B9C7DA", "#E8EDF4"),
        screens: [{ src: "/home/access-portal.webp", width: 1200, height: 775, kind: "window" }],
    },
];

/** Keeps the screens against the edge that faces the middle tile, where the wall stays visible. */
const alignment = {
    [-1]: { justifyContent: "flex-end", paddingRight: { xs: "34px", md: "110px" } },
    0: { justifyContent: { xs: "flex-start", md: "center" }, paddingLeft: { xs: "34px", md: 0 } },
    1: { justifyContent: "flex-start", paddingLeft: { xs: "34px", md: "110px" } },
} as const;

/** On phones one screen per tile is enough: the inner one on both sides. */
const hiddenOnPhones = (column: Tile["column"], kind: Screen["kind"]) =>
    (column === -1 && kind === "back") || (column === 1 && kind === "front");

/**
 * Project screens around the hero, revealed as it shrinks. Decorative: the same projects are
 * named in the hero and in the projects section. Hidden behind the full-size hero on load, so
 * its images wait until the page is idle or the visitor starts scrolling.
 */
const ProjectWall = () => {
    const [load, setLoad] = useState(false);

    useEffect(() => {
        const start = () => setLoad(true);
        window.addEventListener("scroll", start, { once: true, passive: true });
        const timer = window.setTimeout(start, 2500);
        return () => {
            window.removeEventListener("scroll", start);
            window.clearTimeout(timer);
        };
    }, []);

    return tiles.map(({ column, row, background, screens, video }) => (
        <Box
            key={`${column}:${row}`}
            aria-hidden="true"
            sx={{
                position: "absolute",
                left: `calc((100% + var(--wall-gap)) * ${column})`,
                top: `calc((100% + var(--wall-gap)) * ${row})`,
                width: "100%",
                height: "100%",
                boxSizing: "border-box",
                display: "flex",
                alignItems: "flex-start",
                gap: { xs: "28px", md: "56px" },
                borderRadius: "var(--wall-radius)",
                overflow: "clip",
                background,
                ...(video ? {} : alignment[column]),
            }}
        >
            {video && (
                <AmbientVideo
                    {...video}
                    sx={{
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "50% 40%",
                        mixBlendMode: "multiply",
                    }}
                />
            )}
            {screens?.map(({ src, width, height, kind }) => (
                <Box
                    key={src}
                    sx={kind === "window" ? {
                        flex: "none",
                        width: { xs: 760, md: 1040 },
                        mt: { xs: "150px", md: "120px" },
                        borderRadius: "18px",
                        overflow: "hidden",
                        boxShadow: "0 0 0 2px rgba(0,0,0,.07), 0 40px 90px rgba(20,16,60,.2)",
                    } : {
                        flex: "none",
                        display: { xs: hiddenOnPhones(column, kind) ? "none" : "block", md: "block" },
                        width: { xs: 290, md: 340 },
                        mt: { xs: "150px", md: kind === "front" ? "96px" : "190px" },
                        filter: "drop-shadow(0 40px 70px rgba(20,16,60,.26))",
                    }}
                >
                    <Image
                        src={src}
                        alt=""
                        width={width}
                        height={height}
                        sizes={kind === "window" ? "828px" : "384px"}
                        quality={90}
                        loading={load ? "eager" : "lazy"}
                        style={{
                            display: "block",
                            width: "100%",
                            height: "auto",
                            borderRadius: kind === "window" ? undefined : "15.5% / 7.4%",
                        }}
                    />
                </Box>
            ))}
        </Box>
    ));
};

export default ProjectWall;
