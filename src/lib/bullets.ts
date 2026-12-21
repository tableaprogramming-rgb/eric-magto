import type { DetailItem, TimelineEntry } from "./types";

export interface BulletRow {
  id: string;
  title: string;
  meta?: string;
  description?: string;
  tags?: string[];
  details?: DetailItem[];
  link?: TimelineEntry["link"];
  affiliation?: TimelineEntry["affiliation"];
  role?: string;
}

export interface BulletYearGroup {
  key: number;
  label: string;
  rows: BulletRow[];
}

const ONGOING_KEY = Infinity;

function representativeYear(entry: TimelineEntry): number {
  return entry.endYear === "present" ? ONGOING_KEY : entry.endYear;
}

export function buildBulletGroups(entries: TimelineEntry[]): BulletYearGroup[] {
  const groups = new Map<number, BulletRow[]>();

  function pushRow(year: number, row: BulletRow) {
    const rows = groups.get(year) ?? [];
    rows.push(row);
    groups.set(year, rows);
  }

  for (const entry of entries) {
    const yearedDetails = entry.details?.filter((d) => typeof d.year === "number");
    if (yearedDetails && yearedDetails.length === entry.details?.length) {
      yearedDetails.forEach((detail, i) => {
        pushRow(detail.year as number, {
          id: `${entry.id}-${i}`,
          title: entry.title,
          meta: detail.text,
        });
      });
    } else {
      pushRow(representativeYear(entry), {
        id: entry.id,
        title: entry.title,
        meta: entry.subtitle,
        description: entry.summary,
        tags: entry.tags,
        details: entry.details,
        link: entry.link,
        affiliation: entry.affiliation,
        role: entry.role,
      });
    }
  }

  return Array.from(groups.entries())
    .sort((a, b) => b[0] - a[0])
    .map(([key, rows]) => ({
      key,
      label: key === ONGOING_KEY ? "Ongoing" : String(key),
      rows,
    }));
}
