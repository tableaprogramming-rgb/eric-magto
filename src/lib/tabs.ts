import type { Category } from "./types";

export interface CVTab {
  id: string;
  label: string;
  categories: Category[];
  style: "timeline" | "bullets" | "subjects" | "projects";
}

export const CV_TABS: CVTab[] = [
  { id: "professional", label: "Professional Experience", categories: ["academic", "work"], style: "timeline" },
  { id: "teaching", label: "Teaching", categories: ["teaching"], style: "subjects" },
  {
    id: "research",
    label: "Research and Patent",
    categories: ["research", "patent", "advisory"],
    style: "bullets",
  },
  {
    id: "other",
    label: "Other Engagement",
    categories: ["mentoring", "judging", "training"],
    style: "bullets",
  },
  { id: "projects", label: "Projects", categories: [], style: "projects" },
];
