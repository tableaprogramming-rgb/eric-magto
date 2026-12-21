"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CATEGORY_META, type TimelineEntry } from "@/lib/types";
import DetailList from "./DetailList";
import Tags from "./Tags";

function formatRange(entry: TimelineEntry) {
  const end = entry.endYear === "present" ? "Present" : String(entry.endYear);
  if (entry.endYear === entry.startYear) return String(entry.startYear);
  return `${entry.startYear} – ${end}`;
}

export default function TimelineEntryCard({ entry }: { entry: TimelineEntry }) {
  const [expanded, setExpanded] = useState(false);
  const meta = CATEGORY_META[entry.category];
  const hasDetails = Boolean(entry.details && entry.details.length > 0);

  return (
    <li className="relative break-inside-avoid">
      <span
        className={`absolute top-1.5 -left-[29px] h-3 w-3 rounded-full ring-4 ring-zinc-50 dark:ring-zinc-950 print:hidden ${meta.dot}`}
        aria-hidden
      />
      <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 print:border-0 print:p-0 print:shadow-none">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium print:hidden ${meta.badge}`}>
            {meta.label}
          </span>
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{formatRange(entry)}</span>
          {entry.endYear === "present" && (
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 print:hidden">
              Ongoing
            </span>
          )}
        </div>

        <h3 className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          {entry.link ? (
            <a href={entry.link.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {entry.title}
            </a>
          ) : (
            entry.title
          )}
        </h3>
        {entry.subtitle && <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{entry.subtitle}</p>}
        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">{entry.summary}</p>

        {entry.tags && entry.tags.length > 0 && <Tags tags={entry.tags} className="mt-3" />}

        {hasDetails && (
          <>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="mt-3 rounded text-xs font-medium text-blue-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-blue-400 print:hidden"
              aria-expanded={expanded}
            >
              {expanded ? "Hide details" : "Show details"}
            </button>
            <div className="print:hidden">
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <DetailList
                      details={entry.details!}
                      className="mt-3 space-y-2 border-t border-zinc-100 pt-3 dark:border-zinc-800"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {/* Printed CVs always show the full details. */}
            <DetailList details={entry.details!} className="mt-2 hidden print:block" />
          </>
        )}
      </div>
    </li>
  );
}
