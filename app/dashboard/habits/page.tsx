import { AreaPlaceholder } from "@/components/AreaPlaceholder";
import { DashboardLayout } from "@/components/DashboardLayout";

export default function HabitsPage() {
  return (
    <DashboardLayout
      title="Habits"
      description="Build routines and track streaks over time."
    >
      <AreaPlaceholder
        title="Habit tracking coming soon"
        description="This space will help you define daily habits and monitor consistency."
      />
    </DashboardLayout>
  );
}
