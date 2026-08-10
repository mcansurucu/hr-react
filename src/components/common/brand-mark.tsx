"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";

/**
 * Header brand mark. Default themes keep the compact “H” + wordmark text;
 * Theme 1 / Theme 2 swap in the full `humanore-logo.svg` wordmark from `/public`.
 * Theme 2 uses a light wordmark fill so it stays readable on the navy `#2d2d5c` canvas.
 */
export function BrandMark() {
  const t = useTranslations("common");
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const useBrandLogo =
    mounted && (theme === "theme-1" || theme === "theme-2");

  if (useBrandLogo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- static SVG from /public
      <img
        src={
          theme === "theme-2"
            ? "/humanore-logo-on-dark.svg"
            : "/humanore-logo.svg"
        }
        alt=""
        aria-hidden="true"
        className="h-7 w-auto"
      />
    );
  }

  return (
    <>
      <span
        aria-hidden="true"
        className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md text-sm"
      >
        H
      </span>
      {t("appName")}
    </>
  );
}
