"use client";

import { useMemo, useState } from "react";
import { timelineEntries } from "@/lib/cv-data";
import { CV_TABS } from "@/lib/tabs";
import { buildBulletGroups } from "@/lib/bullets";
import TimelineEntryCard from "./TimelineEntryCard";
import BulletGroupList from "./BulletGroupList";

function effectiveEnd(endYear: number | "present") {
  return endYear === "present" ? Infinity : endYear;
}

export default function CVTabs() {
  const [activeTabId, setActiveTabId] = useState(CV_TABS[0].id);
  const activeTab = CV_TABS.find((tab) => tab.id === activeTabId) ?? CV_TABS[0];

  const filteredEntries = useMemo(
    () => timelineEntries.filter((e) => activeTab.categories.includes(e.category)),
    [activeTab],
  );

  const sortedTimelineEntries = useMemo(() => {
    if (activeTab.style !== "timeline") return [];
    return [...filteredEntries].sort((a, b) => {
      const diff = effectiveEnd(b.endYear) - effectiveEnd(a.endYear);
      if (diff !== 0) return diff;
      return b.startYear - a.startYear;
    });
  }, [filteredEntries, activeTab.style]);

  const bulletGroups = useMemo(() => {
    if (activeTab.style !== "bullets") return [];
    return buildBulletGroups(filteredEntries);
  }, [filteredEntries, activeTab.style]);

  const totalRows =
    activeTab.style === "timeline"
      ? sortedTimelineEntries.length
      : bulletGroups.reduce((sum, g) => sum + g.rows.length, 0);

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
        {totalRows} {totalRows === 1 ? "entry" : "entries"}
      </p>

      {activeTab.style === "timeline" ? (
        sortedTimelineEntries.length > 0 ? (
          <ol className="relative mt-6 space-y-5 border-l border-zinc-200 pl-7">
            {sortedTimelineEntries.map((entry) => (
              <TimelineEntryCard key={entry.id} entry={entry} />
            ))}
          </ol>
        ) : (
          <p className="mt-6 text-sm text-zinc-500">Nothing here yet.</p>
        )
      ) : bulletGroups.length > 0 ? (
        <BulletGroupList groups={bulletGroups} />
      ) : (
        <p className="mt-6 text-sm text-zinc-500">Nothing here yet.</p>
      )}
    </div>
  );
}
