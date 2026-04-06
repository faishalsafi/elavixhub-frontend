import { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'

const GRADIENT = 'linear-gradient(135deg, #2563eb 0%, #7c3aed 50%, #dc2626 100%)'

function StatCard({ label, value, sub, color = '#2563eb' }) {
  return (
    <div className="card">
      <p className="text-xs text-slate-500 mb-1">{label}</p>
      <p className="text-3xl font-bold text-slate-800">{value ?? '—'}</p>
      {sub && <p className="text-xs text-emerald-600 mt-1">{sub}</p>}
    </div>
  )
}

export default function Dashboard() {
  const { user, isManager } = useAuth()
  const [data, setData]     = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/dashboard').then(r => setData(r.data)).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="p-8 text-slate-400">Loading dashboard...</div>

  const { stats, weekly, activity } = data

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">
          Good {new Date().getHours() < 12 ? 'morning' : 'afternoon'}, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-slate-500 mt-1">Here's what's happening in your workspace today.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Projects"    value={stats.total_projects}    sub="active workspace" />
        <StatCard label="Total Tasks"       value={stats.total_tasks}       sub="all tasks" />
        <StatCard label="In Progress"       value={stats.tasks_in_progress} sub="being worked on" />
        <StatCard label="Completed"         value={stats.tasks_done}        sub="tasks done" />
        {isManager && <StatCard label="Team Members" value={stats.team_members} sub="active members" />}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly chart */}
        <div className="card lg:col-span-2">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Tasks created — last 7 days</h2>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weekly} barSize={28}>
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis hide />
              <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {weekly?.map((_, i) => <Cell key={i} fill={i === weekly.length - 1 ? '#2563eb' : '#bfdbfe'} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Activity feed */}
        <div className="card">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Recent activity</h2>
          <div className="space-y-3">
            {activity?.length === 0 && <p className="text-xs text-slate-400">No activity yet.</p>}
            {activity?.map(log => (
              <div key={log.id} className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-white mt-0.5"
                  style={{ background: GRADIENT }}>
                  {log.user?.name?.[0]}
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-700">
                    <span className="font-medium">{log.user?.name}</span>{' '}
                    {log.action}{' '}
                    <span className="font-medium text-blue-600">"{log.subject}"</span>
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">{new Date(log.created_at).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
