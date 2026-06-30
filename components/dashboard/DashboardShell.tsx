"use client";

import { AppSidebar } from "@/components/dashboard/AppSidebar";
import { DashboardShellContext } from "@/components/dashboard/DashboardShellContext";
import { readDashboardConfig, readSidebarOpen, writeSidebarOpen } from "@/lib/dashboard/storage";
import type { DashboardConfig } from "@/lib/dashboard/types";
import type { ReactNode } from "react";
import { useCallback, useEffect, useState } from "react";

type DashboardShellProps = {
  children: ReactNode;
};

export function DashboardShell({ children }: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [config, setConfig] = useState<DashboardConfig>({ cards: [] });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setSidebarOpen(readSidebarOpen());
    setConfig(readDashboardConfig());
    setMounted(true);

    function handleStorage(event: StorageEvent) {
      if (event.key === "lifekit-dashboard-config" && event.newValue) {
        try {
          setConfig(JSON.parse(event.newValue) as DashboardConfig);
        } catch {
          // ignore invalid storage payloads
        }
      }
    }

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    function refreshConfig() {
      setConfig(readDashboardConfig());
    }

    window.addEventListener("lifekit-dashboard-updated", refreshConfig);
    return () => window.removeEventListener("lifekit-dashboard-updated", refreshConfig);
  }, [mounted]);

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((current) => {
      const next = !current;
      writeSidebarOpen(next);
      return next;
    });
  }, []);

  if (!mounted) {
    return <div className="app-shell app-shell-loading">{children}</div>;
  }

  return (
    <DashboardShellContext.Provider value={{ sidebarOpen, toggleSidebar }}>
      <div
        className={`app-shell${sidebarOpen ? " app-shell-sidebar-open" : " app-shell-sidebar-collapsed"}`}
      >
        <AppSidebar open={sidebarOpen} cards={config.cards} onToggle={toggleSidebar} />
        <div className="app-shell-main">{children}</div>
      </div>
    </DashboardShellContext.Provider>
  );
}
