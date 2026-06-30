import { AreaPlaceholder } from "@/components/AreaPlaceholder";
import { DashboardLayout } from "@/components/DashboardLayout";

export default function NotesPage() {
  return (
    <DashboardLayout
      title="Notes"
      description="Quick thoughts, ideas, and reference material."
    >
      <AreaPlaceholder
        title="Notes coming soon"
        description="This space will hold unstructured notes and linked ideas for your second brain."
      />
    </DashboardLayout>
  );
}
