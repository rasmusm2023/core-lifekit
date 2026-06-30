import { WorkoutPlanView } from "@/components/workout/WorkoutPlanView";
import { DashboardLayout } from "@/components/DashboardLayout";

export default function WorkoutPlanPage() {
  return (
    <DashboardLayout
      title="Workout Plan"
      description="Plan training sessions and track your fitness routine."
    >
      <WorkoutPlanView />
    </DashboardLayout>
  );
}
