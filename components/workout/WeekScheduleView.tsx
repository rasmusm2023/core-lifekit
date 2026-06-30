"use client";

import { WorkoutDayCard } from "@/components/workout/WorkoutDayCard";
import { getExercisesForDate, getMuscleGroupsForDate } from "@/lib/workout/frozen-plan";
import {
  addWeeks,
  formatWeekHeading,
  getMondayOfWeek,
  getWeekDaysMonToSun,
  parseDateKey,
  toDateKey,
} from "@/lib/workout/dates";
import type { MuscleGroupId } from "@/lib/workout/muscle-groups";
import type { WorkoutPlanState } from "@/lib/workout/types";
import { Heading, Stack } from "@primer/react";

type WeekScheduleViewProps = {
  state: WorkoutPlanState;
  weekLabel?: string;
  mondayOverride?: Date;
  activeDateKey: string;
  onSelectDate: (dateKey: string) => void;
  onAddExercise: (dateKey: string, dateLabel: string) => void;
  onRemoveExercise: (dateKey: string, exerciseId: string) => void;
  onMuscleGroupsChange: (dateKey: string, groups: MuscleGroupId[]) => void;
};

export function WeekScheduleView({
  state,
  weekLabel,
  mondayOverride,
  activeDateKey,
  onSelectDate,
  onAddExercise,
  onRemoveExercise,
  onMuscleGroupsChange,
}: WeekScheduleViewProps) {
  const monday = mondayOverride ?? getMondayOfWeek(parseDateKey(state.anchorDate));
  const days = getWeekDaysMonToSun(monday);
  const heading = weekLabel ?? formatWeekHeading(monday);

  return (
    <section className="workout-schedule-section">
      <Heading as="h2" className="workout-schedule-heading">
        {heading}
      </Heading>
      <div className="workout-week-grid">
        {days.map((day) => {
          const dateKey = toDateKey(day);

          return (
            <WorkoutDayCard
              key={dateKey}
              date={day}
              isFocused={dateKey === activeDateKey}
              onSelect={() => onSelectDate(dateKey)}
              exercises={getExercisesForDate(state, day)}
              muscleGroups={getMuscleGroupsForDate(state, day)}
              onMuscleGroupsChange={onMuscleGroupsChange}
              onAddExercise={onAddExercise}
              onRemoveExercise={onRemoveExercise}
            />
          );
        })}
      </div>
    </section>
  );
}

type BiWeekScheduleViewProps = {
  state: WorkoutPlanState;
  activeDateKey: string;
  onSelectDate: (dateKey: string) => void;
  onAddExercise: (dateKey: string, dateLabel: string) => void;
  onRemoveExercise: (dateKey: string, exerciseId: string) => void;
  onMuscleGroupsChange: (dateKey: string, groups: MuscleGroupId[]) => void;
};

export function BiWeekScheduleView({
  state,
  activeDateKey,
  onSelectDate,
  onAddExercise,
  onRemoveExercise,
  onMuscleGroupsChange,
}: BiWeekScheduleViewProps) {
  const firstMonday = getMondayOfWeek(parseDateKey(state.anchorDate));
  const secondMonday = addWeeks(firstMonday, 1);

  return (
    <Stack direction="vertical" gap="spacious" className="workout-biweek-layout">
      <WeekScheduleView
        state={state}
        mondayOverride={firstMonday}
        weekLabel={formatWeekHeading(firstMonday)}
        activeDateKey={activeDateKey}
        onSelectDate={onSelectDate}
        onAddExercise={onAddExercise}
        onRemoveExercise={onRemoveExercise}
        onMuscleGroupsChange={onMuscleGroupsChange}
      />
      <WeekScheduleView
        state={state}
        mondayOverride={secondMonday}
        weekLabel={formatWeekHeading(secondMonday)}
        activeDateKey={activeDateKey}
        onSelectDate={onSelectDate}
        onAddExercise={onAddExercise}
        onRemoveExercise={onRemoveExercise}
        onMuscleGroupsChange={onMuscleGroupsChange}
      />
    </Stack>
  );
}
