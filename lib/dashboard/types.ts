export type FeatureSlug =
  | "workout-plan"
  | "meal-plan"
  | "recipes"
  | "todo-list"
  | "notes"
  | "habits"
  | "calendar"
  | "journal";

export type DashboardIconId =
  | "heart"
  | "project"
  | "book"
  | "checklist"
  | "note"
  | "goal"
  | "calendar"
  | "repo"
  | "home"
  | "star"
  | "rocket"
  | "pulse";

export type DashboardCardColor =
  | "default"
  | "muted"
  | "accent"
  | "success"
  | "attention"
  | "danger"
  | "done";

export type DashboardCardConfig = {
  id: string;
  featureSlug: FeatureSlug;
  title: string;
  description: string;
  backgroundColor: DashboardCardColor;
  iconId: DashboardIconId;
};

export type DashboardConfig = {
  cards: DashboardCardConfig[];
};

export const DEFAULT_DASHBOARD_CONFIG: DashboardConfig = {
  cards: [],
};
