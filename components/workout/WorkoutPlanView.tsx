"use client";

import { AddExerciseDialog } from "@/components/workout/AddExerciseDialog";
import { MonthScheduleView } from "@/components/workout/MonthScheduleView";
import {
  BiWeekScheduleView,
  WeekScheduleView,
} from "@/components/workout/WeekScheduleView";
import {
  formatBiWeekHeading,
  formatMonthHeading,
  formatWeekHeading,
  getMondayOfWeek,
  parseDateKey,
} from "@/lib/workout/dates";
import { useWorkoutPlan } from "@/lib/workout/useWorkoutPlan";
import { getFrozenPlanMessage } from "@/lib/workout/frozen-plan";
import { resolveActiveDateKey } from "@/lib/workout/active-day";
import { isPlanFrozenForPeriod, SCHEDULE_PERIODS } from "@/lib/workout/types";
import { ChevronLeftIcon, ChevronRightIcon } from "@primer/octicons-react";
import {
  Banner,
  Button,
  Heading,
  IconButton,
  SegmentedControl,
  Spinner,
  Stack,
  Text,
  ToggleSwitch,
} from "@primer/react";
import { useId, useEffect, useMemo, useState } from "react";

export function WorkoutPlanView() {
  const {
    state,
    isReady,
    updateSchedulePeriod,
    navigatePrevious,
    navigateNext,
    goToToday,
    addExercise,
    removeExercise,
    togglePlanFrozen,
    setMuscleGroups,
  } = useWorkoutPlan();

  const keepPlanLabelId = useId();

  const [dialogState, setDialogState] = useState<{
    dateKey: string;
    dateLabel: string;
  } | null>(null);
  const [activeDateKey, setActiveDateKey] = useState<string | null>(null);

  useEffect(() => {
    if (!state) {
      return;
    }

    setActiveDateKey((current) => resolveActiveDateKey(state, current));
  }, [state?.anchorDate, state?.schedulePeriod, state]);

  const periodIndex = useMemo(() => {
    if (!state) {
      return 0;
    }

    return SCHEDULE_PERIODS.findIndex(
      (period) => period.value === state.schedulePeriod,
    );
  }, [state]);

  const periodHeading = useMemo(() => {
    if (!state) {
      return "";
    }

    const anchor = parseDateKey(state.anchorDate);

    if (state.schedulePeriod === "weekly") {
      return formatWeekHeading(getMondayOfWeek(anchor));
    }

    if (state.schedulePeriod === "biweekly") {
      return formatBiWeekHeading(getMondayOfWeek(anchor));
    }

    return formatMonthHeading(anchor);
  }, [state]);

  const planFrozen = state ? isPlanFrozenForPeriod(state) : false;

  function handlePeriodChange(index: number) {
    const next = SCHEDULE_PERIODS[index]?.value;
    if (next) {
      updateSchedulePeriod(next);
    }
  }

  function handleAddExercise(dateKey: string, dateLabel: string) {
    setDialogState({ dateKey, dateLabel });
  }

  if (!isReady || !state || !activeDateKey) {
    return (
      <Stack direction="vertical" align="center" padding="spacious">
        <Spinner size="large" />
      </Stack>
    );
  }

  return (
    <>
      <Stack direction="vertical" gap="spacious" className="workout-plan">
        <Stack
          direction="horizontal"
          gap="normal"
          align="center"
          justify="space-between"
          wrap="wrap"
          className="workout-plan-toolbar"
        >
          <Stack direction="vertical" gap="condensed">
            <Heading as="h2">Training schedule</Heading>
            <Text as="p" weight="semibold" className="workout-period-heading">
              {periodHeading}
            </Text>
          </Stack>

          <Stack direction="horizontal" gap="condensed" align="center" wrap="wrap">
            <IconButton
              aria-label="Previous period"
              icon={ChevronLeftIcon}
              onClick={navigatePrevious}
            />
            <Button onClick={goToToday}>Today</Button>
            <IconButton
              aria-label="Next period"
              icon={ChevronRightIcon}
              onClick={navigateNext}
            />
          </Stack>
        </Stack>

        <SegmentedControl
          aria-label="Schedule period"
          fullWidth
          onChange={handlePeriodChange}
        >
          {SCHEDULE_PERIODS.map((period, index) => (
            <SegmentedControl.Button
              key={period.value}
              selected={periodIndex === index}
            >
              {period.label}
            </SegmentedControl.Button>
          ))}
        </SegmentedControl>

        <Stack
          direction="horizontal"
          gap="normal"
          align="center"
          justify="space-between"
          wrap="wrap"
          className="workout-freeze-control"
        >
          <Stack direction="vertical" gap="condensed">
            <Text as="span" id={keepPlanLabelId} weight="semibold">
              Keep plan
            </Text>
            <Text as="span" size="small" className="workout-freeze-caption">
              Repeat this {state.schedulePeriod === "biweekly" ? "two-week" : state.schedulePeriod}{" "}
              layout when navigating periods
            </Text>
          </Stack>
          <ToggleSwitch
            aria-labelledby={keepPlanLabelId}
            checked={planFrozen}
            onClick={() => togglePlanFrozen(!planFrozen)}
            buttonLabelOn="Kept"
            buttonLabelOff="Off"
          />
        </Stack>

        {planFrozen ? (
          <Banner
            title="Plan kept"
            description={getFrozenPlanMessage(state.schedulePeriod)}
            variant="info"
          />
        ) : null}

        {state.schedulePeriod === "weekly" ? (
          <WeekScheduleView
            state={state}
            activeDateKey={activeDateKey}
            onSelectDate={setActiveDateKey}
            onAddExercise={handleAddExercise}
            onRemoveExercise={removeExercise}
            onMuscleGroupsChange={setMuscleGroups}
          />
        ) : null}

        {state.schedulePeriod === "biweekly" ? (
          <BiWeekScheduleView
            state={state}
            activeDateKey={activeDateKey}
            onSelectDate={setActiveDateKey}
            onAddExercise={handleAddExercise}
            onRemoveExercise={removeExercise}
            onMuscleGroupsChange={setMuscleGroups}
          />
        ) : null}

        {state.schedulePeriod === "monthly" ? (
          <MonthScheduleView
            state={state}
            activeDateKey={activeDateKey}
            onSelectDate={setActiveDateKey}
            onAddExercise={handleAddExercise}
            onRemoveExercise={removeExercise}
            onMuscleGroupsChange={setMuscleGroups}
          />
        ) : null}
      </Stack>

      <AddExerciseDialog
        dateLabel={dialogState?.dateLabel ?? ""}
        isOpen={dialogState !== null}
        onClose={() => setDialogState(null)}
        onSave={(input) => {
          if (dialogState) {
            addExercise(dialogState.dateKey, input);
          }
        }}
      />
    </>
  );
}
