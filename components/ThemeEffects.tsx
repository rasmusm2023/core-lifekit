"use client";

import { readStoredColorMode } from "@/lib/color-mode";
import { useTheme } from "@primer/react";
import { useEffect } from "react";

export function ThemeEffects() {
  const { colorMode, dayScheme, nightScheme, resolvedColorScheme, setColorMode } =
    useTheme();

  useEffect(() => {
    const stored = readStoredColorMode();
    if (stored) {
      setColorMode(stored);
    }
  }, [setColorMode]);

  useEffect(() => {
    const root = document.documentElement;
    const mode =
      colorMode === "auto"
        ? "auto"
        : resolvedColorScheme?.includes("dark")
          ? "dark"
          : "light";

    root.setAttribute("data-color-mode", mode);
    root.setAttribute("data-light-theme", dayScheme ?? "light");
    root.setAttribute("data-dark-theme", nightScheme ?? "dark");
  }, [colorMode, dayScheme, nightScheme, resolvedColorScheme]);

  return null;
}
