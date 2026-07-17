import Sidebar from '@/components/Sidebar';

const certificates = [
  {
    title: 'Responsive Web Design',
    description: 'Complete core HTML, CSS, and accessibility projects to build responsive websites.',
    status: 'Completed',
    date: 'Jun 2026',
  },
  {
    title: 'JavaScript Algorithms',
    description: 'Master algorithm challenges in JavaScript with real code practice and test-driven learning.',
    status: 'In progress',
    date: 'Expected Aug 2026',
  },
  {
    title: 'Front End Libraries',
    description: 'Build interactive UIs with React, state management and modern component patterns.',
    status: 'Available',
    date: 'Start now',
  },
];

export default function CertificatesPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-slate-100">
      <div className="mx-auto flex max-w-7xl gap-6">
        <Sidebar />

        <section className="flex-1 soft-card p-8">
          <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-cyan-400/20 bg-cyan-500/10 p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Certificates</p>
            <h1 className="text-3xl font-semibold">Learning milestones and achievement badges</h1>
            <p className="max-w-3xl text-slate-300">
              Track your certification progress across curriculum tracks, earn badges for completion and showcase your skills to employers.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {certificates.map((certificate) => (
              <div key={certificate.title} className="soft-card p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold text-white">{certificate.title}</h2>
                    <p className="mt-2 text-sm text-slate-400">{certificate.description}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    certificate.status === 'Completed' ? 'bg-emerald-500/15 text-emerald-300' : certificate.status === 'In progress' ? 'bg-sky-500/15 text-sky-300' : 'bg-slate-700/80 text-slate-200'
                  }`}>
                    {certificate.status}
                  </span>
                </div>
                <div className="mt-6 flex items-center justify-between text-sm text-slate-400">
                  <span>{certificate.date}</span>
                  <button className="rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300">
                    View certificate
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
            <h2 className="text-2xl font-semibold text-white">How certificates work</h2>
            <div className="mt-4 space-y-4 text-sm text-slate-300">
              <p>
                Complete challenges, projects and learning paths to unlock certificates. Each certificate includes a portfolio project, a skills summary and a shareable achievement badge.
              </p>
              <p>
                Certificates are designed to mirror the freeCodeCamp learning experience with guided steps, progress checkpoints and verified completion status.
              </p>
              <p>
                Use these milestones to measure your growth, document your learning journey, and present your abilities to recruiters or hiring managers.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
