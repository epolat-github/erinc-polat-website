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
}

interface AssetRowBase {
    type: "SINGLE" | "MULTIPLE" | "VIDEO";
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

export type AssetRow = AssetRowSingle | AssetRowMultiple | AssetRowVideo;

export interface Project {
    slug: string;
    title: string;
    /** Short name for cards, e.g. "Actio". */
    name: string;
    /** Project type shown above the card title, e.g. "Mobile app · iOS and Android". */
    category: string;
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
