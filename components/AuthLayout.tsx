"use client";

import { AppHeader } from "@/components/AppHeader";
import { Heading, PageLayout, Stack, Text } from "@primer/react";
import type { ReactNode } from "react";

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
};

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: AuthLayoutProps) {
  return (
    <PageLayout containerWidth="full" padding="none">
      <PageLayout.Header padding="normal">
        <AppHeader homeHref="/login" />
      </PageLayout.Header>

      <PageLayout.Content padding="normal">
        <div className="auth-shell">
          <Stack
            as="main"
            direction="vertical"
            gap="normal"
            align="stretch"
            className="auth-panel"
            padding="spacious"
          >
            <Stack direction="vertical" gap="condensed">
              <Text as="p" weight="semibold" size="small" className="auth-brand">
                LifeKit
              </Text>
              <Heading as="h1">{title}</Heading>
              <Text as="p">{subtitle}</Text>
            </Stack>

            {children}

            <Stack direction="vertical" gap="condensed" align="center">
              {footer}
            </Stack>
          </Stack>
        </div>
      </PageLayout.Content>
    </PageLayout>
  );
}
