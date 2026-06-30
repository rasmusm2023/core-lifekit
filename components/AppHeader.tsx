"use client";

import { ColorModeSwitch } from "@/components/ColorModeSwitch";
import { useDashboardShell } from "@/components/dashboard/DashboardShellContext";
import { SidebarExpandIcon } from "@primer/octicons-react";
import { Header, IconButton, Text } from "@primer/react";
import Link from "next/link";

type AppHeaderProps = {
  title?: string;
  homeHref?: string;
  showSidebarToggle?: boolean;
};

export function AppHeader({
  title,
  homeHref = "/dashboard",
  showSidebarToggle = false,
}: AppHeaderProps) {
  const { sidebarOpen, toggleSidebar } = useDashboardShell();

  return (
    <Header>
      {showSidebarToggle && !sidebarOpen ? (
        <Header.Item>
          <IconButton
            aria-label="Show sidebar"
            icon={SidebarExpandIcon}
            variant="invisible"
            onClick={toggleSidebar}
          />
        </Header.Item>
      ) : null}
      <Header.Item>
        <Header.Link as={Link} href={homeHref}>
          LifeKit
        </Header.Link>
      </Header.Item>
      {title ? (
        <Header.Item full>
          <Text as="span" weight="semibold">
            {title}
          </Text>
        </Header.Item>
      ) : (
        <Header.Item full />
      )}
      <Header.Item>
        <ColorModeSwitch />
      </Header.Item>
    </Header>
  );
}
