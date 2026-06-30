import { AreaPlaceholder } from "@/components/AreaPlaceholder";
import { DashboardLayout } from "@/components/DashboardLayout";

export default function TodoListPage() {
  return (
    <DashboardLayout
      title="Todo List"
      description="Capture tasks, priorities, and daily action items."
    >
      <AreaPlaceholder
        title="Todo list coming soon"
        description="This space will let you add, complete, and organize tasks across your day."
      />
    </DashboardLayout>
  );
}
