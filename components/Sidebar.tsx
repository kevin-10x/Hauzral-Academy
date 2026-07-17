import Link from 'next/link';

const links = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Courses', href: '/courses' },
  { label: 'Roadmaps', href: '/roadmaps' },
  { label: 'AI Mentor', href: '/ai-mentor' },
  { label: 'Teach', href: '/teach' },
  { label: 'Learn', href: '/freecodecamp' },
  { label: 'Certificates', href: '/certificates' },
];

export default function Sidebar() {
  return (
    <aside className="w-72 glass-panel p-6">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Hauzral Academy</p>
        <h2 className="mt-2 text-2xl font-semibold">Student Portal</h2>
      </div>
      <nav className="space-y-2">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="block rounded-2xl border border-slate-800 px-4 py-3 text-sm text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300">
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
