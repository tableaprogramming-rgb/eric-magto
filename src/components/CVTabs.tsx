"use client";

import { useMemo, useState } from "react";
import { timelineEntries } from "@/lib/cv-data";
import { CV_TABS } from "@/lib/tabs";
import TimelineEntryCard from "./TimelineEntryCard";

function effectiveEnd(endYear: number | "present") {
  return endYear === "present" ? Infinity : endYear;
}

export default function CVTabs() {
  const [activeTabId, setActiveTabId] = useState(CV_TABS[0].id);
  const activeTab = CV_TABS.find((tab) => tab.id === activeTabId) ?? CV_TABS[0];

  const entries = useMemo(() => {
    return timelineEntries
      .filter((e) => activeTab.categories.includes(e.category))
      .sort((a, b) => {
        const diff = effectiveEnd(b.endYear) - effectiveEnd(a.endYear);
        if (diff !== 0) return diff;
        return b.startYear - a.startYear;
      });
  }, [activeTab]);

  return (
    <div>
      <div className="flex flex-wrap gap-1 border-b border-zinc-200">
        {CV_TABS.map((tab) => {
          const active = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTabId(tab.id)}
              className={`-mb-px rounded-t-md border-b-2 px-3 py-2 text-sm font-medium transition-colors ${
                active
                  ? "border-blue-600 text-blue-700"
                  : "border-transparent text-zinc-500 hover:border-zinc-300 hover:text-zinc-800"
              }`}
              aria-selected={active}
              role="tab"
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-xs text-zinc-400">
        {entries.length} {entries.length === 1 ? "entry" : "entries"}
      </p>

      {entries.length > 0 ? (
        <ol className="relative mt-6 space-y-5 border-l border-zinc-200 pl-7">
          {entries.map((entry) => (
            <TimelineEntryCard key={entry.id} entry={entry} />
          ))}
        </ol>
      ) : (
        <p className="mt-6 text-sm text-zinc-500">Nothing here yet.</p>
      )}
    </div>
  );
}
