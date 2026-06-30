"use client";

import { ExerciseList } from "@/components/workout/ExerciseList";
import { MuscleGroupPicker } from "@/components/workout/MuscleGroupPicker";
import {
  formatDayHeading,
  formatWeekdayName,
  isToday,
  toDateKey,
} from "@/lib/workout/dates";
import type { MuscleGroupId } from "@/lib/workout/muscle-groups";
import type { Exercise } from "@/lib/workout/types";
import { PlusIcon } from "@primer/octicons-react";
import { Card } from "@primer/react/experimental";
import { Button, Stack, Text } from "@primer/react";
import type { KeyboardEvent, MouseEvent } from "react";

type WorkoutDayCardProps = {
  date: Date;
  exercises: Exercise[];
  muscleGroups: MuscleGroupId[];
  compact?: boolean;
  isFocused?: boolean;
  onSelect?: () => void;
  onMuscleGroupsChange: (dateKey: string, groups: MuscleGroupId[]) => void;
  onAddExercise: (dateKey: string, dateLabel: string) => void;
  onRemoveExercise: (dateKey: string, exerciseId: string) => void;
};

export function WorkoutDayCard({
  date,
  exercises,
  muscleGroups,
  compact = false,
  isFocused = false,
  onSelect,
  onMuscleGroupsChange,
  onAddExercise,
  onRemoveExercise,
}: WorkoutDayCardProps) {
  const dateKey = toDateKey(date);
  const dateLabel = formatDayHeading(date);
  const today = isToday(date);
  const weekdayName = formatWeekdayName(date);

  function stopInteraction(event: MouseEvent) {
    event.stopPropagation();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect?.();
    }
  }

  return (
    <div
      className={`workout-day-shell${isFocused ? " workout-day-shell-focused" : ""}${compact ? " workout-day-shell-compact" : ""}`}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-pressed={isFocused}
      aria-label={`${weekdayName}, ${dateLabel}`}
    >
      <Card
        as="section"
        padding={isFocused && !compact ? "normal" : compact ? "condensed" : "condensed"}
        className={`workout-day-card${compact ? " workout-day-card-compact" : ""}${isFocused ? " workout-day-card-focused" : ""}`}
      >
        <Stack
          direction="vertical"
          gap={isFocused ? "normal" : "condensed"}
          className="workout-day-card-inner"
        >
          <Stack direction="vertical" gap="none">
            <Card.Heading
              as="h3"
              className={today ? "workout-day-name-today" : undefined}
            >
              {weekdayName}
            </Card.Heading>
            <Text as="p" size="small">
              {date.toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
              })}
            </Text>
          </Stack>

          <MuscleGroupPicker
            selected={muscleGroups}
            compact={compact}
            isFocused={isFocused}
            onChange={(groups) => onMuscleGroupsChange(dateKey, groups)}
            onInteract={stopInteraction}
          />

          <ExerciseList
            exercises={exercises}
            onRemove={(exerciseId) => onRemoveExercise(dateKey, exerciseId)}
            onInteract={stopInteraction}
          />

          <div onClick={stopInteraction} onKeyDown={(event) => event.stopPropagation()}>
            <Button
              leadingVisual={PlusIcon}
              size="small"
              onClick={() => onAddExercise(dateKey, dateLabel)}
            >
              Add exercise
            </Button>
          </div>
        </Stack>
      </Card>
    </div>
  );
}
