"use client";

import { getFeatureHref } from "@/lib/dashboard/features";
import { getDashboardIcon } from "@/lib/dashboard/icons";
import type { DashboardCardConfig } from "@/lib/dashboard/types";
import { HomeIcon, SidebarCollapseIcon, SidebarExpandIcon } from "@primer/octicons-react";
import { IconButton, NavList, Text, VisuallyHidden } from "@primer/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type AppSidebarProps = {
  open: boolean;
  cards: DashboardCardConfig[];
  onToggle: () => void;
};

export function AppSidebar({ open, cards, onToggle }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`app-sidebar${open ? " app-sidebar-open" : " app-sidebar-collapsed"}`}
      aria-label="Main navigation"
    >
      <div className="app-sidebar-header">
        {open ? (
          <Text as="span" weight="semibold" className="app-sidebar-title">
            LifeKit
          </Text>
        ) : null}
        <IconButton
          aria-label={open ? "Hide sidebar" : "Show sidebar"}
          icon={open ? SidebarCollapseIcon : SidebarExpandIcon}
          variant="invisible"
          onClick={onToggle}
        />
      </div>

      <NavList aria-label="Dashboard navigation">
        <NavList.Item
          as={Link}
          href="/dashboard"
          aria-current={pathname === "/dashboard" ? "page" : undefined}
        >
          <NavList.LeadingVisual>
            <HomeIcon />
          </NavList.LeadingVisual>
          {open ? "Dashboard" : <VisuallyHidden>Dashboard</VisuallyHidden>}
        </NavList.Item>

        {cards.length > 0 ? <NavList.Divider /> : null}

        {cards.map((card) => {
          const href = getFeatureHref(card.featureSlug);
          const Icon = getDashboardIcon(card.iconId);

          return (
            <NavList.Item
              key={card.id}
              as={Link}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              title={open ? undefined : card.title}
            >
              <NavList.LeadingVisual>
                <Icon />
              </NavList.LeadingVisual>
              {open ? card.title : <VisuallyHidden>{card.title}</VisuallyHidden>}
            </NavList.Item>
          );
        })}
      </NavList>
    </aside>
  );
}
