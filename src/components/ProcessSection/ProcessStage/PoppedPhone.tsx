import { Box, keyframes, type SxProps, type Theme } from "@mui/material";
import Image from "next/image";

import { fillImageStyle, playIn, riseIn, u } from "./stageStyles";

interface PhoneCard {
    src: string;
    width: number;
    height: number;
    /** Where the card sits on the screen, in percent of the phone. */
    left: number;
    top: number;
    slotWidth: number;
    slotHeight: number;
    /** How far it comes out, in phone units, and how much it grows. */
    x: number;
    y: number;
    scale: number;
}

interface PoppedPhoneProps {
    src: string;
    width: number;
    height: number;
    cards: PhoneCard[];
    /** Colors of the empty slots the cards leave behind. */
    ghost: { border: string; background: string };
    order?: number;
    loading?: "eager" | "lazy";
    sx?: SxProps<Theme>;
}

// The card starts in its slot on the screen and ends at its own transform.
const pop = keyframes`
    0% { opacity: 0; transform: none; }
    20% { opacity: 1; }
`;

const appear = keyframes`
    from { opacity: 0; }
`;

/** A phone whose cards come out of the screen and leave dashed outlines in their place. */
const PoppedPhone = ({ src, width, height, cards, ghost, order, loading, sx = [] }: PoppedPhoneProps) => (
    <Box
        sx={[
            { position: "absolute", width: u(312), aspectRatio: "660 / 1361" },
            riseIn(order),
            ...(Array.isArray(sx) ? sx : [sx]),
        ]}
    >
        <Image
            src={src}
            alt=""
            width={width}
            height={height}
            sizes="430px"
            quality={90}
            loading={loading}
            style={{ ...fillImageStyle, filter: "drop-shadow(0 24px 30px rgba(20,16,60,.26))" }}
        />
        {cards.map((card, index) => (
            <Box
                key={card.src}
                sx={[
                    {
                        position: "absolute",
                        left: `${card.left - 0.3}%`,
                        top: `${card.top - 0.15}%`,
                        width: `${card.slotWidth}%`,
                        height: `${card.slotHeight}%`,
                        boxSizing: "border-box",
                        border: `1.5px dashed ${ghost.border}`,
                        borderRadius: u(12),
                        backgroundColor: ghost.background,
                    },
                    playIn(`${appear} 0.25s ease ${0.06 + index * 0.05}s backwards`),
                ]}
            />
        ))}
        {cards.map((card, index) => (
            <Box
                key={card.src}
                sx={[
                    {
                        position: "absolute",
                        left: `${card.left}%`,
                        top: `${card.top}%`,
                        width: `${card.slotWidth - 0.6}%`,
                        borderRadius: u(11),
                        overflow: "hidden",
                        boxShadow: `0 ${u(18)} ${u(44)} rgba(20,16,60,.24)`,
                        transform: `translate(${u(card.x)}, ${u(card.y)}) scale(${card.scale})`,
                    },
                    playIn(`${pop} 0.55s cubic-bezier(.2,.8,.2,1) ${0.06 + index * 0.05}s backwards`),
                ]}
            >
                <Image
                    src={card.src}
                    alt=""
                    width={card.width}
                    height={card.height}
                    sizes={card.slotWidth > 60 ? "460px" : "240px"}
                    quality={90}
                    loading={loading}
                    // The crops carry a hairline of the white screen around them; push it out of view.
                    style={{ ...fillImageStyle, transform: "scale(1.025)" }}
                />
            </Box>
        ))}
    </Box>
);

export default PoppedPhone;
