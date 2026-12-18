import Sidebar from "@/components/Sidebar";
import TimelineExplorer from "@/components/TimelineExplorer";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[280px_1fr] lg:gap-12 lg:px-8 lg:py-16">
        <Sidebar />
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Explore the CV</h2>
          <p className="mt-1 text-sm text-zinc-600">
            Filter by category or scrub the year slider to explore education, teaching, research, and work history.
          </p>
          <div className="mt-5">
            <TimelineExplorer />
          </div>
        </section>
      </main>
    </div>
  );
}
