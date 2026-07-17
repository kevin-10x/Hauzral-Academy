import Sidebar from '@/components/Sidebar';

export default function AIPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6">
      <div className="mx-auto flex max-w-7xl gap-6">
        <Sidebar />
        <section className="flex-1 soft-card p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">AI Mentor</p>
          <h1 className="mt-2 text-3xl font-semibold">Ask for help with code, projects and learning plans</h1>
          <div className="soft-card p-6">
            <p className="text-slate-300">HAUZRAL AI MENTOR</p>
            <p className="mt-4 text-sm text-slate-400">Examples: explain a React error, review a project, suggest an ML roadmap or create a deployment plan.</p>
            <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-slate-900/80 p-4">
              <p className="text-cyan-300">Hello Kevin 👋</p>
              <p className="mt-2 text-slate-300">What are you learning today?</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
