"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CATEGORY_META, type TimelineEntry } from "@/lib/types";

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
    <li className="relative">
      <span
        className={`absolute top-1.5 -left-[29px] h-3 w-3 rounded-full ring-4 ring-zinc-50 ${meta.dot}`}
        aria-hidden
      />
      <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${meta.badge}`}>{meta.label}</span>
          <span className="text-xs font-medium text-zinc-500">{formatRange(entry)}</span>
          {entry.endYear === "present" && (
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
              Ongoing
            </span>
          )}
        </div>

        <h3 className="mt-2 text-sm font-semibold text-zinc-900">
          {entry.link ? (
            <a href={entry.link.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {entry.title}
            </a>
          ) : (
            entry.title
          )}
        </h3>
        {entry.subtitle && <p className="mt-0.5 text-xs text-zinc-500">{entry.subtitle}</p>}
        <p className="mt-2 text-sm text-zinc-700">{entry.summary}</p>

        {entry.tags && entry.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {entry.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] text-zinc-600">
                {tag}
              </span>
            ))}
          </div>
        )}

        {hasDetails && (
          <>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="mt-3 text-xs font-medium text-blue-700 hover:underline"
              aria-expanded={expanded}
            >
              {expanded ? "Hide details" : "Show details"}
            </button>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <ul className="mt-3 space-y-2 border-t border-zinc-100 pt-3 text-sm text-zinc-700">
                    {entry.details!.map((detail, i) => (
                      <li key={i} className="list-disc pl-4 marker:text-zinc-400">
                        {detail.text}
                        {detail.subItems && detail.subItems.length > 0 && (
                          <ul className="mt-2 space-y-1.5 pl-4">
                            {detail.subItems.map((sub, j) => (
                              <li key={j} className="list-[circle] pl-1 text-zinc-600 marker:text-zinc-400">
                                {sub}
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </li>
  );
}
