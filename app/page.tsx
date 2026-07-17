import Link from 'next/link';

const tracks = [
  {
    title: 'Full Stack Web Development',
    level: 'Beginner → Advanced',
    duration: '6 months',
    description: 'Build modern websites, APIs, databases and production apps.',
  },
  {
    title: 'Mobile App Development',
    level: 'Beginner → Advanced',
    duration: '5 months',
    description: 'Create Android and iOS apps with Flutter and modern mobile practices.',
  },
  {
    title: 'Artificial Intelligence',
    level: 'Beginner → Advanced',
    duration: '8 months',
    description: 'Learn Python, math, machine learning, deep learning and LLM engineering.',
  },
  {
    title: 'Data Analysis',
    level: 'Beginner → Intermediate',
    duration: '4 months',
    description: 'Turn raw data into insights with Excel, SQL, Python and Power BI.',
  },
  {
    title: 'Data Science',
    level: 'Beginner → Advanced',
    duration: '8 months',
    description: 'Master data collection, analytics, statistics, forecasting and AI systems.',
  },
  {
    title: 'AI Engineering & LLM Development',
    level: 'Intermediate → Advanced',
    duration: '6 months',
    description: 'Build AI agents, chatbots, RAG systems and LLM-based products.',
  },
];

const roadmap = [
  'Phase 1: Foundation and web fundamentals',
  'Phase 2: Frontend and backend development',
  'Phase 3: Database design and deployment',
  'Phase 4: AI, data science and production projects',
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.15),_transparent_30%),linear-gradient(135deg,_#020617,_#111827)]">
      <section className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-20 lg:px-8">
        <nav className="glass-panel flex items-center justify-between rounded-full px-6 py-3">
          <div className="text-xl font-semibold">HAUZRAL ACADEMY</div>
          <div className="flex gap-4 text-sm text-slate-300">
            <Link href="#tracks" className="hover:text-cyan-300">Tracks</Link>
            <Link href="#roadmap" className="hover:text-cyan-300">Roadmap</Link>
            <Link href="#features" className="hover:text-cyan-300">Features</Link>
            <Link href="/teach" className="hover:text-cyan-300">Teach</Link>
            <Link href="/freecodecamp" className="hover:text-cyan-300">Learn</Link>
          </div>
        </nav>

        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="inline-flex rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-300">
              Learn. Build. Deploy. Innovate.
            </div>
            <h1 className="text-4xl font-bold leading-tight sm:text-6xl">
              Become a professional software engineer with a guided learning platform.
            </h1>
            <p className="max-w-2xl text-lg text-slate-300">
              Hauzral Academy teaches students, interns and developers from beginner to professional level with structured roadmaps, real projects and industry practices.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="#tracks" className="rounded-full bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">
                Start Learning
              </Link>
              <Link href="#roadmap" className="rounded-full border border-slate-700 px-6 py-3 font-semibold text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300">
                Explore Roadmap
              </Link>
            </div>
          </div>

          <div className="soft-card p-8">
            <h2 className="text-2xl font-semibold">Your learning journey</h2>
            <ul className="mt-6 space-y-4 text-sm text-slate-300">
              <li className="rounded-2xl border border-slate-800 bg-slate-800/70 p-4">Web development, app development, AI, machine learning, data analysis and data science</li>
              <li className="rounded-2xl border border-slate-800 bg-slate-800/70 p-4">Step-by-step guidance with projects, quizzes and deployment practice</li>
              <li className="rounded-2xl border border-slate-800 bg-slate-800/70 p-4">Support for interns, students and company teams through structured training paths</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="tracks" className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Learning paths</p>
            <h2 className="text-3xl font-semibold">Choose your path</h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {tracks.map((track) => (
            <div key={track.title} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
              <p className="text-sm text-cyan-400">{track.duration}</p>
              <h3 className="mt-2 text-xl font-semibold">{track.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{track.level}</p>
              <p className="mt-4 text-sm text-slate-300">{track.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="roadmap" className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="rounded-3xl border border-cyan-400/20 bg-cyan-500/10 p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Development roadmap</p>
          <h2 className="mt-2 text-3xl font-semibold">Phase 1 MVP launch</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {roadmap.map((item) => (
              <div key={item} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-slate-300">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <h3 className="text-xl font-semibold">Step-by-step learning</h3>
            <p className="mt-3 text-sm text-slate-400">Follow guided modules, lessons and milestones from beginner to advanced.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <h3 className="text-xl font-semibold">Real projects</h3>
            <p className="mt-3 text-sm text-slate-400">Build portfolios, APIs, dashboards, AI apps and mobile products.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <h3 className="text-xl font-semibold">AI mentor</h3>
            <p className="mt-3 text-sm text-slate-400">Get help explaining code, debugging errors and planning your next milestone.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
