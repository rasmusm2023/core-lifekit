"use client";

import { WorkoutDayCard } from "@/components/workout/WorkoutDayCard";
import { getExercisesForDate, getMuscleGroupsForDate } from "@/lib/workout/frozen-plan";
import {
  formatMonthHeading,
  getMonthMatrix,
  isSameMonth,
  parseDateKey,
  toDateKey,
} from "@/lib/workout/dates";
import type { MuscleGroupId } from "@/lib/workout/muscle-groups";
import type { WorkoutPlanState } from "@/lib/workout/types";
import { Heading, Text } from "@primer/react";

const WEEKDAY_HEADERS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

type MonthScheduleViewProps = {
  state: WorkoutPlanState;
  activeDateKey: string;
  onSelectDate: (dateKey: string) => void;
  onAddExercise: (dateKey: string, dateLabel: string) => void;
  onRemoveExercise: (dateKey: string, exerciseId: string) => void;
  onMuscleGroupsChange: (dateKey: string, groups: MuscleGroupId[]) => void;
};

export function MonthScheduleView({
  state,
  activeDateKey,
  onSelectDate,
  onAddExercise,
  onRemoveExercise,
  onMuscleGroupsChange,
}: MonthScheduleViewProps) {
  const anchor = parseDateKey(state.anchorDate);
  const monthStart = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
  const days = getMonthMatrix(monthStart);

  return (
    <section className="workout-schedule-section">
      <Heading as="h2" className="workout-schedule-heading">
        {formatMonthHeading(monthStart)}
      </Heading>

      <div className="workout-month-grid">
        {WEEKDAY_HEADERS.map((label) => (
          <Text
            key={label}
            as="div"
            size="small"
            weight="semibold"
            className="workout-month-weekday"
          >
            {label}
          </Text>
        ))}

        {days.map((day) => {
          const inMonth = isSameMonth(day, monthStart);
          const dateKey = toDateKey(day);
          const isFocused = inMonth && dateKey === activeDateKey;

          return (
            <div
              key={dateKey}
              className={`workout-month-cell${inMonth ? "" : " workout-month-cell-muted"}${isFocused ? " workout-month-cell-focused" : ""}`}
            >
              {inMonth ? (
                <WorkoutDayCard
                  date={day}
                  compact
                  isFocused={isFocused}
                  onSelect={() => onSelectDate(dateKey)}
                  exercises={getExercisesForDate(state, day)}
                  muscleGroups={getMuscleGroupsForDate(state, day)}
                  onMuscleGroupsChange={onMuscleGroupsChange}
                  onAddExercise={onAddExercise}
                  onRemoveExercise={onRemoveExercise}
                />
              ) : (
                <Text as="span" size="small" className="workout-month-outside-day">
                  {day.getDate()}
                </Text>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
