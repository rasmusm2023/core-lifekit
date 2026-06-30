import { AreaPlaceholder } from "@/components/AreaPlaceholder";
import { DashboardLayout } from "@/components/DashboardLayout";

export default function CalendarPage() {
  return (
    <DashboardLayout
      title="Calendar"
      description="See events, deadlines, and plans in one view."
    >
      <AreaPlaceholder
        title="Calendar coming soon"
        description="This space will show your schedule alongside tasks and routines."
      />
    </DashboardLayout>
  );
}
