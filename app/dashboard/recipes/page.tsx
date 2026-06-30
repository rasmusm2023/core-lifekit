import { AreaPlaceholder } from "@/components/AreaPlaceholder";
import { DashboardLayout } from "@/components/DashboardLayout";

export default function RecipesPage() {
  return (
    <DashboardLayout
      title="Recipes"
      description="Save ingredients, steps, and links to your favorite dishes."
    >
      <AreaPlaceholder
        title="Recipe collection coming soon"
        description="This space will become your personal cookbook with searchable recipes and tags."
      />
    </DashboardLayout>
  );
}
