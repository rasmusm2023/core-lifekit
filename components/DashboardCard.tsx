"use client";

import { getDashboardColorOption } from "@/lib/dashboard/colors";
import type { DashboardCardColor } from "@/lib/dashboard/types";
import { Card } from "@primer/react/experimental";
import type { Icon } from "@primer/octicons-react";
import Link from "next/link";

type DashboardCardProps = {
  href: string;
  title: string;
  description: string;
  icon: Icon;
  backgroundColor?: DashboardCardColor;
};

export function DashboardCard({
  href,
  title,
  description,
  icon,
  backgroundColor = "default",
}: DashboardCardProps) {
  const colors = getDashboardColorOption(backgroundColor);

  return (
    <Link href={href} className="dashboard-card-link">
      <Card
        as="section"
        padding="normal"
        className="dashboard-card-surface"
        style={{
          backgroundColor: colors.background,
          color: colors.foreground,
          borderColor: "var(--borderColor-default)",
        }}
      >
        <Card.Icon icon={icon} aria-hidden />
        <Card.Heading>{title}</Card.Heading>
        <Card.Description>{description}</Card.Description>
      </Card>
    </Link>
  );
}
