const GRADIENT = 'linear-gradient(135deg, #2563eb 0%, #7c3aed 50%, #dc2626 100%)'

const STACK = [
  { icon: '⚛', name: 'React 18 + Vite',     desc: 'Fast modern frontend' },
  { icon: '🔧', name: 'Laravel 11',           desc: 'Robust REST API' },
  { icon: '🐘', name: 'PostgreSQL',           desc: 'Relational database' },
  { icon: '🎨', name: 'Tailwind CSS',         desc: 'Utility-first styling' },
  { icon: '🤖', name: 'Claude Haiku AI',      desc: 'Powered by Anthropic' },
  { icon: '🔒', name: 'Laravel Sanctum',      desc: 'Token-based auth' },
]

const FEATURES = [
  'Role-based access — Manager & Member',
  'Project & Task management (CRUD)',
  'Kanban board with drag and drop',
  'Real-time dashboard with charts',
  'HiElavix AI chatbot — step-by-step guidance',
  'Activity log & team overview',
  'Profile & settings management',
  'Deployed on Vercel + Render (free)',
]

export default function About() {
  return (
    <div className="p-8 max-w-3xl mx-auto">
      {/* Hero */}
      <div className="rounded-2xl p-8 text-center text-white mb-8" style={{ background: GRADIENT }}>
        <h1 className="text-4xl font-bold mb-2">elavixHub</h1>
        <p className="text-white/80 text-sm mb-4">Smart task management for modern teams</p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">v1.0.0</span>
          <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">Built in 1 week</span>
          <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">Full-stack</span>
        </div>
      </div>

      {/* Tech stack */}
      <div className="card mb-6">
        <h2 className="font-semibold text-slate-800 mb-4">Tech Stack</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {STACK.map(s => (
            <div key={s.name} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-xl">{s.icon}</span>
              <div>
                <p className="text-sm font-medium text-slate-700">{s.name}</p>
                <p className="text-xs text-slate-400">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="card mb-6">
        <h2 className="font-semibold text-slate-800 mb-4">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {FEATURES.map(f => (
            <div key={f} className="flex items-center gap-2 text-sm text-slate-600">
              <span className="text-green-500 font-bold">✓</span>
              {f}
            </div>
          ))}
        </div>
      </div>

      {/* Built by */}
      <div className="card text-center">
        <p className="text-sm text-slate-500">Built with ❤️ using</p>
        <p className="font-semibold text-slate-800 mt-1">React · Laravel · PostgreSQL · Claude AI</p>
        <p className="text-xs text-slate-400 mt-2">elavixHub © {new Date().getFullYear()}</p>
      </div>
    </div>
  )
}
