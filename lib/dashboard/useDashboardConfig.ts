"use client";

import {
  addDashboardCard,
  moveDashboardCard,
  readDashboardConfig,
  removeDashboardCard,
  updateDashboardCard,
  writeDashboardConfig,
} from "@/lib/dashboard/storage";
import type {
  DashboardCardConfig,
  DashboardConfig,
  FeatureSlug,
} from "@/lib/dashboard/types";
import { useCallback, useEffect, useState } from "react";

export function useDashboardConfig() {
  const [config, setConfig] = useState<DashboardConfig | null>(null);

  useEffect(() => {
    setConfig(readDashboardConfig());
  }, []);

  const persist = useCallback((next: DashboardConfig) => {
    setConfig(next);
    writeDashboardConfig(next);
  }, []);

  const addCard = useCallback(
    (featureSlug: FeatureSlug) => {
      setConfig((current) => {
        if (!current) {
          return current;
        }

        const next = addDashboardCard(current, featureSlug);
        writeDashboardConfig(next);
        return next;
      });
    },
    [],
  );

  const updateCard = useCallback(
    (cardId: string, updates: Partial<DashboardCardConfig>) => {
      setConfig((current) => {
        if (!current) {
          return current;
        }

        const next = updateDashboardCard(current, cardId, updates);
        writeDashboardConfig(next);
        return next;
      });
    },
    [],
  );

  const removeCard = useCallback((cardId: string) => {
    setConfig((current) => {
      if (!current) {
        return current;
      }

      const next = removeDashboardCard(current, cardId);
      writeDashboardConfig(next);
      return next;
    });
  }, []);

  const moveCard = useCallback((cardId: string, direction: "up" | "down") => {
    setConfig((current) => {
      if (!current) {
        return current;
      }

      const next = moveDashboardCard(current, cardId, direction);
      writeDashboardConfig(next);
      return next;
    });
  }, []);

  return {
    config,
    isReady: config !== null,
    addCard,
    updateCard,
    removeCard,
    moveCard,
    persist,
  };
}
