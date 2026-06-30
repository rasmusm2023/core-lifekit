"use client";

import {
  addExerciseToDate,
  readWorkoutPlanState,
  removeExerciseFromDate,
  setAnchorDate,
  setMuscleGroupsForDate,
  setPlanFrozen,
  setSchedulePeriod,
  writeWorkoutPlanState,
} from "@/lib/workout/storage";
import {
  createExerciseId,
  addMonths,
  addWeeks,
  getMondayOfWeek,
  parseDateKey,
  toDateKey,
} from "@/lib/workout/dates";
import type { MuscleGroupId } from "@/lib/workout/muscle-groups";
import type { NewExerciseInput, SchedulePeriod, WorkoutPlanState } from "@/lib/workout/types";
import { useCallback, useEffect, useState } from "react";

export function useWorkoutPlan() {
  const [state, setState] = useState<WorkoutPlanState | null>(null);

  useEffect(() => {
    setState(readWorkoutPlanState());
  }, []);

  const updateSchedulePeriod = useCallback(
    (schedulePeriod: SchedulePeriod) => {
      setState((current) => {
        if (!current) {
          return current;
        }

        const next = setSchedulePeriod(current, schedulePeriod);
        writeWorkoutPlanState(next);
        return next;
      });
    },
    [],
  );

  const navigatePrevious = useCallback(() => {
    setState((current) => {
      if (!current) {
        return current;
      }

      const anchor = parseDateKey(current.anchorDate);
      let nextAnchor = anchor;

      if (current.schedulePeriod === "weekly") {
        nextAnchor = addWeeks(getMondayOfWeek(anchor), -1);
      } else if (current.schedulePeriod === "biweekly") {
        nextAnchor = addWeeks(getMondayOfWeek(anchor), -2);
      } else {
        nextAnchor = addMonths(
          new Date(anchor.getFullYear(), anchor.getMonth(), 1),
          -1,
        );
      }

      const next = setAnchorDate(current, toDateKey(nextAnchor));
      writeWorkoutPlanState(next);
      return next;
    });
  }, []);

  const navigateNext = useCallback(() => {
    setState((current) => {
      if (!current) {
        return current;
      }

      const anchor = parseDateKey(current.anchorDate);
      let nextAnchor = anchor;

      if (current.schedulePeriod === "weekly") {
        nextAnchor = addWeeks(getMondayOfWeek(anchor), 1);
      } else if (current.schedulePeriod === "biweekly") {
        nextAnchor = addWeeks(getMondayOfWeek(anchor), 2);
      } else {
        nextAnchor = addMonths(
          new Date(anchor.getFullYear(), anchor.getMonth(), 1),
          1,
        );
      }

      const next = setAnchorDate(current, toDateKey(nextAnchor));
      writeWorkoutPlanState(next);
      return next;
    });
  }, []);

  const goToToday = useCallback(() => {
    setState((current) => {
      if (!current) {
        return current;
      }

      const next = setAnchorDate(current, toDateKey(new Date()));
      writeWorkoutPlanState(next);
      return next;
    });
  }, []);

  const addExercise = useCallback(
    (dateKey: string, input: NewExerciseInput) => {
      setState((current) => {
        if (!current || !input.name.trim()) {
          return current;
        }

        const next = addExerciseToDate(
          current,
          dateKey,
          input,
          createExerciseId(),
        );
        writeWorkoutPlanState(next);
        return next;
      });
    },
    [],
  );

  const removeExercise = useCallback((dateKey: string, exerciseId: string) => {
    setState((current) => {
      if (!current) {
        return current;
      }

      const next = removeExerciseFromDate(current, dateKey, exerciseId);
      writeWorkoutPlanState(next);
      return next;
    });
  }, []);

  const togglePlanFrozen = useCallback((planFrozen: boolean) => {
    setState((current) => {
      if (!current) {
        return current;
      }

      const next = setPlanFrozen(current, planFrozen);
      writeWorkoutPlanState(next);
      return next;
    });
  }, []);

  const setMuscleGroups = useCallback(
    (dateKey: string, muscleGroups: MuscleGroupId[]) => {
      setState((current) => {
        if (!current) {
          return current;
        }

        const next = setMuscleGroupsForDate(current, dateKey, muscleGroups);
        writeWorkoutPlanState(next);
        return next;
      });
    },
    [],
  );

  return {
    state,
    isReady: state !== null,
    updateSchedulePeriod,
    navigatePrevious,
    navigateNext,
    goToToday,
    addExercise,
    removeExercise,
    togglePlanFrozen,
    setMuscleGroups,
  };
}
