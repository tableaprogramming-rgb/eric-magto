import type { Project } from "@/lib/types";
import { GitHubIcon } from "./Icons";
import Tags from "./Tags";

const GROUP_ORDER: Project["group"][] = ["Open Source", "Lessons"];

function ExternalIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

export default function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <div className="mt-6 space-y-8 print:mt-2 print:space-y-4">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        I define the concept, requirements and technical details, and review the result. The code is written with Claude.
      </p>
      {GROUP_ORDER.map((group) => {
        const items = projects.filter((p) => p.group === group);
        if (items.length === 0) return null;
        return (
          <div key={group}>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">{group}</h3>
            <ul className="mt-3 grid gap-4 sm:grid-cols-2 print:grid-cols-1 print:gap-2">
              {items.map((project) => (
                <li
                  key={project.id}
                  className="flex flex-col rounded-lg border border-zinc-200 bg-white p-4 shadow-sm break-inside-avoid dark:border-zinc-800 dark:bg-zinc-900 print:border-0 print:p-0 print:shadow-none"
                >
                  <a
                    href={project.links[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-zinc-900 hover:underline dark:text-zinc-100"
                  >
                    {project.title}
                  </a>
                  <p className="mt-1 flex-1 text-sm text-zinc-600 dark:text-zinc-400">{project.description}</p>
                  {project.tags && project.tags.length > 0 && <Tags tags={project.tags} className="mt-3" />}
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:underline dark:text-blue-400 print:text-zinc-700"
                      >
                        {link.label === "GitHub" ? <GitHubIcon className="h-3.5 w-3.5" /> : <ExternalIcon />}
                        {link.label}
                        <span className="hidden print:inline"> ({link.url})</span>
                      </a>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
