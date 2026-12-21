import { profile } from "@/lib/cv-data";
import PrintButton from "./PrintButton";

const sectionHeading =
  "text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 print:text-zinc-800";

/** Name, tagline and contact details: always at the top of the page. */
export function ProfileHeader() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">{profile.name}</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{profile.tagline}</p>
      </div>

      <div className="space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
        <p>{profile.location}</p>
        <p>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="hover:text-zinc-900 hover:underline dark:hover:text-zinc-100">
            {profile.phone}
          </a>
        </p>
        {profile.emails.map((email) => (
          <p key={email}>
            <a href={`mailto:${email}`} className="hover:text-zinc-900 hover:underline dark:hover:text-zinc-100">
              {email}
            </a>
          </p>
        ))}
        <div className="flex flex-col pt-1">
          {profile.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:underline dark:text-blue-400 print:text-zinc-700"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <PrintButton />
    </div>
  );
}

/** Education, interests, skills and languages. */
export function ProfileDetails() {
  return (
    <div className="space-y-6 print:grid print:grid-cols-2 print:gap-x-8 print:gap-y-4 print:space-y-0">
      <section className="print:col-span-2">
        <h2 className={sectionHeading}>Education</h2>
        <div className="mt-2 space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
          <p className="font-medium text-zinc-900 dark:text-zinc-100">
            {profile.education.link ? (
              <a
                href={profile.education.link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {profile.education.degree}
              </a>
            ) : (
              profile.education.degree
            )}
          </p>
          <p className="text-zinc-600 dark:text-zinc-400">{profile.education.school}</p>
          <p className="text-xs text-zinc-500">{profile.education.meta}</p>
          <p>{profile.education.gpa}</p>
          <details className="group print:hidden">
            <summary className="cursor-pointer list-none text-xs font-medium text-blue-700 hover:underline dark:text-blue-400 [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Show relevant coursework</span>
              <span className="hidden group-open:inline">Hide relevant coursework</span>
            </summary>
            <p className="mt-1 text-zinc-600 dark:text-zinc-400">{profile.education.coursework}</p>
          </details>
          <p className="hidden text-zinc-600 print:block">Coursework: {profile.education.coursework}</p>
          <p className="text-zinc-600 dark:text-zinc-400">Certification: {profile.education.certification}</p>
        </div>
      </section>

      <section>
        <h2 className={sectionHeading}>Research Interests</h2>
        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">{profile.researchInterests.join(", ")}</p>
      </section>

      <section>
        <h2 className={sectionHeading}>Spoken Languages</h2>
        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
          {profile.spokenLanguages.map((l) => `${l.language} (${l.level})`).join(", ")}
        </p>
      </section>

      <section className="print:col-span-2">
        <h2 className={sectionHeading}>Technical Skills</h2>
        <div className="mt-2 space-y-2 print:grid print:grid-cols-3 print:gap-4 print:space-y-0">
          {profile.technicalSkills.map((group) => (
            <div key={group.group}>
              <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{group.group}</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{group.items.join(", ")}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
