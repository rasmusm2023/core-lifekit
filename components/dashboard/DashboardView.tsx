"use client";

import {
  AddDashboardCardDialog,
  EditDashboardCardDialog,
} from "@/components/dashboard/DashboardCardDialogs";
import { ManageableDashboardCard } from "@/components/dashboard/ManageableDashboardCard";
import { useDashboardConfig } from "@/lib/dashboard/useDashboardConfig";
import type { DashboardCardConfig } from "@/lib/dashboard/types";
import { Blankslate } from "@primer/react/experimental";
import { Button, Heading, Stack, Text } from "@primer/react";
import { useState } from "react";

function notifyDashboardUpdated() {
  window.dispatchEvent(new Event("lifekit-dashboard-updated"));
}

export function DashboardView() {
  const { config, isReady, addCard, updateCard, removeCard, moveCard } =
    useDashboardConfig();
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editingCardId, setEditingCardId] = useState<string | null>(null);

  if (!isReady || !config) {
    return null;
  }

  const usedFeatureSlugs = config.cards.map((card) => card.featureSlug);
  const editingCard = config.cards.find((card) => card.id === editingCardId) ?? null;
  const editingIndex = editingCard
    ? config.cards.findIndex((card) => card.id === editingCard.id)
    : -1;

  function handleAdd(featureSlug: Parameters<typeof addCard>[0]) {
    addCard(featureSlug);
    notifyDashboardUpdated();
  }

  function handleSave(updates: Partial<DashboardCardConfig>) {
    if (!editingCard) {
      return;
    }

    updateCard(editingCard.id, updates);
    notifyDashboardUpdated();
  }

  function handleRemove(cardId: string) {
    removeCard(cardId);
    notifyDashboardUpdated();
  }

  function handleMove(direction: "up" | "down") {
    if (!editingCard) {
      return;
    }

    moveCard(editingCard.id, direction);
    notifyDashboardUpdated();
  }

  return (
    <>
      <Stack direction="vertical" gap="spacious">
        <Stack
          direction="horizontal"
          gap="normal"
          align="center"
          justify="space-between"
          wrap="wrap"
        >
          <Stack direction="vertical" gap="condensed">
            <Heading as="h2">Your dashboard</Heading>
            <Text as="p">
              Add the features you need and personalize each card to match how you
              organize your life.
            </Text>
          </Stack>
          <Button onClick={() => setAddDialogOpen(true)}>Add feature</Button>
        </Stack>

        {config.cards.length === 0 ? (
          <Blankslate border>
            <Blankslate.Heading>Start with a blank canvas</Blankslate.Heading>
            <Blankslate.Description>
              Your dashboard is empty. Add workout planning, meal prep, todos, or
              any other feature that fits your routine.
            </Blankslate.Description>
            <Blankslate.PrimaryAction onClick={() => setAddDialogOpen(true)}>
              Add your first feature
            </Blankslate.PrimaryAction>
          </Blankslate>
        ) : (
          <div className="dashboard-grid">
            {config.cards.map((card) => (
              <ManageableDashboardCard
                key={card.id}
                card={card}
                onEdit={() => setEditingCardId(card.id)}
                onRemove={() => handleRemove(card.id)}
              />
            ))}
          </div>
        )}
      </Stack>

      <AddDashboardCardDialog
        isOpen={addDialogOpen}
        usedFeatureSlugs={usedFeatureSlugs}
        onClose={() => setAddDialogOpen(false)}
        onAdd={handleAdd}
      />

      <EditDashboardCardDialog
        card={editingCard}
        canMoveUp={editingIndex > 0}
        canMoveDown={editingIndex >= 0 && editingIndex < config.cards.length - 1}
        onClose={() => setEditingCardId(null)}
        onSave={handleSave}
        onMove={handleMove}
      />
    </>
  );
}
