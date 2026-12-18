import Sidebar from "@/components/Sidebar";
import CVTabs from "@/components/CVTabs";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[280px_1fr] lg:gap-12 lg:px-8 lg:py-16">
        <Sidebar />
        <section>
          <CVTabs />
        </section>
      </main>
    </div>
  );
}
