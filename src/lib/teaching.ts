import type { TimelineEntry } from "./types";

/**
 * Teaching subjects grouped by level and ordered from introductory to advanced.
 * Reorder the ids here to change the order on the Teaching tab.
 */
export const TEACHING_LEVELS: { label: string; ids: string[] }[] = [
  {
    label: "Introductory",
    ids: [
      "teaching-emptech",
      "teaching-fit",
      "teaching-prog1",
      "teaching-ecprog",
      "teaching-prog2",
      "teaching-dva",
      "teaching-psych29",
    ],
  },
  {
    label: "Core",
    ids: ["teaching-discrete-math", "teaching-data-structures", "teaching-im1", "teaching-webdev", "teaching-hci"],
  },
  {
    label: "Advanced & Electives",
    ids: ["teaching-om-elec3", "teaching-salesforce", "teaching-techno", "teaching-nlp"],
  },
  {
    label: "Capstone & Thesis",
    ids: ["teaching-capstone", "teaching-thesis"],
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
