import type { SubjectGroup } from "@/lib/teaching";
import { sectionCount } from "@/lib/teaching";
import Tags from "./Tags";

export default function SubjectList({ groups }: { groups: SubjectGroup[] }) {
  return (
    <div className="mt-6 space-y-8 print:mt-2 print:space-y-4">
      {groups.map((group) => (
        <div key={group.label}>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            {group.label}
          </h3>
          <ul className="mt-1 divide-y divide-zinc-100 border-t border-zinc-100 dark:divide-zinc-800 dark:border-zinc-800">
            {group.subjects.map((subject) => {
              const terms = subject.details ?? [];
              const sections = terms.reduce((sum, t) => sum + sectionCount(t.text), 0);
              return (
                <li key={subject.id} className="py-3 break-inside-avoid print:py-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">{subject.title}</span>
                    {terms.length > 0 && (
                      <span className="text-xs text-zinc-400 dark:text-zinc-500">
                        {terms.length} {terms.length === 1 ? "term" : "terms"}
                        {sections > 0 && ` · ${sections} ${sections === 1 ? "section" : "sections"}`}
                      </span>
                    )}
                  </div>
                  {subject.subtitle && (
                    <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{subject.subtitle}</p>
                  )}
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{subject.summary}</p>
                  {subject.tags && subject.tags.length > 0 && <Tags tags={subject.tags} className="mt-1.5" />}
                  {terms.length > 0 && (
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {terms.map((term) => (
                        <li
                          key={term.text}
                          className="rounded-md border border-zinc-200 px-2 py-0.5 text-[11px] text-zinc-600 dark:border-zinc-700 dark:text-zinc-300"
                        >
                          {term.text}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
