// Team.jsx
import { useEffect, useState } from 'react'
import api from '../api/axios'

const GRADIENT = 'linear-gradient(135deg, #2563eb 0%, #7c3aed 50%, #dc2626 100%)'

export function Team() {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/team').then(r => setMembers(r.data)).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="p-8 text-slate-400">Loading team...</div>

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Team</h1>
        <p className="text-slate-500 text-sm mt-0.5">{members.length} team member{members.length !== 1 ? 's' : ''}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {members.map(m => (
          <div key={m.id} className="card flex items-center gap-4">
            <div className="w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center text-lg font-bold text-white"
              style={{ background: GRADIENT }}>{m.name[0]}</div>
            <div className="min-w-0">
              <p className="font-semibold text-slate-800 truncate">{m.name}</p>
              <p className="text-xs text-slate-400 truncate">{m.email}</p>
              <div className="flex gap-3 mt-1.5 text-xs text-slate-500">
                <span>{m.total_tasks} tasks</span>
                <span className="text-green-600">{m.done_tasks} done</span>
                <span className="text-blue-600">{m.pending_tasks} pending</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Team
