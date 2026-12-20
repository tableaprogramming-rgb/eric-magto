"use client";

import { useState } from "react";
import type { BulletRow, BulletYearGroup } from "@/lib/bullets";

function BulletRowItem({ row }: { row: BulletRow }) {
  const [expanded, setExpanded] = useState(false);
  const hasDetails = Boolean(row.details && row.details.length > 0);

  return (
    <li className="py-3">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="font-medium text-zinc-900">
          {row.link ? (
            <a href={row.link.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {row.title}
            </a>
          ) : (
            row.title
          )}
        </span>
        {row.meta && <span className="text-sm text-zinc-500">{row.meta}</span>}
      </div>

      {row.description && <p className="mt-1 text-sm text-zinc-600">{row.description}</p>}

      {row.tags && row.tags.length > 0 && (
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {row.tags.map((tag) => (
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
            className="mt-1.5 text-xs font-medium text-blue-700 hover:underline"
            aria-expanded={expanded}
          >
            {expanded ? "Hide details" : "Show details"}
          </button>
          {expanded && (
            <ul className="mt-2 space-y-1.5 pl-4 text-sm text-zinc-700">
              {row.details!.map((detail, i) => (
                <li key={i} className="list-disc marker:text-zinc-400">
                  {detail.text}
                  {detail.subItems && detail.subItems.length > 0 && (
                    <ul className="mt-1.5 space-y-1 pl-4">
                      {detail.subItems.map((sub, j) => (
                        <li key={j} className="list-[circle] text-zinc-600 marker:text-zinc-400">
                          {sub}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </li>
  );
}

export default function BulletGroupList({ groups }: { groups: BulletYearGroup[] }) {
  return (
    <div className="mt-6 space-y-6">
      {groups.map((group) => (
        <div key={group.label}>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">{group.label}</h3>
          <ul className="mt-1 divide-y divide-zinc-100 border-t border-zinc-100">
            {group.rows.map((row) => (
              <BulletRowItem key={row.id} row={row} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
