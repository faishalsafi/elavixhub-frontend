// Tutorial.jsx
export function Tutorial() {
  const steps = [
    { num: 1, title: 'Create your account',      desc: 'Register as a Manager or Member. Managers can create projects and assign tasks. Members see only their assigned tasks.', icon: '👤' },
    { num: 2, title: 'Create a Project',          desc: 'Go to Projects → New Project. Give it a name, colour, and deadline. Projects are the containers for your tasks.', icon: '📁' },
    { num: 3, title: 'Add Tasks',                 desc: 'Go to Tasks → New Task. Assign a task to a team member, set priority (Low/Medium/High), and a due date.', icon: '✅' },
    { num: 4, title: 'Use the Kanban Board',       desc: 'Go to Kanban. Drag and drop tasks between To Do, In Progress, and Done columns to update their status instantly.', icon: '⊞' },
    { num: 5, title: 'Track Progress',             desc: 'Check the Dashboard for real-time stats — total tasks, completion rate, weekly activity chart, and recent activity feed.', icon: '📊' },
    { num: 6, title: 'Ask HiElavix',               desc: 'Click the chat button (bottom-right) any time. HiElavix AI will guide you through any feature with step-by-step instructions.', icon: '🤖' },
  ]

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Tutorial</h1>
        <p className="text-slate-500 text-sm mt-1">Get started with elavixHub in 6 simple steps</p>
      </div>
      <div className="space-y-4">
        {steps.map(s => (
          <div key={s.num} className="card flex gap-5 items-start">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 bg-slate-50 border border-slate-200">
              {s.icon}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">Step {s.num}</span>
                <h3 className="font-semibold text-slate-800">{s.title}</h3>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Tutorial
