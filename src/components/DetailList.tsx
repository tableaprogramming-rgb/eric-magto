import type { DetailItem } from "@/lib/types";

export default function DetailList({ details, className = "" }: { details: DetailItem[]; className?: string }) {
  return (
    <ul className={`space-y-1.5 pl-4 text-sm text-zinc-700 dark:text-zinc-300 ${className}`}>
      {details.map((detail, i) => (
        <li key={i} className="list-disc marker:text-zinc-400 dark:marker:text-zinc-600">
          {detail.text}
          {detail.link && (
            <>
              {" "}
              <a
                href={detail.link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline dark:text-blue-400 print:text-zinc-700"
              >
                {detail.link.label}
              </a>
            </>
          )}
          {detail.subItems && detail.subItems.length > 0 && (
            <ul className="mt-1.5 space-y-1 pl-4">
              {detail.subItems.map((sub, j) => (
                <li
                  key={j}
                  className="list-[circle] text-zinc-600 marker:text-zinc-400 dark:text-zinc-400 dark:marker:text-zinc-600"
                >
                  {sub}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
