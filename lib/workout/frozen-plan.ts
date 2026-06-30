import {
  addWeeks,
  getMondayOfWeek,
  getWeekDaysMonToSun,
  parseDateKey,
  toDateKey,
} from "@/lib/workout/dates";
import type { MuscleGroupId } from "@/lib/workout/muscle-groups";
import {
  isPlanFrozenForPeriod,
  type Exercise,
  type FrozenMuscleTemplates,
  type FrozenPlanTemplates,
  type SchedulePeriod,
  type WorkoutPlanState,
} from "@/lib/workout/types";

const WEEKDAY_SLOT_KEYS = [
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
  "sat",
  "sun",
] as const;

function cloneExercises(exercises: Exercise[]): Exercise[] {
  return exercises.map((exercise) => ({ ...exercise }));
}

export function getSlotKeyForDate(
  date: Date,
  period: SchedulePeriod,
  anchorDate: string,
): string | null {
  if (period === "weekly" || period === "biweekly") {
    const anchorMonday = getMondayOfWeek(parseDateKey(anchorDate));
    const diffDays = Math.round(
      (date.getTime() - anchorMonday.getTime()) / 86_400_000,
    );

    if (period === "weekly") {
      if (diffDays < 0 || diffDays > 6) {
        return null;
      }

      return WEEKDAY_SLOT_KEYS[diffDays];
    }

    if (diffDays < 0 || diffDays >= 14) {
      return null;
    }

    const weekIndex = Math.floor(diffDays / 7);
    const dayInWeek = diffDays % 7;

    return `w${weekIndex}-${WEEKDAY_SLOT_KEYS[dayInWeek]}`;
  }

  return `d${date.getDate()}`;
}

export function getVisibleDates(state: WorkoutPlanState): Date[] {
  const anchor = parseDateKey(state.anchorDate);

  if (state.schedulePeriod === "weekly") {
    return getWeekDaysMonToSun(getMondayOfWeek(anchor));
  }

  if (state.schedulePeriod === "biweekly") {
    const firstMonday = getMondayOfWeek(anchor);
    return [
      ...getWeekDaysMonToSun(firstMonday),
      ...getWeekDaysMonToSun(addWeeks(firstMonday, 1)),
    ];
  }

  const monthStart = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
  const daysInMonth = new Date(
    anchor.getFullYear(),
    anchor.getMonth() + 1,
    0,
  ).getDate();

  return Array.from({ length: daysInMonth }, (_, index) =>
    new Date(monthStart.getFullYear(), monthStart.getMonth(), index + 1),
  );
}

export function captureTemplateFromState(
  state: WorkoutPlanState,
): Record<string, Exercise[]> {
  const template: Record<string, Exercise[]> = {};
  const period = state.schedulePeriod;
  const isFrozen = isPlanFrozenForPeriod(state, period);

  for (const date of getVisibleDates(state)) {
    const slotKey = getSlotKeyForDate(date, period, state.anchorDate);

    if (!slotKey) {
      continue;
    }

    const exercises =
      isFrozen && state.frozenTemplates[period]?.[slotKey]
        ? state.frozenTemplates[period]![slotKey]
        : state.exercisesByDate[toDateKey(date)];

    if (exercises?.length) {
      template[slotKey] = cloneExercises(exercises);
    }
  }

  return template;
}

function cloneMuscleGroups(groups: MuscleGroupId[]): MuscleGroupId[] {
  return [...groups];
}

export function captureMuscleTemplateFromState(
  state: WorkoutPlanState,
): Record<string, MuscleGroupId[]> {
  const template: Record<string, MuscleGroupId[]> = {};
  const period = state.schedulePeriod;
  const isFrozen = isPlanFrozenForPeriod(state, period);

  for (const date of getVisibleDates(state)) {
    const slotKey = getSlotKeyForDate(date, period, state.anchorDate);

    if (!slotKey) {
      continue;
    }

    const groups =
      isFrozen && state.frozenMuscleTemplates[period]?.[slotKey]
        ? state.frozenMuscleTemplates[period]![slotKey]
        : state.muscleGroupsByDate[toDateKey(date)];

    if (groups?.length) {
      template[slotKey] = cloneMuscleGroups(groups);
    }
  }

  return template;
}

