"use client";

import { SegmentedControl } from "@/components/ui/segmented-control";
import { ViewSwitcher, type AppViewMode } from "@/features/todos/components/view-switcher";
import {
  PRIORITY_FILTER_OPTIONS,
  STATUS_FILTER_OPTIONS,
  type PriorityFilter,
  type StatusFilter,
  type TodoQuery,
} from "@/lib/todo-query";

type TodoToolbarProps = {
  view: AppViewMode;
  onViewChange: (view: AppViewMode) => void;
  query: TodoQuery;
  onQueryChange: (next: TodoQuery) => void;
  resultCount: number;
};

export function TodoToolbar({
  view,
  onViewChange,
  query,
  onQueryChange,
  resultCount,
}: TodoToolbarProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-3">
        <ViewSwitcher view={view} onViewChange={onViewChange} />
        <SegmentedControl
          aria-label="Status"
          options={STATUS_FILTER_OPTIONS}
          value={query.status}
          onChange={(status: StatusFilter) =>
            onQueryChange({ ...query, status })
          }
        />
        <SegmentedControl
          aria-label="Priority"
          options={PRIORITY_FILTER_OPTIONS}
          value={query.priority}
          onChange={(priority: PriorityFilter) =>
            onQueryChange({ ...query, priority })
          }
        />
      </div>
      <p className="text-xs text-text-secondary" aria-live="polite">
        {resultCount} {resultCount === 1 ? "result" : "results"}
      </p>
    </div>
  );
}
