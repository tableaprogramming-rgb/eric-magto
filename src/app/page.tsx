import { ProfileDetails, ProfileHeader } from "@/components/Sidebar";
import CVTabs from "@/components/CVTabs";
import { personJsonLd } from "@/lib/structured-data";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 print:bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10 sm:px-6 lg:grid lg:grid-cols-[280px_1fr] lg:gap-12 lg:px-8 lg:py-16 print:max-w-none print:gap-6 print:p-0">
        <aside className="space-y-6 lg:sticky lg:top-8 lg:h-fit">
          <ProfileHeader />
          {/* On wide screens the details sit in the sidebar. */}
          <div className="hidden lg:block print:hidden">
            <ProfileDetails />
          </div>
        </aside>

        <section aria-label="Experience" className="order-2 min-w-0">
          <CVTabs />
        </section>

        {/* On phones the details come after the experience; in print they come before it. */}
        <div className="order-3 border-t border-zinc-200 pt-8 lg:hidden dark:border-zinc-800 print:order-1 print:block! print:border-0 print:pt-0">
          <ProfileDetails />
        </div>
      </main>
    </div>
  );
}
