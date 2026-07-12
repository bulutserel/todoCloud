"use client";

import { useId } from "react";

import { controlClassName } from "@/components/ui/control-styles";

type DateTimeFieldsProps = {
  legend: string;
  dateName: string;
  timeName: string;
  dateValue: string;
  timeValue: string;
  onDateChange: (value: string) => void;
  onTimeChange: (value: string) => void;
};

export function DateTimeFields({
  legend,
  dateName,
  timeName,
  dateValue,
  timeValue,
  onDateChange,
  onTimeChange,
}: DateTimeFieldsProps) {
  const dateId = useId();
  const timeId = useId();

  return (
    <fieldset className="flex flex-col gap-3 border-0 p-0">
      <legend className="text-sm font-medium text-text">{legend}</legend>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5" htmlFor={dateId}>
          <span className="text-sm text-text-secondary">Date</span>
          <input
            id={dateId}
            type="date"
            name={dateName}
            value={dateValue}
            onChange={(event) => onDateChange(event.target.value)}
            className={controlClassName}
          />
        </label>
        <label className="flex flex-col gap-1.5" htmlFor={timeId}>
          <span className="text-sm text-text-secondary">Time</span>
          <input
            id={timeId}
            type="time"
            name={timeName}
            value={timeValue}
            onChange={(event) => onTimeChange(event.target.value)}
            className={controlClassName}
          />
        </label>
      </div>
    </fieldset>
  );
}
