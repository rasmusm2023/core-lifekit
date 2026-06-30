import { getSlotKeyForDate } from "@/lib/workout/frozen-plan";
import { parseDateKey, toDateKey } from "@/lib/workout/dates";
import type { MuscleGroupId } from "@/lib/workout/muscle-groups";
import {
  DEFAULT_WORKOUT_PLAN,
  isPlanFrozenForPeriod,
  type Exercise,
  type NewExerciseInput,
  type SchedulePeriod,
  type WorkoutPlanState,
} from "@/lib/workout/types";

export const WORKOUT_PLAN_STORAGE_KEY = "lifekit-workout-plan";

function createDefaultState(): WorkoutPlanState {
  return {
    ...DEFAULT_WORKOUT_PLAN,
    anchorDate: toDateKey(new Date()),
  };
}

export function readWorkoutPlanState(): WorkoutPlanState {
  if (typeof window === "undefined") {
    return createDefaultState();
  }

  try {
    const raw = localStorage.getItem(WORKOUT_PLAN_STORAGE_KEY);
    if (!raw) {
      return createDefaultState();
    }

    const parsed = JSON.parse(raw) as Partial<WorkoutPlanState> & {
      planFrozen?: boolean;
    };

    const frozenByPeriod = parsed.frozenByPeriod ?? {};

    if (parsed.planFrozen && parsed.schedulePeriod) {
      frozenByPeriod[parsed.schedulePeriod] = true;
    }

    return {
      schedulePeriod: parsed.schedulePeriod ?? "weekly",
      anchorDate: parsed.anchorDate ?? toDateKey(new Date()),
      exercisesByDate: parsed.exercisesByDate ?? {},
      muscleGroupsByDate: parsed.muscleGroupsByDate ?? {},
      frozenByPeriod,
      frozenTemplates: parsed.frozenTemplates ?? {},
      frozenMuscleTemplates: parsed.frozenMuscleTemplates ?? {},
    };
  } catch {
    return createDefaultState();
  }
}

export function writeWorkoutPlanState(state: WorkoutPlanState) {
  try {
    localStorage.setItem(WORKOUT_PLAN_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage may be unavailable
  }
}

function addExerciseToTemplate(
  state: WorkoutPlanState,
  slotKey: string,
  exercise: Exercise,
): WorkoutPlanState {
  const period = state.schedulePeriod;
  const periodTemplate = {
    ...(state.frozenTemplates[period] ?? {}),
  };
  const existing = periodTemplate[slotKey] ?? [];

  return {
    ...state,
    frozenTemplates: {
      ...state.frozenTemplates,
      [period]: {
        ...periodTemplate,
        [slotKey]: [...existing, exercise],
      },
    },
  };
}

function removeExerciseFromTemplate(
  state: WorkoutPlanState,
  slotKey: string,
  exerciseId: string,
): WorkoutPlanState {
  const period = state.schedulePeriod;
  const periodTemplate = {
    ...(state.frozenTemplates[period] ?? {}),
  };
  const existing = periodTemplate[slotKey] ?? [];
  const next = existing.filter((exercise) => exercise.id !== exerciseId);

  if (next.length === 0) {
    delete periodTemplate[slotKey];
  } else {
    periodTemplate[slotKey] = next;
  }

  return {
    ...state,
    frozenTemplates: {
      ...state.frozenTemplates,
      [period]: periodTemplate,
    },
  };
}

function setMuscleGroupsInTemplate(
  state: WorkoutPlanState,
  slotKey: string,
  muscleGroups: MuscleGroupId[],
): WorkoutPlanState {
  const period = state.schedulePeriod;
  const periodTemplate = {
    ...(state.frozenMuscleTemplates[period] ?? {}),
  };

  if (muscleGroups.length === 0) {
    delete periodTemplate[slotKey];
  } else {
    periodTemplate[slotKey] = muscleGroups;
  }

  return {
    ...state,
    frozenMuscleTemplates: {
      ...state.frozenMuscleTemplates,
      [period]: periodTemplate,
    },
  };
}

export function addExerciseToDate(
  state: WorkoutPlanState,
  dateKey: string,
  input: NewExerciseInput,
  id: string,
): WorkoutPlanState {
  const exercise: Exercise = {
    id,
    name: input.name.trim(),
    sets: input.sets?.trim() || undefined,
    reps: input.reps?.trim() || undefined,
    notes: input.notes?.trim() || undefined,
  };

  if (isPlanFrozenForPeriod(state)) {
    const slotKey = getSlotKeyForDate(
      parseDateKey(dateKey),
      state.schedulePeriod,
      state.anchorDate,
    );

    if (!slotKey) {
      return state;
    }

    return addExerciseToTemplate(state, slotKey, exercise);
  }

  const existing = state.exercisesByDate[dateKey] ?? [];

  return {
    ...state,
    exercisesByDate: {
      ...state.exercisesByDate,
      [dateKey]: [...existing, exercise],
    },
  };
}

export function removeExerciseFromDate(
  state: WorkoutPlanState,
  dateKey: string,
  exerciseId: string,
): WorkoutPlanState {
  if (isPlanFrozenForPeriod(state)) {
    const slotKey = getSlotKeyForDate(
      parseDateKey(dateKey),
      state.schedulePeriod,
      state.anchorDate,
    );

    if (!slotKey) {
      return state;
    }

    return removeExerciseFromTemplate(state, slotKey, exerciseId);
  }

  const existing = state.exercisesByDate[dateKey] ?? [];
  const next = existing.filter((exercise) => exercise.id !== exerciseId);

  const exercisesByDate = { ...state.exercisesByDate };

  if (next.length === 0) {
    delete exercisesByDate[dateKey];
  } else {
    exercisesByDate[dateKey] = next;
  }

  return {
    ...state,
    exercisesByDate,
  };
}

export function setMuscleGroupsForDate(
  state: WorkoutPlanState,
  dateKey: string,
  muscleGroups: MuscleGroupId[],
): WorkoutPlanState {
  if (isPlanFrozenForPeriod(state)) {
    const slotKey = getSlotKeyForDate(
      parseDateKey(dateKey),
      state.schedulePeriod,
      state.anchorDate,
    );

    if (!slotKey) {
      return state;
    }

    return setMuscleGroupsInTemplate(state, slotKey, muscleGroups);
  }

  const muscleGroupsByDate = { ...state.muscleGroupsByDate };

  if (muscleGroups.length === 0) {
    delete muscleGroupsByDate[dateKey];
  } else {
    muscleGroupsByDate[dateKey] = muscleGroups;
  }

  return {
    ...state,
    muscleGroupsByDate,
  };
}

export function setSchedulePeriod(
  state: WorkoutPlanState,
  schedulePeriod: SchedulePeriod,
): WorkoutPlanState {
  return {
    ...state,
    schedulePeriod,
  };
}

export function setAnchorDate(
  state: WorkoutPlanState,
  anchorDate: string,
): WorkoutPlanState {
  return {
    ...state,
    anchorDate,
  };
}

export { setPlanFrozen } from "@/lib/workout/frozen-plan";
