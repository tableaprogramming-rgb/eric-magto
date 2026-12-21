/** Organizations an entry can be tagged with, shown as a colored capsule on Research and Other Engagement rows. */
export type Affiliation = "usjr" | "geniihut" | "raykan";

export const AFFILIATIONS: Record<Affiliation, { label: string; name: string; className: string }> = {
  usjr: {
    label: "USJ-R",
    name: "University of San Jose-Recoletos",
    className:
      "bg-violet-50 text-violet-700 ring-violet-600/20 dark:bg-violet-500/15 dark:text-violet-300 dark:ring-violet-400/30",
  },
  geniihut: {
    label: "Geniihut Technologies",
    name: "Geniihut Technologies",
    className:
      "bg-amber-50 text-amber-800 ring-amber-600/25 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-400/30",
  },
  raykan: {
    label: "Raykan Technologies",
    name: "Raykan Technologies",
    className:
      "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/30",
  },
};
