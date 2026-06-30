import { AreaPlaceholder } from "@/components/AreaPlaceholder";
import { DashboardLayout } from "@/components/DashboardLayout";

export default function MealPlanPage() {
  return (
    <DashboardLayout
      title="Meal Plan"
      description="Organize weekly meals and shopping lists."
    >
      <AreaPlaceholder
        title="Meal planning coming soon"
        description="This space will help you map out breakfasts, lunches, dinners, and groceries for the week."
      />
    </DashboardLayout>
  );
}
