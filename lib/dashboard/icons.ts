import {
  BookIcon,
  CalendarIcon,
  ChecklistIcon,
  GoalIcon,
  HeartIcon,
  HomeIcon,
  NoteIcon,
  ProjectIcon,
  PulseIcon,
  RepoIcon,
  RocketIcon,
  StarIcon,
} from "@primer/octicons-react";
import type { Icon } from "@primer/octicons-react";
import type { DashboardIconId } from "@/lib/dashboard/types";

export type DashboardIconOption = {
  id: DashboardIconId;
  label: string;
  icon: Icon;
};

export const DASHBOARD_ICON_OPTIONS: DashboardIconOption[] = [
  { id: "heart", label: "Heart", icon: HeartIcon },
  { id: "project", label: "Project", icon: ProjectIcon },
  { id: "book", label: "Book", icon: BookIcon },
  { id: "checklist", label: "Checklist", icon: ChecklistIcon },
  { id: "note", label: "Note", icon: NoteIcon },
  { id: "goal", label: "Goal", icon: GoalIcon },
  { id: "calendar", label: "Calendar", icon: CalendarIcon },
  { id: "repo", label: "Journal", icon: RepoIcon },
  { id: "home", label: "Home", icon: HomeIcon },
  { id: "star", label: "Star", icon: StarIcon },
  { id: "rocket", label: "Rocket", icon: RocketIcon },
  { id: "pulse", label: "Pulse", icon: PulseIcon },
];

export function getDashboardIcon(iconId: DashboardIconId): Icon {
  const option = DASHBOARD_ICON_OPTIONS.find((item) => item.id === iconId);
  return option?.icon ?? HomeIcon;
}
