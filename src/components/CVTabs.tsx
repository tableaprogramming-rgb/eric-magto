"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { projects, timelineEntries } from "@/lib/cv-data";
import { CV_TABS, type CVTab } from "@/lib/tabs";
import { buildBulletGroups } from "@/lib/bullets";
import TimelineEntryCard from "./TimelineEntryCard";
import BulletGroupList from "./BulletGroupList";
import SubjectList from "./SubjectList";
import ProjectList from "./ProjectList";
import { buildSubjectGroups } from "@/lib/teaching";

function effectiveEnd(endYear: number | "present") {
  return endYear === "present" ? Infinity : endYear;
}

function tabFromHash(): string | null {
  if (typeof window === "undefined") return null;
  const id = window.location.hash.replace(/^#/, "");
  return CV_TABS.some((tab) => tab.id === id) ? id : null;
}

function TabPanelContent({ tab }: { tab: CVTab }) {
  const entries = timelineEntries.filter((e) => tab.categories.includes(e.category));

  if (tab.style === "timeline") {
    const sorted = [...entries].sort((a, b) => {
      const diff = effectiveEnd(b.endYear) - effectiveEnd(a.endYear);
      if (diff !== 0) return diff;
      return b.startYear - a.startYear;
    });
    if (sorted.length === 0) return <p className="mt-6 text-sm text-zinc-500">Nothing here yet.</p>;
    return (
      <>
        <p className="mt-3 text-xs text-zinc-400 dark:text-zinc-500 print:hidden">
          {sorted.length} {sorted.length === 1 ? "entry" : "entries"}
        </p>
        <ol className="relative mt-6 space-y-5 border-l border-zinc-200 pl-7 dark:border-zinc-800 print:mt-2 print:space-y-4 print:border-0 print:pl-0">
          {sorted.map((entry) => (
            <TimelineEntryCard key={entry.id} entry={entry} />
          ))}
        </ol>
      </>
    );
  }

  if (tab.style === "projects") {
    return (
      <>
        <p className="mt-3 text-xs text-zinc-400 dark:text-zinc-500 print:hidden">
          {projects.length} {projects.length === 1 ? "project" : "projects"}
        </p>
        <ProjectList projects={projects} />
      </>
    );
  }

  if (tab.style === "subjects") {
    const subjectGroups = buildSubjectGroups(entries);
    const count = subjectGroups.reduce((sum, g) => sum + g.subjects.length, 0);
    if (count === 0) return <p className="mt-6 text-sm text-zinc-500">Nothing here yet.</p>;
    return (
      <>
        <p className="mt-3 text-xs text-zinc-400 dark:text-zinc-500 print:hidden">
          {count} {count === 1 ? "subject" : "subjects"}
        </p>
        <SubjectList groups={subjectGroups} />
      </>
    );
  }

  const groups = buildBulletGroups(entries);
  const total = groups.reduce((sum, g) => sum + g.rows.length, 0);
  if (groups.length === 0) return <p className="mt-6 text-sm text-zinc-500">Nothing here yet.</p>;
  return (
    <>
      <p className="mt-3 text-xs text-zinc-400 dark:text-zinc-500 print:hidden">
        {total} {total === 1 ? "entry" : "entries"}
      </p>
      <BulletGroupList groups={groups} />
    </>
  );
}

export default function CVTabs() {
  const [activeTabId, setActiveTabId] = useState(CV_TABS[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Open the tab named in the URL (e.g. /#teaching) and follow back/forward navigation.
  useEffect(() => {
    const sync = () => {
      const fromHash = tabFromHash();
      if (fromHash) setActiveTabId(fromHash);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  // On narrow screens the tab row scrolls sideways: keep the active tab in view without moving the page.
  useEffect(() => {
    const index = CV_TABS.findIndex((tab) => tab.id === activeTabId);
    const button = tabRefs.current[index];
    const list = button?.parentElement;
    if (!button || !list) return;
    const left = button.offsetLeft - list.offsetLeft;
    const right = left + button.offsetWidth;
    if (left < list.scrollLeft) list.scrollLeft = left - 16;
    else if (right > list.scrollLeft + list.clientWidth) list.scrollLeft = right - list.clientWidth + 16;
  }, [activeTabId]);

  function selectTab(id: string) {
    setActiveTabId(id);
    const url = id === CV_TABS[0].id ? window.location.pathname + window.location.search : `#${id}`;
    window.history.replaceState(null, "", url);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const current = CV_TABS.findIndex((tab) => tab.id === activeTabId);
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (current + 1) % CV_TABS.length;
    else if (event.key === "ArrowLeft") next = (current - 1 + CV_TABS.length) % CV_TABS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = CV_TABS.length - 1;
    if (next === null) return;
    event.preventDefault();
    selectTab(CV_TABS[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="CV sections"
        onKeyDown={onKeyDown}
        className="-mx-4 flex gap-1 overflow-x-auto border-b border-zinc-200 px-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 dark:border-zinc-800 print:hidden"
      >
        {CV_TABS.map((tab, i) => {
          const active = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`panel-${tab.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => selectTab(tab.id)}
              className={`-mb-px shrink-0 whitespace-nowrap rounded-t-md border-b-2 px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600 ${
                active
                  ? "border-blue-600 text-blue-700 dark:border-blue-400 dark:text-blue-300"
                  : "border-transparent text-zinc-500 hover:border-zinc-300 hover:text-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-200"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Every panel is rendered so the printed CV includes all sections; only the active one shows on screen. */}
      {CV_TABS.map((tab) => (
        <div
          key={tab.id}
          id={`panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          className={`${tab.id === activeTabId ? "" : "hidden"} print:mb-6 print:block`}
        >
          <h2 className="hidden border-b border-zinc-300 pb-1 text-sm font-semibold uppercase tracking-wider text-zinc-800 print:block">
            {tab.label}
          </h2>
          <TabPanelContent tab={tab} />
        </div>
      ))}
    </div>
  );
}
