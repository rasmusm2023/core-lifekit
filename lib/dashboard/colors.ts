import type { DashboardCardColor } from "@/lib/dashboard/types";

export type DashboardColorOption = {
  id: DashboardCardColor;
  label: string;
  background: string;
  foreground: string;
};

export const DASHBOARD_COLOR_OPTIONS: DashboardColorOption[] = [
  {
    id: "default",
    label: "Default",
    background: "var(--bgColor-default)",
    foreground: "var(--fgColor-default)",
  },
  {
    id: "muted",
    label: "Muted",
    background: "var(--bgColor-muted)",
    foreground: "var(--fgColor-default)",
  },
  {
    id: "accent",
    label: "Accent",
    background: "var(--bgColor-accent-muted)",
    foreground: "var(--fgColor-default)",
  },
  {
    id: "success",
    label: "Success",
    background: "var(--bgColor-success-muted)",
    foreground: "var(--fgColor-default)",
  },
  {
    id: "attention",
    label: "Attention",
    background: "var(--bgColor-attention-muted)",
    foreground: "var(--fgColor-default)",
  },
  {
    id: "danger",
    label: "Danger",
    background: "var(--bgColor-danger-muted)",
    foreground: "var(--fgColor-default)",
  },
  {
    id: "done",
    label: "Done",
    background: "var(--bgColor-done-muted)",
    foreground: "var(--fgColor-default)",
  },
];

export function getDashboardColorOption(
  colorId: DashboardCardColor,
): DashboardColorOption {
  return (
    DASHBOARD_COLOR_OPTIONS.find((option) => option.id === colorId) ??
    DASHBOARD_COLOR_OPTIONS[0]
  );
}
