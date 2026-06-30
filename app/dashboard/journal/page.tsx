import { AreaPlaceholder } from "@/components/AreaPlaceholder";
import { DashboardLayout } from "@/components/DashboardLayout";

export default function JournalPage() {
  return (
    <DashboardLayout
      title="Journal"
      description="Reflect on your day and capture meaningful moments."
    >
      <AreaPlaceholder
        title="Journal coming soon"
        description="This space will become your daily log for reflections, wins, and lessons."
      />
    </DashboardLayout>
  );
}
