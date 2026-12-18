"use client";

import { useMemo, useState } from "react";
import { timelineEntries } from "@/lib/cv-data";
import { CATEGORY_META, type Category } from "@/lib/types";
import TimelineEntryCard from "./TimelineEntryCard";

const ALL_CATEGORIES = Object.keys(CATEGORY_META) as Category[];

function effectiveEnd(endYear: number | "present") {
  return endYear === "present" ? Infinity : endYear;
}

export default function TimelineExplorer() {
  const minYearBound = Math.min(...timelineEntries.map((e) => e.startYear));
  const maxYearBound = Math.max(...timelineEntries.map((e) => e.startYear));

  const [activeCategories, setActiveCategories] = useState<Set<Category>>(new Set(ALL_CATEGORIES));
  const [minYear, setMinYear] = useState(minYearBound);

  function toggleCategory(cat: Category) {
    setActiveCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  }

  function resetFilters() {
    setActiveCategories(new Set(ALL_CATEGORIES));
    setMinYear(minYearBound);
  }

  const filtered = useMemo(() => {
    return timelineEntries
      .filter((e) => activeCategories.has(e.category))
      .filter((e) => effectiveEnd(e.endYear) >= minYear)
      .sort((a, b) => {
        const diff = effectiveEnd(b.endYear) - effectiveEnd(a.endYear);
        if (diff !== 0) return diff;
        return b.startYear - a.startYear;
      });
  }, [activeCategories, minYear]);

  const allSelected = activeCategories.size === ALL_CATEGORIES.length;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {ALL_CATEGORIES.map((cat) => {
          const meta = CATEGORY_META[cat];
          const active = activeCategories.has(cat);
          return (
            <button
              key={cat}
              type="button"
              onClick={() => toggleCategory(cat)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                active ? meta.chipActive : meta.chipInactive
              }`}
            >
              {meta.label}
            </button>
          );
        })}
        {(!allSelected || minYear !== minYearBound) && (
          <button
            type="button"
            onClick={resetFilters}
            className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-500 hover:bg-zinc-50"
          >
            Reset filters
          </button>
        )}
      </div>

      <div className="mt-4 flex items-center gap-3">
        <label htmlFor="minYear" className="text-xs font-medium whitespace-nowrap text-zinc-600">
          Since {minYear}
        </label>
        <input
          id="minYear"
          type="range"
          min={minYearBound}
          max={maxYearBound}
          value={minYear}
          onChange={(e) => setMinYear(Number(e.target.value))}
          className="w-full max-w-xs accent-blue-600"
        />
      </div>

      <p className="mt-3 text-xs text-zinc-400">
        {filtered.length} of {timelineEntries.length} entries
      </p>

      {filtered.length > 0 ? (
        <ol className="relative mt-6 space-y-5 border-l border-zinc-200 pl-7">
          {filtered.map((entry) => (
            <TimelineEntryCard key={entry.id} entry={entry} />
          ))}
        </ol>
      ) : (
        <p className="mt-6 text-sm text-zinc-500">No entries match the current filters.</p>
      )}
    </div>
  );
}
