"use client";

import { useId } from "react";

import { controlClassName } from "@/components/ui/control-styles";

type TodoSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export function TodoSearch({ value, onChange }: TodoSearchProps) {
  const searchId = useId();

  return (
    <div className="w-full sm:w-64 sm:shrink-0">
      <label htmlFor={searchId} className="sr-only">
        Search
      </label>
      <input
        id={searchId}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search todos"
        autoComplete="off"
        className={controlClassName}
      />
    </div>
  );
}
