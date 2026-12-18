import { profile } from "@/lib/cv-data";

export default function Sidebar() {
  return (
    <aside className="lg:sticky lg:top-8 lg:h-fit space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">{profile.name}</h1>
        <p className="mt-1 text-sm text-zinc-600">{profile.tagline}</p>
      </div>

      <div className="space-y-1 text-sm text-zinc-600">
        <p>{profile.location}</p>
        <p>{profile.phone}</p>
        {profile.emails.map((email) => (
          <p key={email}>
            <a href={`mailto:${email}`} className="hover:text-zinc-900 hover:underline">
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
              className="text-blue-700 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Research Interests</h2>
        <p className="mt-2 text-sm text-zinc-700">{profile.researchInterests.join(", ")}</p>
      </section>

      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Technical Skills</h2>
        <div className="mt-2 space-y-2">
          {profile.technicalSkills.map((group) => (
            <div key={group.group}>
              <p className="text-sm font-medium text-zinc-800">{group.group}</p>
              <p className="text-sm text-zinc-600">{group.items.join(", ")}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Spoken Languages</h2>
        <p className="mt-2 text-sm text-zinc-700">
          {profile.spokenLanguages.map((l) => `${l.language} (${l.level})`).join(", ")}
        </p>
      </section>
    </aside>
  );
}
