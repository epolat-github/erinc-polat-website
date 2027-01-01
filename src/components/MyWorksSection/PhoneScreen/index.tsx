import { Box, type SxProps, type Theme } from "@mui/material";
import Image from "next/image";

interface PhoneScreenProps {
    src: string;
    alt: string;
    width: number;
    height: number;
    /** Requested image width. Ask for about 1.6x the slot: small interface text turns soft otherwise. */
    sizes: string;
    /** Width and top margin of the phone on its stage. */
    sx: SxProps<Theme>;
}

/** Phone cutout on a project stage. The shadow follows the cutout, side buttons included. */
const PhoneScreen = ({ src, alt, width, height, sizes, sx }: PhoneScreenProps) => (
    <Box
        sx={[
            { flex: "none", filter: "drop-shadow(0 24px 44px rgba(20, 16, 60, 0.24))" },
            ...(Array.isArray(sx) ? sx : [sx]),
        ]}
    >
        <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            quality={90}
            style={{ display: "block", width: "100%", height: "auto" }}
        />
    </Box>
);

export default PhoneScreen;
