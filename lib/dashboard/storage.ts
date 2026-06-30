import { getFeatureDefinition } from "@/lib/dashboard/features";
import {
  DEFAULT_DASHBOARD_CONFIG,
  type DashboardCardConfig,
  type DashboardConfig,
  type FeatureSlug,
} from "@/lib/dashboard/types";

export const DASHBOARD_CONFIG_STORAGE_KEY = "lifekit-dashboard-config";
export const SIDEBAR_OPEN_STORAGE_KEY = "lifekit-sidebar-open";

export function createDashboardCardId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `dashboard-card-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createDashboardCard(
  featureSlug: FeatureSlug,
): DashboardCardConfig {
  const feature = getFeatureDefinition(featureSlug);

  return {
    id: createDashboardCardId(),
    featureSlug,
    title: feature.defaultTitle,
    description: feature.defaultDescription,
    backgroundColor: "default",
    iconId: feature.defaultIconId,
  };
}

export function readDashboardConfig(): DashboardConfig {
  if (typeof window === "undefined") {
    return DEFAULT_DASHBOARD_CONFIG;
  }

  try {
    const raw = localStorage.getItem(DASHBOARD_CONFIG_STORAGE_KEY);
    if (!raw) {
      return DEFAULT_DASHBOARD_CONFIG;
    }

    const parsed = JSON.parse(raw) as Partial<DashboardConfig>;
    return {
      cards: parsed.cards ?? [],
    };
  } catch {
    return DEFAULT_DASHBOARD_CONFIG;
  }
}

export function writeDashboardConfig(config: DashboardConfig) {
  try {
    localStorage.setItem(DASHBOARD_CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // localStorage may be unavailable
  }
}

export function readSidebarOpen(): boolean {
  if (typeof window === "undefined") {
    return true;
  }

  try {
    const raw = localStorage.getItem(SIDEBAR_OPEN_STORAGE_KEY);
    if (raw === null) {
      return true;
    }

    return raw === "true";
  } catch {
    return true;
  }
}

export function writeSidebarOpen(open: boolean) {
  try {
    localStorage.setItem(SIDEBAR_OPEN_STORAGE_KEY, String(open));
  } catch {
    // localStorage may be unavailable
  }
}

export function addDashboardCard(
  config: DashboardConfig,
  featureSlug: FeatureSlug,
): DashboardConfig {
  return {
    cards: [...config.cards, createDashboardCard(featureSlug)],
  };
}

export function updateDashboardCard(
  config: DashboardConfig,
  cardId: string,
  updates: Partial<DashboardCardConfig>,
): DashboardConfig {
  return {
    cards: config.cards.map((card) =>
      card.id === cardId ? { ...card, ...updates, id: card.id } : card,
    ),
  };
}

export function removeDashboardCard(
  config: DashboardConfig,
  cardId: string,
): DashboardConfig {
  return {
    cards: config.cards.filter((card) => card.id !== cardId),
  };
}

export function moveDashboardCard(
  config: DashboardConfig,
  cardId: string,
  direction: "up" | "down",
): DashboardConfig {
  const index = config.cards.findIndex((card) => card.id === cardId);

  if (index === -1) {
    return config;
  }

  const targetIndex = direction === "up" ? index - 1 : index + 1;

  if (targetIndex < 0 || targetIndex >= config.cards.length) {
    return config;
  }

  const cards = [...config.cards];
  const [moved] = cards.splice(index, 1);
  cards.splice(targetIndex, 0, moved);

  return { cards };
}
