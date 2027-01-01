import { Onest } from "next/font/google";

/** The site's font, set through the MUI theme. Variable, so every weight comes from the same files. */
export const onest = Onest({
    // latin-ext carries Turkish ğ, ş, İ; preloading it avoids a fallback-font flash on TR pages.
    subsets: ["latin", "latin-ext"],
    display: "swap",
});
