import { Inter } from "next/font/google";

// Kept out of `fonts.ts` so only the home page preloads it. The `opsz` axis gives large
// headings their tighter display cut through the browser's automatic optical sizing.
export const inter = Inter({
    axes: ["opsz"],
    // latin-ext carries Turkish ğ, ş, İ; preloading it avoids a fallback-font flash on TR pages.
    subsets: ["latin", "latin-ext"],
    display: "swap",
});
