import { Box } from "@mui/material";
import { getTranslations } from "next-intl/server";

import { homeColors, homeContainerSx, homeHeadingSx } from "@/utils/homeStyles";
import ProcessStage from "./ProcessStage";

const ProcessSection = async () => {
    const t = await getTranslations("process_section");

    return (
        <Box
            component="section"
            id="process"
            aria-labelledby="process-title"
            sx={{
                backgroundColor: homeColors.softSurface,
                color: homeColors.ink,
            }}
        >
            <Box
                sx={{
                    ...homeContainerSx,
                    px: { xs: "20px", sm: 3 },
                    pt: { xs: "72px", md: "120px" },
                    pb: { xs: "72px", md: "128px" },
                }}
            >
                <Box
                    component="h2"
                    id="process-title"
                    sx={{
                        ...homeHeadingSx,
                        fontSize: "clamp(30px, 3.6vw, 46px)",
                        textAlign: "center",
                    }}
                >
                    {t("title")}
                </Box>
                <ProcessStage />
            </Box>
        </Box>
    );
};

export default ProcessSection;
