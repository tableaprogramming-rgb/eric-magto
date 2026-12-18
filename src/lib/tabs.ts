import type { Category } from "./types";

export interface CVTab {
  id: string;
  label: string;
  categories: Category[];
}

export const CV_TABS: CVTab[] = [
  { id: "professional", label: "Professional Experience", categories: ["academic", "work"] },
  { id: "teaching", label: "Teaching", categories: ["teaching"] },
  { id: "research", label: "Research and Patent", categories: ["research", "patent", "advisory"] },
  { id: "other", label: "Other Engagement", categories: ["mentoring", "judging", "training"] },
];
