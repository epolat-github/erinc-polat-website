export interface AssetImage {
    url: string;
    alt: string;
}

interface AssetRowBase {
    type: "SINGLE" | "MULTIPLE";
}

interface AssetRowSingle extends AssetRowBase {
    type: "SINGLE";
    image: AssetImage;
}

interface AssetRowMultiple extends AssetRowBase {
    type: "MULTIPLE";
    images: AssetImage[];
}

export type AssetRow = AssetRowSingle | AssetRowMultiple;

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
