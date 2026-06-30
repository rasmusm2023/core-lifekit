"use client";

import { FEATURE_CATALOG } from "@/lib/dashboard/features";
import { DASHBOARD_COLOR_OPTIONS } from "@/lib/dashboard/colors";
import { DASHBOARD_ICON_OPTIONS } from "@/lib/dashboard/icons";
import type { DashboardCardConfig, FeatureSlug } from "@/lib/dashboard/types";
import { Button, Dialog, FormControl, Select, Stack, TextInput } from "@primer/react";
import { useEffect, useState } from "react";

type EditDashboardCardDialogProps = {
  card: DashboardCardConfig | null;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onClose: () => void;
  onSave: (updates: Partial<DashboardCardConfig>) => void;
  onMove: (direction: "up" | "down") => void;
};

export function EditDashboardCardDialog({
  card,
  canMoveUp,
  canMoveDown,
  onClose,
  onSave,
  onMove,
}: EditDashboardCardDialogProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [iconId, setIconId] = useState<DashboardCardConfig["iconId"]>("home");
  const [backgroundColor, setBackgroundColor] =
    useState<DashboardCardConfig["backgroundColor"]>("default");

  useEffect(() => {
    if (!card) {
      return;
    }

    setTitle(card.title);
    setDescription(card.description);
    setIconId(card.iconId);
    setBackgroundColor(card.backgroundColor);
  }, [card]);

  if (!card) {
    return null;
  }

  function handleClose() {
    onClose();
  }

  function handleSave() {
    if (!card) {
      return;
    }

    onSave({
      title: title.trim() || card.title,
      description: description.trim() || card.description,
      iconId,
      backgroundColor,
    });
    handleClose();
  }

  return (
    <Dialog
      title="Customize card"
      subtitle="Adjust how this feature appears on your dashboard."
      width="large"
      onClose={handleClose}
      footerButtons={[
        { content: "Cancel", onClick: handleClose },
        {
          content: "Save changes",
          buttonType: "primary",
          onClick: handleSave,
        },
      ]}
    >
      <Stack direction="vertical" gap="normal">
        <FormControl required>
          <FormControl.Label>Title</FormControl.Label>
          <TextInput value={title} onChange={(event) => setTitle(event.target.value)} block />
        </FormControl>

        <FormControl>
          <FormControl.Label>Description</FormControl.Label>
          <TextInput
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            block
          />
        </FormControl>

        <FormControl>
          <FormControl.Label>Icon</FormControl.Label>
          <Select block value={iconId} onChange={(event) => setIconId(event.target.value as DashboardCardConfig["iconId"])}>
            {DASHBOARD_ICON_OPTIONS.map((option) => (
              <Select.Option key={option.id} value={option.id}>
                {option.label}
              </Select.Option>
            ))}
          </Select>
        </FormControl>

        <FormControl>
          <FormControl.Label>Background color</FormControl.Label>
          <div className="dashboard-color-options">
            {DASHBOARD_COLOR_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`dashboard-color-swatch${backgroundColor === option.id ? " dashboard-color-swatch-selected" : ""}`}
                style={{ backgroundColor: option.background }}
                aria-label={option.label}
                aria-pressed={backgroundColor === option.id}
                onClick={() => setBackgroundColor(option.id)}
              />
            ))}
          </div>
        </FormControl>

        <Stack direction="horizontal" gap="condensed">
          <Button disabled={!canMoveUp} onClick={() => onMove("up")}>
            Move up
          </Button>
          <Button disabled={!canMoveDown} onClick={() => onMove("down")}>
            Move down
          </Button>
        </Stack>
      </Stack>
    </Dialog>
  );
}

type AddDashboardCardDialogProps = {
  isOpen: boolean;
  usedFeatureSlugs: FeatureSlug[];
  onClose: () => void;
  onAdd: (featureSlug: FeatureSlug) => void;
};

export function AddDashboardCardDialog({
  isOpen,
  usedFeatureSlugs,
  onClose,
  onAdd,
}: AddDashboardCardDialogProps) {
  const availableFeatures = FEATURE_CATALOG.filter(
    (feature) => !usedFeatureSlugs.includes(feature.slug),
  );

  if (!isOpen) {
    return null;
  }

  return (
    <Dialog
      title="Add a feature"
      subtitle="Choose something to add to your dashboard."
      width="large"
      onClose={onClose}
      footerButtons={[{ content: "Cancel", onClick: onClose }]}
    >
      {availableFeatures.length === 0 ? (
        <p>All available features are already on your dashboard.</p>
      ) : (
        <Stack direction="vertical" gap="condensed">
          {availableFeatures.map((feature) => (
            <Button
              key={feature.slug}
              block
              onClick={() => {
                onAdd(feature.slug);
                onClose();
              }}
            >
              {feature.defaultTitle}
            </Button>
          ))}
        </Stack>
      )}
    </Dialog>
  );
}
