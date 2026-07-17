import Sidebar from '@/components/Sidebar';

const phases = [
  'Foundation: internet basics, browsers, HTTP and hosting',
  'Frontend development: HTML, CSS, JavaScript, React and UI/UX',
  'Backend development: Node.js, FastAPI, databases and REST APIs',
  'Deployment: GitHub, Docker, CI/CD and cloud services',
  'AI and data: machine learning, data analysis and LLM projects',
];

export default function RoadmapsPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6">
      <div className="mx-auto flex max-w-7xl gap-6">
        <Sidebar />
        <section className="flex-1 soft-card p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Roadmaps</p>
          <h1 className="mt-2 text-3xl font-semibold">A step-by-step path from beginner to professional</h1>
          <div className="mt-8 space-y-4">
            {phases.map((phase, index) => (
              <div key={phase} className="flex gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 shadow-sm shadow-cyan-500/10">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500/20 text-sm font-semibold text-cyan-300">
                  {index + 1}
                </div>
                <p className="text-slate-300">{phase}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
