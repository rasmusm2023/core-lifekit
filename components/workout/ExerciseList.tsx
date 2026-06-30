"use client";

import type { Exercise } from "@/lib/workout/types";
import { TrashIcon } from "@primer/octicons-react";
import { IconButton, Label, Stack, Text } from "@primer/react";
import type { MouseEvent } from "react";

type ExerciseListProps = {
  exercises: Exercise[];
  onRemove: (exerciseId: string) => void;
  onInteract?: (event: MouseEvent) => void;
};

function formatExerciseMeta(exercise: Exercise): string | null {
  const parts: string[] = [];

  if (exercise.sets) {
    parts.push(`${exercise.sets} sets`);
  }

  if (exercise.reps) {
    parts.push(`${exercise.reps} reps`);
  }

  return parts.length > 0 ? parts.join(" · ") : null;
}

export function ExerciseList({ exercises, onRemove, onInteract }: ExerciseListProps) {
  if (exercises.length === 0) {
    return (
      <Text as="p" size="small" className="workout-day-empty">
        No exercises yet
      </Text>
    );
  }

  return (
    <Stack direction="vertical" gap="condensed" className="workout-exercise-list">
      {exercises.map((exercise) => {
        const meta = formatExerciseMeta(exercise);

        return (
          <div key={exercise.id} className="workout-exercise-item">
            <Stack direction="vertical" gap="none">
              <Text as="p" weight="semibold" size="small">
                {exercise.name}
              </Text>
              {meta ? (
                <Label variant="secondary">{meta}</Label>
              ) : null}
              {exercise.notes ? (
                <Text as="p" size="small" className="workout-exercise-notes">
                  {exercise.notes}
                </Text>
              ) : null}
            </Stack>

            <IconButton
              aria-label={`Remove ${exercise.name}`}
              icon={TrashIcon}
              variant="invisible"
              size="small"
              onClick={(event) => {
                onInteract?.(event);
                onRemove(exercise.id);
              }}
            />
          </div>
        );
      })}
    </Stack>
  );
}
