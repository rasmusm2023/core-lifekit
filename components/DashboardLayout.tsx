"use client";

import { AppHeader } from "@/components/AppHeader";
import { PageLayout, Stack, Text } from "@primer/react";
import type { ReactNode } from "react";

type DashboardLayoutProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

export function DashboardLayout({
  title,
  description,
  children,
}: DashboardLayoutProps) {
  return (
    <PageLayout containerWidth="xlarge" padding="normal">
      <PageLayout.Header padding="normal">
        <AppHeader title={title} showSidebarToggle />
      </PageLayout.Header>

      <PageLayout.Content padding="normal">
        <Stack direction="vertical" gap="spacious">
          {description ? (
            <Stack direction="vertical" gap="condensed">
              <Text as="p">{description}</Text>
            </Stack>
          ) : null}
          {children}
        </Stack>
      </PageLayout.Content>
    </PageLayout>
  );
}
