import Sidebar from '@/components/Sidebar';

const courses = [
  { title: 'React Advanced Development', progress: '80%', next: 'Building REST APIs' },
  { title: 'AI Engineering', progress: '40%', next: 'Prompt Engineering' },
  { title: 'Data Science Foundations', progress: '30%', next: 'Statistics for Data Science' },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6">
      <div className="mx-auto flex max-w-7xl gap-6">
        <Sidebar />
        <section className="flex-1 soft-card p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Dashboard</p>
              <h1 className="text-3xl font-semibold">Welcome Kevin</h1>
            </div>
            <div className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
              Current course: React Advanced Development
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4">
              <div className="soft-card p-6">
                <h2 className="text-xl font-semibold">Your progress</h2>
                <div className="mt-4 space-y-3 text-sm text-slate-300">
                  <div>
                    <div className="mb-1 flex justify-between"><span>Web Development</span><span>80%</span></div>
                    <div className="h-2 rounded-full bg-slate-700"><div className="h-2 w-[80%] rounded-full bg-cyan-500" /></div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between"><span>Machine Learning</span><span>40%</span></div>
                    <div className="h-2 rounded-full bg-slate-700"><div className="h-2 w-[40%] rounded-full bg-cyan-500" /></div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between"><span>Data Science</span><span>30%</span></div>
                    <div className="h-2 rounded-full bg-slate-700"><div className="h-2 w-[30%] rounded-full bg-cyan-500" /></div>
                  </div>
                </div>
              </div>

              <div className="soft-card p-6">
                <h2 className="text-xl font-semibold">Next lesson</h2>
                <p className="mt-3 text-slate-300">Building REST APIs</p>
                <p className="mt-2 text-sm text-slate-400">Learn how to design endpoints, secure them and connect your frontend to a backend service.</p>
              </div>

              <div className="rounded-3xl border border-slate-800 bg-slate-800/70 p-6">
                <h2 className="text-xl font-semibold">Video learning</h2>
                <p className="mt-3 text-slate-300">Watch curated video lessons for modern coding stacks, including React, Python AI and mobile development.</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4">
                    <p className="text-sm font-semibold text-white">React Project Walkthrough</p>
                    <p className="mt-2 text-sm text-slate-400">Short videos that teach UI, component architecture and deployment.</p>
                  </div>
                  <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4">
                    <p className="text-sm font-semibold text-white">Python AI Fundamentals</p>
                    <p className="mt-2 text-sm text-slate-400">Hands-on AI demos, data pipelines, and best practices from beginner to advanced.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="soft-card p-6">
              <h2 className="text-xl font-semibold">My courses</h2>
              <div className="mt-4 space-y-3">
                {courses.map((course) => (
                  <div key={course.title} className="rounded-2xl border border-slate-700 bg-slate-900/70 p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium">{course.title}</h3>
                      <span className="text-sm text-cyan-300">{course.progress}</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-400">Next: {course.next}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
