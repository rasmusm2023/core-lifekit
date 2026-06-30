"use client";

import {
  MUSCLE_GROUPS,
  type MuscleGroupId,
} from "@/lib/workout/muscle-groups";
import { Button, Label, LabelGroup, Stack, Text } from "@primer/react";
import type { MouseEvent } from "react";

type MuscleGroupPickerProps = {
  selected: MuscleGroupId[];
  compact?: boolean;
  isFocused?: boolean;
  onChange: (groups: MuscleGroupId[]) => void;
  onInteract?: (event: MouseEvent) => void;
};

export function MuscleGroupPicker({
  selected,
  compact = false,
  isFocused = false,
  onChange,
  onInteract,
}: MuscleGroupPickerProps) {
  function toggleGroup(groupId: MuscleGroupId, event: MouseEvent) {
    onInteract?.(event);

    const next = selected.includes(groupId)
      ? selected.filter((id) => id !== groupId)
      : [...selected, groupId];

    onChange(next);
  }

  if (compact && !isFocused) {
    return (
      <Stack direction="vertical" gap="condensed" className="workout-muscle-groups">
        <Text as="span" size="small" weight="semibold" className="workout-muscle-groups-label">
          Muscle groups
        </Text>
        {selected.length > 0 ? (
          <LabelGroup>
            {selected.map((groupId) => {
              const group = MUSCLE_GROUPS.find((item) => item.id === groupId);
              return group ? (
                <Label key={groupId} variant="secondary">
                  {group.label}
                </Label>
              ) : null;
            })}
          </LabelGroup>
        ) : (
          <Text as="span" size="small" className="workout-muscle-groups-empty">
            None selected
          </Text>
        )}
      </Stack>
    );
  }

  return (
    <Stack direction="vertical" gap="condensed" className="workout-muscle-groups">
      <Text as="span" size="small" weight="semibold" className="workout-muscle-groups-label">
        Muscle groups
      </Text>
      <div className="workout-muscle-group-options">
        {MUSCLE_GROUPS.map((group) => (
          <Button
            key={group.id}
            size="small"
            variant={selected.includes(group.id) ? "primary" : "default"}
            onClick={(event) => toggleGroup(group.id, event)}
          >
            {group.label}
          </Button>
        ))}
      </div>
    </Stack>
  );
}
