import { getVisibleDates } from "@/lib/workout/frozen-plan";
import { toDateKey } from "@/lib/workout/dates";
import type { WorkoutPlanState } from "@/lib/workout/types";

export function resolveActiveDateKey(
  state: WorkoutPlanState,
  current: string | null,
): string {
  const visible = getVisibleDates(state).map(toDateKey);

  if (visible.length === 0) {
    return toDateKey(new Date());
  }

  if (current && visible.includes(current)) {
    return current;
  }

  const todayKey = toDateKey(new Date());

  if (visible.includes(todayKey)) {
    return todayKey;
  }

  return visible[0];
}
