"use client";

import type { NewExerciseInput } from "@/lib/workout/types";
import {
  Dialog,
  FormControl,
  Stack,
  TextInput,
  Textarea,
} from "@primer/react";
import { useState, type FormEvent } from "react";

type AddExerciseDialogProps = {
  dateLabel: string;
  isOpen: boolean;
  onClose: () => void;
  onSave: (input: NewExerciseInput) => void;
};

const emptyForm: NewExerciseInput = {
  name: "",
  sets: "",
  reps: "",
  notes: "",
};

export function AddExerciseDialog({
  dateLabel,
  isOpen,
  onClose,
  onSave,
}: AddExerciseDialogProps) {
  const [form, setForm] = useState<NewExerciseInput>(emptyForm);

  function resetAndClose() {
    setForm(emptyForm);
    onClose();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.name.trim()) {
      return;
    }

    onSave(form);
    resetAndClose();
  }

  if (!isOpen) {
    return null;
  }

  return (
    <Dialog
      title="Add exercise"
      subtitle={dateLabel}
      width="large"
      onClose={resetAndClose}
      footerButtons={[
        {
          content: "Cancel",
          onClick: resetAndClose,
        },
        {
          content: "Add exercise",
          buttonType: "primary",
          type: "submit",
          form: "add-exercise-form",
        },
      ]}
    >
      <form id="add-exercise-form" onSubmit={handleSubmit}>
        <Stack direction="vertical" gap="normal">
          <FormControl required>
            <FormControl.Label>Exercise name</FormControl.Label>
            <TextInput
              name="name"
              value={form.name}
              onChange={(event) =>
                setForm((current) => ({ ...current, name: event.target.value }))
              }
              placeholder="e.g. Bench press"
              block
              autoFocus
            />
          </FormControl>

          <Stack direction="horizontal" gap="normal">
            <FormControl>
              <FormControl.Label>Sets</FormControl.Label>
              <TextInput
                name="sets"
                value={form.sets ?? ""}
                onChange={(event) =>
                  setForm((current) => ({ ...current, sets: event.target.value }))
                }
                placeholder="3"
                block
              />
            </FormControl>

            <FormControl>
              <FormControl.Label>Reps</FormControl.Label>
              <TextInput
                name="reps"
                value={form.reps ?? ""}
                onChange={(event) =>
                  setForm((current) => ({ ...current, reps: event.target.value }))
                }
                placeholder="8-10"
                block
              />
            </FormControl>
          </Stack>

          <FormControl>
            <FormControl.Label>Notes</FormControl.Label>
            <Textarea
              name="notes"
              value={form.notes ?? ""}
              onChange={(event) =>
                setForm((current) => ({ ...current, notes: event.target.value }))
              }
              placeholder="Tempo, rest time, or form cues"
              block
              rows={3}
            />
          </FormControl>
        </Stack>
      </form>
    </Dialog>
  );
}
