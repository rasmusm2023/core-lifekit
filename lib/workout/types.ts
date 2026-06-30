import type { MuscleGroupId } from "@/lib/workout/muscle-groups";

export type SchedulePeriod = "weekly" | "biweekly" | "monthly";

export type Exercise = {
  id: string;
  name: string;
  sets?: string;
  reps?: string;
  notes?: string;
};

export type FrozenPlanTemplates = Partial<
  Record<SchedulePeriod, Record<string, Exercise[]>>
>;

export type FrozenMuscleTemplates = Partial<
  Record<SchedulePeriod, Record<string, MuscleGroupId[]>>
>;

export type WorkoutPlanState = {
  schedulePeriod: SchedulePeriod;
  anchorDate: string;
  exercisesByDate: Record<string, Exercise[]>;
  muscleGroupsByDate: Record<string, MuscleGroupId[]>;
  frozenByPeriod: Partial<Record<SchedulePeriod, boolean>>;
  frozenTemplates: FrozenPlanTemplates;
  frozenMuscleTemplates: FrozenMuscleTemplates;
};

export function isPlanFrozenForPeriod(
  state: WorkoutPlanState,
  period: SchedulePeriod = state.schedulePeriod,
): boolean {
  return state.frozenByPeriod[period] ?? false;
}

export type NewExerciseInput = {
  name: string;
  sets?: string;
  reps?: string;
  notes?: string;
};

export const SCHEDULE_PERIODS: { value: SchedulePeriod; label: string }[] = [
  { value: "weekly", label: "Weekly" },
  { value: "biweekly", label: "Bi-weekly" },
  { value: "monthly", label: "Monthly" },
];

export const WEEKDAY_LABELS = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
] as const;

export const DEFAULT_WORKOUT_PLAN: WorkoutPlanState = {
  schedulePeriod: "weekly",
  anchorDate: "",
  exercisesByDate: {},
  muscleGroupsByDate: {},
  frozenByPeriod: {},
  frozenTemplates: {},
  frozenMuscleTemplates: {},
};
