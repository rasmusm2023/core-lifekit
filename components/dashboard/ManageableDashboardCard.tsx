"use client";

import { DashboardCard } from "@/components/DashboardCard";
import { getFeatureHref } from "@/lib/dashboard/features";
import { getDashboardIcon } from "@/lib/dashboard/icons";
import type { DashboardCardConfig } from "@/lib/dashboard/types";
import { PencilIcon, TrashIcon } from "@primer/octicons-react";
import { IconButton } from "@primer/react";

type ManageableDashboardCardProps = {
  card: DashboardCardConfig;
  onEdit: () => void;
  onRemove: () => void;
};

export function ManageableDashboardCard({
  card,
  onEdit,
  onRemove,
}: ManageableDashboardCardProps) {
  return (
    <div className="dashboard-card-manageable">
      <DashboardCard
        href={getFeatureHref(card.featureSlug)}
        title={card.title}
        description={card.description}
        icon={getDashboardIcon(card.iconId)}
        backgroundColor={card.backgroundColor}
      />

      <div className="dashboard-card-manage-actions">
        <IconButton
          aria-label={`Edit ${card.title}`}
          icon={PencilIcon}
          variant="invisible"
          size="small"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onEdit();
          }}
        />
        <IconButton
          aria-label={`Remove ${card.title}`}
          icon={TrashIcon}
          variant="danger"
          size="small"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onRemove();
          }}
        />
      </div>
    </div>
  );
}
