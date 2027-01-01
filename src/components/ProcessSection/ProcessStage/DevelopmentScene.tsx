import { Box } from "@mui/material";
import Image from "next/image";

import AmbientVideo from "@/components/AmbientVideo";
import PoppedPhone from "./PoppedPhone";
import { compact, fillImageStyle, k, riseIn, windowShadow } from "./stageStyles";

const cards = [
    { src: "/home/process/quartiers-consumption-card.webp", width: 450, height: 256, left: 8.94, top: 18.59, slotWidth: 83.02, slotHeight: 23, x: -156, y: 13, scale: 1.12 },
    { src: "/home/process/quartiers-light-card.webp", width: 229, height: 191, left: 11.36, top: 72.08, slotWidth: 42.57, slotHeight: 17.27, x: 221, y: -126, scale: 1.2 },
];

/**
 * The Jourlay site with a booking summary and Quartiers' home control screen. Mounted only shortly
 * before it opens, so its images load right away instead of waiting to become visible.
 */
const DevelopmentScene = () => (
    <>
        <Box
            sx={[
                {
                    position: "absolute",
                    left: k(56),
                    top: k(54),
                    width: k(660),
                    borderRadius: k(12),
                    overflow: "hidden",
                    boxShadow: windowShadow,
                    [compact]: { left: 20, top: 30, width: 430, borderRadius: "12px" },
                },
                riseIn(),
            ]}
        >
            <AmbientVideo
                eager
                src="/home/process/jourlay-about.mp4"
                poster="/home/process/jourlay-about-poster.jpg"
                width={1120}
                height={658}
            />
        </Box>
        <Box
            sx={[
                {
                    position: "absolute",
                    left: k(22),
                    bottom: k(-22),
                    width: k(190),
                    borderRadius: k(16),
                    overflow: "hidden",
                    boxShadow: "0 20px 50px rgba(20,16,60,.26)",
                    [compact]: { display: "none" },
                },
                riseIn(3),
            ]}
        >
            <Image
                src="/home/process/jourlay-summary.webp"
                alt=""
                width={560}
                height={712}
                sizes="(max-width: 719.95px) 1px, 304px"
                quality={90}
                loading="eager"
                style={fillImageStyle}
            />
        </Box>
        <PoppedPhone
            src="/home/phones/quartiers-home-control.webp"
            width={546}
            height={1127}
            cards={cards}
            ghost={{ border: "#9ED9D5", background: "#F0FAF9" }}
            order={1}
            loading="eager"
            sx={{ right: k(150), top: k(38), [compact]: { right: 64, top: 60 } }}
        />
    </>
);

export default DevelopmentScene;
