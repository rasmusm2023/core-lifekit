export const MUSCLE_GROUPS = [
  { id: "chest", label: "Chest" },
  { id: "back", label: "Back" },
  { id: "arms", label: "Arms" },
  { id: "shoulders", label: "Shoulders" },
  { id: "legs", label: "Legs" },
  { id: "core", label: "Core" },
  { id: "glutes", label: "Glutes" },
  { id: "cardio", label: "Cardio" },
] as const;

export type MuscleGroupId = (typeof MUSCLE_GROUPS)[number]["id"];

export function getMuscleGroupLabel(id: MuscleGroupId): string {
  return MUSCLE_GROUPS.find((group) => group.id === id)?.label ?? id;
}

export function isMuscleGroupId(value: string): value is MuscleGroupId {
  return MUSCLE_GROUPS.some((group) => group.id === value);
}
