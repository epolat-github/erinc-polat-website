import { Box } from "@mui/material";
import Image from "next/image";

import AmbientVideo from "@/components/AmbientVideo";
import PoppedPhone from "./PoppedPhone";
import { compact, fillImageStyle, k, riseIn, u, windowShadow } from "./stageStyles";

const smallCard = { width: 549, height: 318, slotWidth: 42.27, slotHeight: 11.98, scale: 1.3 };

const cards = [
    { src: "/home/process/fitlit-weight-card.webp", width: 1134, height: 581, left: 6.97, top: 15.87, slotWidth: 86.66, slotHeight: 21.68, x: -64, y: 11, scale: 1.22 },
    { ...smallCard, src: "/home/process/fitlit-arm-card.webp", height: 317, left: 51.36, top: 51.58, x: 125, y: -243 },
    { ...smallCard, src: "/home/process/fitlit-waist-card.webp", left: 6.97, top: 38.57, x: -131, y: 100 },
    { ...smallCard, src: "/home/process/fitlit-add-card.webp", left: 51.36, top: 64.58, x: 127, y: -49 },
];

/** Fit&Lit's measurement dial, its measurements screen and the Zeynep Dikdüş site. */
const DesignScene = () => (
    <>
        <Box
            sx={[
                {
                    position: "absolute",
                    left: k(44),
                    top: k(96),
                    width: k(292),
                    height: k(250),
                    borderRadius: k(22),
                    overflow: "hidden",
                    backgroundColor: "#FFFFFF",
                    boxShadow: "0 18px 44px rgba(20,16,60,.14)",
                    [compact]: { display: "none" },
                },
                riseIn(),
            ]}
        >
            <AmbientVideo
                src="/home/fitlit-dial.mp4"
                poster="/home/fitlit-dial-poster.jpg"
                width={716}
                height={610}
                sx={{ height: "100%", objectFit: "cover" }}
            />
        </Box>
        <Box
            sx={[
                {
                    position: "absolute",
                    left: k(664),
                    top: k(78),
                    width: k(428),
                    borderRadius: k(12),
                    overflow: "hidden",
                    boxShadow: windowShadow,
                    [compact]: { display: "none" },
                },
                riseIn(1),
            ]}
        >
            <Image
                src="/home/process/zeynep-contents.webp"
                alt=""
                width={1200}
                height={775}
                sizes="690px"
                quality={90}
                style={fillImageStyle}
            />
        </Box>
        <PoppedPhone
            src="/home/phones/fitlit-measurements.webp"
            width={760}
            height={1567}
            cards={cards}
            ghost={{ border: "#C6BBFF", background: "#F7F5FF" }}
            sx={{ left: "50%", top: k(38), ml: u(-156), [compact]: { top: 30 } }}
        />
    </>
);

export default DesignScene;