export function getMuscleGroupsForDate(
  state: WorkoutPlanState,
  date: Date,
): MuscleGroupId[] {
  const period = state.schedulePeriod;

  if (!isPlanFrozenForPeriod(state, period)) {
    return state.muscleGroupsByDate[toDateKey(date)] ?? [];
  }

  const slotKey = getSlotKeyForDate(date, period, state.anchorDate);

  if (!slotKey) {
    return [];
  }

  return cloneMuscleGroups(
    state.frozenMuscleTemplates[period]?.[slotKey] ?? [],
  );
}

export function getExercisesForDate(
  state: WorkoutPlanState,
  date: Date,
): Exercise[] {
  const period = state.schedulePeriod;

  if (!isPlanFrozenForPeriod(state, period)) {
    return state.exercisesByDate[toDateKey(date)] ?? [];
  }

  const slotKey = getSlotKeyForDate(date, period, state.anchorDate);

  if (!slotKey) {
    return [];
  }

  return cloneExercises(state.frozenTemplates[period]?.[slotKey] ?? []);
}

export function applyTemplateToCurrentDates(
  state: WorkoutPlanState,
): WorkoutPlanState {
  const period = state.schedulePeriod;
  const template = state.frozenTemplates[period];
  const muscleTemplate = state.frozenMuscleTemplates[period];

  if (!template && !muscleTemplate) {
    return state;
  }

  const exercisesByDate = { ...state.exercisesByDate };
  const muscleGroupsByDate = { ...state.muscleGroupsByDate };

  for (const date of getVisibleDates(state)) {
    const slotKey = getSlotKeyForDate(date, period, state.anchorDate);

    if (!slotKey) {
      continue;
    }

    const exercises = template?.[slotKey];

    if (exercises?.length) {
      exercisesByDate[toDateKey(date)] = cloneExercises(exercises);
    }

    const groups = muscleTemplate?.[slotKey];

    if (groups?.length) {
      muscleGroupsByDate[toDateKey(date)] = cloneMuscleGroups(groups);
    }
  }

  return {
    ...state,
    exercisesByDate,
    muscleGroupsByDate,
  };
}

export function setPlanFrozen(
  state: WorkoutPlanState,
  planFrozen: boolean,
): WorkoutPlanState {
  const period = state.schedulePeriod;
  const currentlyFrozen = isPlanFrozenForPeriod(state, period);

  if (planFrozen === currentlyFrozen) {
    return state;
  }

  if (planFrozen) {
    const template = captureTemplateFromState(state);
    const muscleTemplate = captureMuscleTemplateFromState(state);

    return {
      ...state,
      frozenByPeriod: {
        ...state.frozenByPeriod,
        [period]: true,
      },
      frozenTemplates: {
        ...state.frozenTemplates,
        [period]: template,
      },
      frozenMuscleTemplates: {
        ...state.frozenMuscleTemplates,
        [period]: muscleTemplate,
      },
    };
  }

  return {
    ...applyTemplateToCurrentDates(state),
    frozenByPeriod: {
      ...state.frozenByPeriod,
      [period]: false,
    },
  };
}

export function getFrozenPlanMessage(period: SchedulePeriod): string {
  switch (period) {
    case "weekly":
      return "This plan repeats every week. Edits apply to all weeks while kept.";
    case "biweekly":
      return "This two-week plan repeats on a loop. Edits apply to every cycle while kept.";
    case "monthly":
      return "This plan repeats every month on the same dates. Edits apply to all months while kept.";
  }
}

export function hasFrozenTemplateForPeriod(
  templates: FrozenPlanTemplates,
  period: SchedulePeriod,
): boolean {
  const template = templates[period];
  return Boolean(template && Object.keys(template).length > 0);
}
