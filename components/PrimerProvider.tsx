"use client";

import { ThemeEffects } from "@/components/ThemeEffects";
import { BaseStyles, ThemeProvider } from "@primer/react";
import type { ReactNode } from "react";

export function PrimerProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider colorMode="day" dayScheme="light" nightScheme="dark">
      <ThemeEffects />
      <BaseStyles>{children}</BaseStyles>
    </ThemeProvider>
  );
}
