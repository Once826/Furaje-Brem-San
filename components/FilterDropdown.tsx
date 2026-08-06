"use client";

import { useEffect, useRef, useState } from "react";

interface Option {
  value: string;
  label: string;
}

export default function FilterDropdown({
  label,
  allLabel,
  options,
  selected,
  onChange,
  multiple = true,
}: {
  label: string;
  allLabel: string;
  options: Option[];
  selected: string[];
  onChange: (values: string[]) => void;
  multiple?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function toggle(value: string) {
    if (multiple) {
      onChange(
        selected.includes(value)
          ? selected.filter((v) => v !== value)
          : [...selected, value]
      );
    } else {
      onChange(selected.includes(value) ? [] : [value]);
      setOpen(false);
    }
  }

  const summary =
    selected.length === 0
      ? allLabel
      : selected
          .map((v) => options.find((o) => o.value === v)?.label ?? v)
          .join(", ");

  return (
    <div ref={ref} className="relative">
      <label className="mb-1 block text-sm font-semibold text-[var(--color-text)]">
        {label}
      </label>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="input-field flex w-full items-center justify-between gap-2 text-left"
      >
        <span className="truncate">{summary}</span>
        <span
          aria-hidden
          className="flex-shrink-0 text-xs text-[var(--color-text-muted)]"
        >
          {open ? "▴" : "▾"}
        </span>
      </button>

      {open && (
        <div
          role="listbox"
          aria-multiselectable={multiple}
          className="card absolute z-20 mt-1 max-h-64 w-full min-w-[12rem] overflow-auto p-1.5"
        >
          {options.map((option) => {
            const isSelected = selected.includes(option.value);
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => toggle(option.value)}
                className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-sm transition-colors ${
                  isSelected
                    ? "bg-[var(--color-primary-soft)] text-[var(--color-primary-dark)]"
                    : "text-[var(--color-text)] hover:bg-[var(--color-background)]"
                }`}
              >
                {multiple && (
                  <span
                    aria-hidden
                    className={`flex h-4 w-4 flex-shrink-0 items-center justify-center rounded border text-[10px] ${
                      isSelected
                        ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                        : "border-[var(--color-border)]"
                    }`}
                  >
                    {isSelected && "✓"}
                  </span>
                )}
                <span className="truncate">{option.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
