import Sidebar from '@/components/Sidebar';

const courses = [
  {
    title: 'Full Stack Web Development',
    details: 'HTML, CSS, JavaScript, React, Node.js, databases and deployment.',
  },
  {
    title: 'Mobile App Development',
    details: 'Flutter, Dart, state management, APIs, Firebase and app publishing.',
  },
  {
    title: 'AI Engineering',
    details: 'LLMs, prompt engineering, RAG, agents and production AI systems.',
  },
];

const videoCourses = [
  {
    title: 'Modern Web Essentials',
    description: 'Watch a beginner-to-advanced playlist covering HTML, CSS, JavaScript, React and live project builds.',
    videoId: 'hGz0gG0hDTY',
  },
  {
    title: 'Python AI Workflow',
    description: 'Learn Python fundamentals, data scripting and machine learning with a fast-paced video series.',
    videoId: 'r1Q3hA3LhzQ',
  },
  {
    title: 'Flutter Mobile UI',
    description: 'Build cross-platform apps with Dart, animations, responsive layouts and deployment best practices.',
    videoId: 'FDpxyFdja3s',
  },
];

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-slate-950 p-6">
      <div className="mx-auto flex max-w-7xl gap-6">
        <Sidebar />
        <section className="flex-1 rounded-3xl border border-slate-800 bg-slate-900/80 p-8 space-y-10">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Courses</p>
            <h1 className="mt-2 text-3xl font-semibold">Structured learning programs</h1>
            <p className="mt-4 max-w-3xl text-slate-400">
              Explore curated course pathways, blended with YouTube video collections for every coding language and modern development stack.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {courses.map((course) => (
              <div key={course.title} className="soft-card p-6">
                <h2 className="text-xl font-semibold">{course.title}</h2>
                <p className="mt-3 text-sm text-slate-400">{course.details}</p>
                <button className="mt-5 rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950">
                  Start Course
                </button>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-cyan-400/20 bg-slate-950/70 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Video Courses</p>
                <h2 className="mt-2 text-2xl font-semibold">YouTube-powered learning tracks</h2>
              </div>
              <p className="max-w-2xl text-sm text-slate-400">
                Learn with curated video playlists, quick concept explainers, and hands-on project walkthroughs for modern coding languages.
              </p>
            </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {videoCourses.map((video) => (
                <div key={video.videoId} className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80">
                  <div className="aspect-video bg-slate-950">
                    <iframe
                      className="h-full w-full"
                      src={`https://www.youtube.com/embed/${video.videoId}`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-white">{video.title}</h3>
                    <p className="mt-3 text-sm text-slate-400">{video.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
