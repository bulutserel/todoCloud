"use client";

import { SegmentedControl } from "@/components/ui/segmented-control";

export type AppViewMode = "dashboard" | "calendar";

const VIEW_OPTIONS: { value: AppViewMode; label: string }[] = [
  { value: "dashboard", label: "Dashboard" },
  { value: "calendar", label: "Calendar" },
];

type ViewSwitcherProps = {
  view: AppViewMode;
  onViewChange: (view: AppViewMode) => void;
};

export function ViewSwitcher({ view, onViewChange }: ViewSwitcherProps) {
  return (
    <SegmentedControl
      aria-label="View"
      options={VIEW_OPTIONS}
      value={view}
      onChange={onViewChange}
    />
  );
}
