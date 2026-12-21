"use client";

import { useState } from "react";
import type { BulletRow, BulletYearGroup } from "@/lib/bullets";
import { AFFILIATIONS } from "@/lib/affiliations";
import DetailList from "./DetailList";
import Tags from "./Tags";

function BulletRowItem({ row }: { row: BulletRow }) {
  const [expanded, setExpanded] = useState(false);
  const hasDetails = Boolean(row.details && row.details.length > 0);
  const affiliation = row.affiliation ? AFFILIATIONS[row.affiliation] : null;
  // Don't repeat the organization when the subtitle is just its name.
  const meta = affiliation && row.meta === affiliation.name ? undefined : row.meta;

  return (
    <li className="py-3 break-inside-avoid print:py-1.5">
      {affiliation && (
        <span
          title={affiliation.name}
          className={`mb-1.5 inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset print:bg-transparent ${affiliation.className}`}
        >
          {affiliation.label}
        </span>
      )}
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="font-medium text-zinc-900 dark:text-zinc-100">
          {row.link ? (
            <a href={row.link.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {row.title}
            </a>
          ) : (
            row.title
          )}
        </span>
        {meta && <span className="text-sm text-zinc-500 dark:text-zinc-400">{meta}</span>}
      </div>

      {row.description && <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{row.description}</p>}

      {row.tags && row.tags.length > 0 && <Tags tags={row.tags} className="mt-1.5" />}

      {hasDetails && (
        <>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-1.5 rounded text-xs font-medium text-blue-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-blue-400 print:hidden"
            aria-expanded={expanded}
          >
            {expanded ? "Hide details" : "Show details"}
          </button>
          <DetailList details={row.details!} className={`mt-2 ${expanded ? "" : "hidden print:block"}`} />
        </>
      )}
    </li>
  );
}

export default function BulletGroupList({ groups }: { groups: BulletYearGroup[] }) {
  return (
    <div className="mt-6 space-y-6 print:mt-2 print:space-y-3">
      {groups.map((group) => (
        <div key={group.label}>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            {group.label}
          </h3>
          <ul className="mt-1 divide-y divide-zinc-100 border-t border-zinc-100 dark:divide-zinc-800 dark:border-zinc-800">
            {group.rows.map((row) => (
              <BulletRowItem key={row.id} row={row} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
