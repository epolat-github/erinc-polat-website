"use client";

import { ButtonBase } from "@mui/material";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { semanticColors } from "@/utils/colors";

interface LanguageSelectorProps {
    /** Light colors for a dark surface, such as the home page hero. */
    light?: boolean;
}

const LanguageSelector = ({ light = false }: LanguageSelectorProps) => {
    const locale = useLocale();
    const t = useTranslations("accessibility");
    const pathname = usePathname();

    const nextLocale = locale === "en" ? "tr" : "en";

    return (
        <ButtonBase
            component={Link}
            href={pathname}
            locale={nextLocale}
            hrefLang={nextLocale}
            replace
            disableRipple
            aria-label={
                nextLocale === "tr"
                    ? t("switch_to_turkish")
                    : t("switch_to_english")
            }
            sx={{
                minWidth: 44,
                minHeight: 44,
                fontFamily: "inherit",
                fontSize: 14,
                fontWeight: 600,
                color: light ? "rgba(255, 255, 255, 0.78)" : semanticColors.textPrimary,
                borderRadius: 1,
                "&:hover": {
                    color: light ? "#FFFFFF" : semanticColors.textPrimary,
                    backgroundColor: light ? "rgba(160, 175, 200, 0.16)" : semanticColors.surface,
                },
            }}
        >
            {locale.toUpperCase()}
        </ButtonBase>
    );
};

export default LanguageSelector;
