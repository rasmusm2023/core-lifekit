"use client";

import { Blankslate } from "@primer/react/experimental";

type AreaPlaceholderProps = {
  title: string;
  description: string;
};

export function AreaPlaceholder({ title, description }: AreaPlaceholderProps) {
  return (
    <Blankslate border>
      <Blankslate.Heading>{title}</Blankslate.Heading>
      <Blankslate.Description>{description}</Blankslate.Description>
      <Blankslate.PrimaryAction href="/dashboard">
        Back to dashboard
      </Blankslate.PrimaryAction>
    </Blankslate>
  );
}
