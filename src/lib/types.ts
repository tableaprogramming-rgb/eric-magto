import type { Affiliation } from "./affiliations";

export type Category =
  | "academic"
  | "teaching"
  | "work"
  | "research"
  | "patent"
  | "advisory"
  | "mentoring"
  | "judging"
  | "training";

export interface DetailItem {
  text: string;
  subItems?: string[];
  /** Optional link shown after the text. */
  link?: { label: string; url: string };
  /** Calendar year this specific item belongs to, used to group bullet-style tabs by year (e.g. one teaching entry's individual terms). */
  year?: number;
}

export interface TimelineEntry {
  id: string;
  category: Category;
  title: string;
  subtitle?: string;
  startYear: number;
  endYear: number | "present";
  summary: string;
  details?: DetailItem[];
  tags?: string[];
  link?: { label: string; url: string };
  /** Organization this entry was done under (shown as a capsule in bullet-style tabs). */
  affiliation?: Affiliation;
  /** Eric's role on this item (e.g. "Co-author", "Thesis Adviser"), shown as a capsule in bullet-style tabs. */
  role?: string;
}

export interface CategoryMeta {
  label: string;
  dot: string;
  chipActive: string;
  chipInactive: string;
  badge: string;
}

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  academic: {
    label: "Academic Appointment",
    dot: "bg-violet-500",
    chipActive: "bg-violet-600 text-white border-violet-600",
    chipInactive: "bg-white text-violet-700 border-violet-200 hover:bg-violet-50",
    badge: "bg-violet-50 text-violet-700 ring-1 ring-inset ring-violet-600/20 dark:bg-violet-500/15 dark:text-violet-300 dark:ring-violet-400/30",
  },
  teaching: {
    label: "Teaching",
    dot: "bg-blue-500",
    chipActive: "bg-blue-600 text-white border-blue-600",
    chipInactive: "bg-white text-blue-700 border-blue-200 hover:bg-blue-50",
    badge: "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20 dark:bg-blue-500/15 dark:text-blue-300 dark:ring-blue-400/30",
  },
  work: {
    label: "Industry",
    dot: "bg-emerald-500",
    chipActive: "bg-emerald-600 text-white border-emerald-600",
    chipInactive: "bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50",
    badge: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/30",
  },
  research: {
    label: "Research",
    dot: "bg-amber-500",
    chipActive: "bg-amber-600 text-white border-amber-600",
    chipInactive: "bg-white text-amber-700 border-amber-200 hover:bg-amber-50",
    badge: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-400/30",
  },
  patent: {
    label: "Patent / IP",
    dot: "bg-orange-500",
    chipActive: "bg-orange-600 text-white border-orange-600",
    chipInactive: "bg-white text-orange-700 border-orange-200 hover:bg-orange-50",
    badge: "bg-orange-50 text-orange-700 ring-1 ring-inset ring-orange-600/20 dark:bg-orange-500/15 dark:text-orange-300 dark:ring-orange-400/30",
  },
  advisory: {
    label: "Capstone & Thesis Advisory",
    dot: "bg-rose-500",
    chipActive: "bg-rose-600 text-white border-rose-600",
    chipInactive: "bg-white text-rose-700 border-rose-200 hover:bg-rose-50",
    badge: "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-400/30",
  },
  mentoring: {
    label: "Mentoring",
    dot: "bg-cyan-500",
    chipActive: "bg-cyan-600 text-white border-cyan-600",
    chipInactive: "bg-white text-cyan-700 border-cyan-200 hover:bg-cyan-50",
    badge: "bg-cyan-50 text-cyan-700 ring-1 ring-inset ring-cyan-600/20 dark:bg-cyan-500/15 dark:text-cyan-300 dark:ring-cyan-400/30",
  },
  judging: {
    label: "Judging",
    dot: "bg-fuchsia-500",
    chipActive: "bg-fuchsia-600 text-white border-fuchsia-600",
    chipInactive: "bg-white text-fuchsia-700 border-fuchsia-200 hover:bg-fuchsia-50",
    badge: "bg-fuchsia-50 text-fuchsia-700 ring-1 ring-inset ring-fuchsia-600/20 dark:bg-fuchsia-500/15 dark:text-fuchsia-300 dark:ring-fuchsia-400/30",
  },
  training: {
    label: "Training & Development",
    dot: "bg-slate-500",
    chipActive: "bg-slate-600 text-white border-slate-600",
    chipInactive: "bg-white text-slate-700 border-slate-200 hover:bg-slate-50",
    badge: "bg-slate-50 text-slate-700 ring-1 ring-inset ring-slate-600/20 dark:bg-slate-500/15 dark:text-slate-300 dark:ring-slate-400/30",
  },
};

export interface Project {
  id: string;
  /** Heading the project is listed under on the Projects tab. */
  group: "Open Source" | "Lessons";
  title: string;
  description: string;
  tags?: string[];
  links: { label: string; url: string }[];
}
