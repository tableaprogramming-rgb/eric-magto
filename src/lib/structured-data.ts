import { profile, timelineEntries } from "./cv-data";
import { siteUrl } from "./site";

const currentRoles = timelineEntries.filter(
  (e) => (e.category === "academic" || e.category === "work") && e.endYear === "present",
);

/** schema.org Person, so search engines can show a richer result for the name. */
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl.toString(),
  jobTitle: profile.tagline,
  address: { "@type": "PostalAddress", addressLocality: "Cebu City", addressCountry: "PH" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of San Jose-Recoletos", url: profile.education.link?.url },
  worksFor: currentRoles
    .filter((e) => e.subtitle)
    .map((e) => ({ "@type": "Organization", name: e.subtitle, ...(e.link ? { url: e.link.url } : {}) })),
  knowsAbout: [...profile.researchInterests, ...profile.technicalSkills.flatMap((g) => g.items)],
  knowsLanguage: profile.spokenLanguages.map((l) => l.language),
  sameAs: profile.links.map((l) => l.url),
};
