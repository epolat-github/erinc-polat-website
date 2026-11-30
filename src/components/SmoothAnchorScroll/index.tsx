"use client";

import { useEffect } from "react";
import { glideToId } from "@/utils/scroll";

/**
 * Makes in-page anchor links glide to their section. One delegated listener covers plain `#id`
 * anchors and locale-aware links such as `/tr#about` while already on that page, so links stay
 * native (server components included) and need no per-link handlers. Links to another page keep
 * Next.js navigation, which opens the new page at its target without an animated scroll.
 */
export default function SmoothAnchorScroll() {
    useEffect(() => {
        const handleClick = (event: MouseEvent) => {
            if (event.defaultPrevented || event.button !== 0) return;
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            const target = event.target;
            if (!(target instanceof Element)) return;
            const anchor = target.closest<HTMLAnchorElement>("a[href]");
            if (!anchor || (anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) return;

            const url = new URL(anchor.href, window.location.href);
            const samePage = url.origin === window.location.origin
                && url.pathname.replace(/\/$/, "") === window.location.pathname.replace(/\/$/, "");
            const id = decodeURIComponent(url.hash.slice(1));
            if (!samePage || !id) return;

            // Capture phase runs before Next.js Link, which skips clicks that are already prevented.
            if (glideToId(id)) event.preventDefault();
        };

        document.addEventListener("click", handleClick, true);
        return () => document.removeEventListener("click", handleClick, true);
    }, []);

    return null;
}
