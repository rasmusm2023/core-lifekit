"use client";

import { createContext, useContext } from "react";

type DashboardShellContextValue = {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
};

export const DashboardShellContext = createContext<DashboardShellContextValue>({
  sidebarOpen: true,
  toggleSidebar: () => undefined,
});

export function useDashboardShell() {
  return useContext(DashboardShellContext);
}
