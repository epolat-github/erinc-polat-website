import spacing from "@/utils/spacing";
import { Stack } from "@mui/material";
import type { AssetVideo } from "@/types/project.type";
import VideoRow from "../VideoRow";

/** Portrait clips in the same frames and row height as MultipleImageRow; stacked and taller on phones. */
const ClipsRow: React.FC<{ clips: AssetVideo[] }> = ({ clips }) => (
    <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={spacing.tiny}
        sx={{ width: "100%", height: { xs: "auto", sm: "clamp(280px, 45vw, 640px)" } }}
    >
        {clips.map((clip) => (
            <VideoRow
                key={clip.url}
                {...clip}
                clip
                containerStyle={{
                    aspectRatio: "auto",
                    height: { xs: "clamp(400px, 125vw, 600px)", sm: "100%" },
                    width: "100%",
                    mx: 0,
                    minWidth: 0,
                    flex: { sm: 1 },
                    borderRadius: "12px",
                }}
            />
        ))}
    </Stack>
);

export default ClipsRow;
