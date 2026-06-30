"use client";

import { DashboardLayout } from "@/components/DashboardLayout";
import { DashboardView } from "@/components/dashboard/DashboardView";

export default function DashboardPage() {
  return (
    <DashboardLayout title="Dashboard">
      <DashboardView />
    </DashboardLayout>
  );
}
