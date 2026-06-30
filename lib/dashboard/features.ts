import type { DashboardIconId, FeatureSlug } from "@/lib/dashboard/types";

export type FeatureDefinition = {
  slug: FeatureSlug;
  defaultTitle: string;
  defaultDescription: string;
  defaultIconId: DashboardIconId;
  href: string;
};

export const FEATURE_CATALOG: FeatureDefinition[] = [
  {
    slug: "workout-plan",
    defaultTitle: "Workout Plan",
    defaultDescription: "Track training days, exercises, and progress.",
    defaultIconId: "heart",
    href: "/dashboard/workout-plan",
  },
  {
    slug: "meal-plan",
    defaultTitle: "Meal Plan",
    defaultDescription: "Plan weekly meals and grocery lists.",
    defaultIconId: "project",
    href: "/dashboard/meal-plan",
  },
  {
    slug: "recipes",
    defaultTitle: "Recipes",
    defaultDescription: "Save and organize your favorite recipes.",
    defaultIconId: "book",
    href: "/dashboard/recipes",
  },
  {
    slug: "todo-list",
    defaultTitle: "Todo List",
    defaultDescription: "Capture tasks and daily priorities.",
    defaultIconId: "checklist",
    href: "/dashboard/todo-list",
  },
  {
    slug: "notes",
    defaultTitle: "Notes",
    defaultDescription: "Quick thoughts, ideas, and reference material.",
    defaultIconId: "note",
    href: "/dashboard/notes",
  },
  {
    slug: "habits",
    defaultTitle: "Habits",
    defaultDescription: "Build routines and track streaks.",
    defaultIconId: "goal",
    href: "/dashboard/habits",
  },
  {
    slug: "calendar",
    defaultTitle: "Calendar",
    defaultDescription: "See your schedule at a glance.",
    defaultIconId: "calendar",
    href: "/dashboard/calendar",
  },
  {
    slug: "journal",
    defaultTitle: "Journal",
    defaultDescription: "Reflect on your day and capture memories.",
    defaultIconId: "repo",
    href: "/dashboard/journal",
  },
];

export function getFeatureDefinition(slug: FeatureSlug): FeatureDefinition {
  const feature = FEATURE_CATALOG.find((item) => item.slug === slug);

  if (!feature) {
    throw new Error(`Unknown feature slug: ${slug}`);
  }

  return feature;
}

export function getFeatureHref(slug: FeatureSlug): string {
  return getFeatureDefinition(slug).href;
}
