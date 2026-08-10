"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

type ThemeProviderProps = React.ComponentProps<typeof NextThemesProvider>;

/**
 * Client wrapper around `next-themes`. Applied once in the root layout so the
 * theme class on `<html>` (`light` / `.dark` / `.theme-1` / `.theme-2`) drives the CSS
 * variable tokens in `globals.css`. Light-first (design system): default is
 * `light`; `system` is not offered in the user menu.
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
