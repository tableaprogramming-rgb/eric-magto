import type { TimelineEntry } from "./types";

/**
 * Teaching subjects grouped by level and ordered from most advanced (top) to introductory (bottom).
 * Reorder the ids here to change the order on the Teaching tab.
 */
export const TEACHING_LEVELS: { label: string; ids: string[] }[] = [
  {
    label: "Capstone & Thesis",
    ids: [
      "teaching-thesis",
      "teaching-capstone",
    ],
  },
  {
    label: "Advanced & Electives",
    ids: [
      "teaching-nlp",
      "teaching-techno",
      "teaching-salesforce",
      "teaching-om-elec3",
    ],
  },
  {
    label: "Core",
    ids: [
      "teaching-hci",
      "teaching-webdev",
      "teaching-im1",
      "teaching-data-structures",
      "teaching-discrete-math",
    ],
  },
  {
    label: "Introductory",
    ids: [
      "teaching-psych29",
      "teaching-dva",
      "teaching-prog2",
      "teaching-ecprog",
      "teaching-prog1",
      "teaching-fit",
      "teaching-emptech",
    ],
  },
];

export interface SubjectGroup {
  label: string;
  subjects: TimelineEntry[];
}

export function buildSubjectGroups(entries: TimelineEntry[]): SubjectGroup[] {
  const byId = new Map(entries.map((e) => [e.id, e]));
  return TEACHING_LEVELS.map((level) => ({
    label: level.label,
    subjects: level.ids.map((id) => byId.get(id)).filter((e): e is TimelineEntry => Boolean(e)),
  })).filter((g) => g.subjects.length > 0);
}

/** Pulls "(N sections)" out of a term line so it can be totalled. */
export function sectionCount(text: string): number {
  const match = text.match(/\((\d+) sections?\)/);
  return match ? Number(match[1]) : 0;
}
