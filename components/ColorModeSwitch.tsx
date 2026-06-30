"use client";

import { writeStoredColorMode, type StoredColorMode } from "@/lib/color-mode";
import { MoonIcon, SunIcon } from "@primer/octicons-react";
import { IconButton, useTheme } from "@primer/react";

export function ColorModeSwitch() {
  const { resolvedColorMode, setColorMode } = useTheme();
  const isDark =
    resolvedColorMode === "night" || resolvedColorMode === "dark";

  function toggleColorMode() {
    const next: StoredColorMode = isDark ? "day" : "night";
    setColorMode(next);
    writeStoredColorMode(next);
  }

  return (
    <IconButton
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      icon={isDark ? SunIcon : MoonIcon}
      variant="invisible"
      onClick={toggleColorMode}
    />
  );
}
