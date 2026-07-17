import Sidebar from '@/components/Sidebar';

const teachingStyles = [
  {
    title: 'Project-Based Labs',
    description: 'Build real apps while learning JavaScript, React, Python, Flutter and modern tooling.',
  },
  {
    title: 'Visual Walkthroughs',
    description: 'Follow annotated lessons with code animations, diagrams and live demos.',
  },
  {
    title: 'Challenge-Driven Practice',
    description: 'Solve coding puzzles, complete sprints and reinforce skills with short exercises.',
  },
  {
    title: 'Career-Ready Projects',
    description: 'Create production-ready portfolios, APIs, dashboards and AI systems.',
  },
];

const videoCollections = [
  {
    language: 'JavaScript & Web',
    subheading: 'HTML, CSS, JavaScript, React, Next.js',
    videoId: 'm2g5h2BrcK4',
    highlight: 'Modern web development with fast UI, responsive design and real project demos.',
  },
  {
    language: 'Python & AI',
    subheading: 'Python, AI, machine learning and data scripting',
    videoId: 'ZQ0DJmY4vdI',
    highlight: 'Hands-on Python workflows, AI agents, and data modeling for modern ML apps.',
  },
  {
    language: 'Dart & Flutter',
    subheading: 'Mobile UI, state management and app publishing',
    videoId: 'P0SJl8t2VPA',
    highlight: 'Build mobile experiences with animation, cloud integration, and deploy-ready code.',
  },
  {
    language: 'SQL & Data',
    subheading: 'Databases, queries, analytics and dashboards',
    videoId: 'tG9pN5Y5Vkk',
    highlight: 'Learn data-driven apps, SQL patterns and modern analytics pipelines.',
  },
];

export default function TeachPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6">
      <div className="mx-auto flex max-w-7xl gap-6">
        <Sidebar />

        <section className="flex-1 space-y-10 soft-card p-8">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Video Lessons</p>
            <h1 className="text-3xl font-semibold">Learn to code with YouTube-powered teaching styles</h1>
            <p className="max-w-3xl text-slate-300">
              Explore modern coding lessons, language-specific playlists, and a teaching style library built for fast learning, professional habits and real project practice.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {teachingStyles.map((style) => (
              <div key={style.title} className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-sm shadow-cyan-500/10">
                <h2 className="text-xl font-semibold text-white">{style.title}</h2>
                <p className="mt-3 text-sm text-slate-400">{style.description}</p>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-cyan-400/20 bg-cyan-500/10 p-6">
              <h2 className="text-2xl font-semibold text-cyan-100">What you get</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-sm text-slate-300">
                  YouTube-first lessons with embedded learning flows and curated playlists.
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-sm text-slate-300">
                  A language library for JavaScript, Python, Dart, SQL, AI and web/mobile engineering.
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-sm text-slate-300">
                  Modern production practices: Git, CI, test-driven learning and deployable code.
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {videoCollections.map((video) => (
                <div key={video.language} className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80">
                  <div className="aspect-video bg-slate-950">
                    <iframe
                      className="h-full w-full"
                      src={`https://www.youtube.com/embed/${video.videoId}`}
                      title={`${video.language} video lesson`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">{video.language}</p>
                    <h3 className="mt-3 text-xl font-semibold text-white">{video.subheading}</h3>
                    <p className="mt-3 text-sm text-slate-400">{video.highlight}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <h2 className="text-xl font-semibold">Modern teaching styles</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">Project-first videos that explain architecture, UI and deployment together.</li>
              <li className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">Story-driven explanations to make concepts memorable and easy to apply.</li>
              <li className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">Code-along sessions with friendly pacing, debugging commentary and best practices.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
