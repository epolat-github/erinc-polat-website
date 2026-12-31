export interface AssetImage {
    url: string;
    alt: string;
}

export interface AssetVideo {
    /** MP4 (H.264) under public/, e.g. "/projects/jourlay/jourlay-showcase.mp4". */
    url: string;
    /** Still image shown before the video plays. */
    poster: string;
    /** Accessible label describing what the video shows. */
    label: string;
    /** The MP4 has a soundtrack worth hearing; adds the "watch with sound" button. */
    hasSound?: boolean;
    /** Portrait 4:5 cut of the same video for phones (below 600px), where 16:9 is too small. */
    mobile?: { url: string; poster: string };
    /** YouTube id of the full-length cut; adds the "watch full video" button, which plays it in a dialog. */
    fullVideoId?: string;
}

interface AssetRowBase {
    type: "SINGLE" | "MULTIPLE" | "VIDEO" | "CLIPS";
}

interface AssetRowSingle extends AssetRowBase {
    type: "SINGLE";
    image: AssetImage;
}

interface AssetRowMultiple extends AssetRowBase {
    type: "MULTIPLE";
    images: AssetImage[];
}

interface AssetRowVideo extends AssetRowBase {
    type: "VIDEO";
    video: AssetVideo;
}

/** Short portrait (9:16) loops of single moments, side by side. */
interface AssetRowClips extends AssetRowBase {
    type: "CLIPS";
    clips: AssetVideo[];
}

export type AssetRow = AssetRowSingle | AssetRowMultiple | AssetRowVideo | AssetRowClips;

export interface Project {
    slug: string;
    title: string;
    /** Short name for cards, e.g. "Actio". */
    name: string;
    /** The owner's role, shown on cards. Omit when it is not documented. */
    role?: string;
    /** One verified result for cards. Only facts from the owner's CV or the project itself. */
    highlight?: string;
    /** Two or three main technologies for cards; `tags` keeps the full list. */
    stack: string[];
    summary: string;
    seoDescription: string;
    featuredImages: AssetImage[];
    paragraphs: string[];
    assetRows: AssetRow[];
    tags: string[];
    projectUrl?: string;
}
