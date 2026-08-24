import React from "react";
import { Search } from "lucide-react";

export const SORT_OPTIONS = [
  { value: "score_desc", label: "Highest match" },
  { value: "score_asc", label: "Lowest match" },
  { value: "experience_desc", label: "Most experience" },
  { value: "name_asc", label: "Name (A–Z)" },
];

export const EXPERIENCE_FILTERS = [
  { value: "all", label: "Any experience" },
  { value: "0-2", label: "0–2 years" },
  { value: "2-5", label: "2–5 years" },
  { value: "5+", label: "5+ years" },
];

function SelectControl({ value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-11 rounded-xl border border-border bg-card px-4 text-sm text-heading focus-visible:outline-none focus-visible:border-primary/60"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

export default function DashboardToolbar({
  search,
  onSearchChange,
  sort,
  onSortChange,
  experienceFilter,
  onExperienceFilterChange,
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name, email, or skill…"
          className="h-11 w-full rounded-xl border border-border bg-card pl-10 pr-4 text-sm text-heading placeholder:text-muted/70 focus-visible:outline-none focus-visible:border-primary/60"
        />
      </div>

      <SelectControl value={sort} onChange={onSortChange} options={SORT_OPTIONS} />
      <SelectControl
        value={experienceFilter}
        onChange={onExperienceFilterChange}
        options={EXPERIENCE_FILTERS}
      />
    </div>
  );
}
