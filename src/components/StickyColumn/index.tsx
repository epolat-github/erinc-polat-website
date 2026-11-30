"use client";

import { Stack, type StackProps } from "@mui/material";
import { useEffect, useRef } from "react";

type StickyColumnProps = StackProps & {
    /** Space kept below the column when it is taller than the viewport. */
    bottomGap?: number;
};

/**
 * Sticky column that stays fully reachable. Set `position: sticky` and `top` through `sx` as usual;
 * when the column is taller than the space below that `top`, it scrolls with the page until its
 * bottom is visible and sticks there instead, so its last items never stay hidden.
 */
const StickyColumn = ({ bottomGap = 24, children, ...props }: StickyColumnProps) => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const update = () => {
            // Clear the override first so the stylesheet `top` for the current breakpoint is read.
            element.style.top = "";
            const style = getComputedStyle(element);
            if (style.position !== "sticky") return;

            const preferredTop = Number.parseFloat(style.top) || 0;
            const available = window.innerHeight - preferredTop - bottomGap;
            if (element.offsetHeight > available) {
                element.style.top = `${window.innerHeight - element.offsetHeight - bottomGap}px`;
            }
        };

        update();
        const observer = new ResizeObserver(update);
        observer.observe(element);
        window.addEventListener("resize", update);
        return () => {
            observer.disconnect();
            window.removeEventListener("resize", update);
        };
    }, [bottomGap]);

    return (
        <Stack ref={ref} {...props}>
            {children}
        </Stack>
    );
};

export default StickyColumn;
