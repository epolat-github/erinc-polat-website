import { Oswald } from "next/font/google";

export const oswald = Oswald({
    weight: ["300", "400", "500", "700"],
    // latin-ext carries Turkish ğ, ş, İ; preloading it avoids a fallback-font flash on TR pages.
    subsets: ["latin", "latin-ext"],
    display: "swap",
});
