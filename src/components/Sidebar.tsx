import { profile } from "@/lib/cv-data";
import type { ComponentType, ReactNode, SVGProps } from "react";
import PrintButton from "./PrintButton";
import Tags from "./Tags";
import {
  AwardIcon,
  CodeIcon,
  GitHubIcon,
  GraduationCapIcon,
  LanguagesIcon,
  LightbulbIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "./Icons";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const iconClass = "h-4 w-4 shrink-0 text-zinc-400 dark:text-zinc-500 print:text-zinc-600";

function linkIcon(url: string): Icon | null {
  if (url.includes("linkedin.com")) return LinkedInIcon;
  if (url.includes("github.com")) return GitHubIcon;
  return null;
}

/** One contact line: icon on the left, text on the right. */
function ContactRow({ icon: RowIcon, children }: { icon: Icon; children: ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <RowIcon className={`mt-0.5 ${iconClass}`} />
      <span className="min-w-0 break-words">{children}</span>
    </li>
  );
}

function SectionHeading({ icon: HeadingIcon, children }: { icon: Icon; children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 print:text-zinc-800">
      <HeadingIcon className="h-3.5 w-3.5 shrink-0" />
      {children}
    </h2>
  );
}

/** Name, tagline and contact details: always at the top of the page. */
export function ProfileHeader() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">{profile.name}</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{profile.tagline}</p>
      </div>

      <ul className="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400">
        <ContactRow icon={MapPinIcon}>{profile.location}</ContactRow>
        <ContactRow icon={PhoneIcon}>
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="hover:text-zinc-900 hover:underline dark:hover:text-zinc-100"
          >
            {profile.phone}
          </a>
        </ContactRow>
        {profile.emails.map((email) => (
          <ContactRow key={email} icon={MailIcon}>
            <a href={`mailto:${email}`} className="hover:text-zinc-900 hover:underline dark:hover:text-zinc-100">
              {email}
            </a>
          </ContactRow>
        ))}
        {profile.links.map((link) => {
          const LinkIcon = linkIcon(link.url);
          return (
            <li key={link.url} className="flex items-start gap-2.5">
              {LinkIcon ? <LinkIcon className={`mt-0.5 ${iconClass}`} /> : <span className="w-4 shrink-0" />}
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-0 break-words text-blue-700 hover:underline dark:text-blue-400 print:text-zinc-700"
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>

      <PrintButton />
    </div>
  );
}

/** Education, interests, skills and languages. */
export function ProfileDetails() {
  return (
    <div className="space-y-6 print:grid print:grid-cols-2 print:gap-x-8 print:gap-y-4 print:space-y-0">
      <section className="print:col-span-2">
        <SectionHeading icon={GraduationCapIcon}>Education</SectionHeading>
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
          <div className="pt-2">
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 print:text-zinc-700">Relevant coursework</p>
            <Tags tags={profile.education.coursework} className="mt-1.5" />
            <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">Capstone: {profile.education.capstone}</p>
          </div>
          <p className="flex items-start gap-1.5 pt-2 text-zinc-600 dark:text-zinc-400">
            <AwardIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-zinc-400 dark:text-zinc-500" />
            <span>Certification: {profile.education.certification}</span>
          </p>
        </div>
      </section>

      <section>
        <SectionHeading icon={LightbulbIcon}>Research Interests</SectionHeading>
        <Tags tags={profile.researchInterests} className="mt-2" />
      </section>

      <section>
        <SectionHeading icon={LanguagesIcon}>Spoken Languages</SectionHeading>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {profile.spokenLanguages.map((l) => (
            <span
              key={l.language}
              className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 print:border print:border-zinc-300 print:bg-transparent"
            >
              {l.language}
              <span className="text-zinc-400 dark:text-zinc-500"> · {l.level}</span>
            </span>
          ))}
        </div>
      </section>

      <section className="print:col-span-2">
        <SectionHeading icon={CodeIcon}>Technical Skills</SectionHeading>
        <div className="mt-2 space-y-3 print:grid print:grid-cols-3 print:gap-4 print:space-y-0">
          {profile.technicalSkills.map((group) => (
            <div key={group.group}>
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 print:text-zinc-700">{group.group}</p>
              <Tags tags={group.items} className="mt-1.5" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
