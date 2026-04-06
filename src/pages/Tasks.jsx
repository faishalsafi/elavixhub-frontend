import { useEffect, useState } from 'react'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

function TaskModal({ task, projects, members, onClose, onSaved }) {
  const [form, setForm] = useState(task || { title: '', description: '', status: 'todo', priority: 'medium', due_date: '', project_id: '', assigned_to: '' })
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      if (task) { await api.put(`/tasks/${task.id}`, form) }
      else       { await api.post('/tasks', form) }
      toast.success(task ? 'Task updated' : 'Task created')
      onSaved()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving task')
    } finally { setLoading(false) }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
        <h2 className="text-lg font-semibold mb-4">{task ? 'Edit Task' : 'New Task'}</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input className="input" placeholder="Task title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required />
          <textarea className="input resize-none" rows={2} placeholder="Description" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
          <div className="grid grid-cols-2 gap-3">
            <select className="input" value={form.project_id} onChange={e => setForm(f => ({ ...f, project_id: e.target.value }))} required>
              <option value="">Select project</option>
              {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
            <select className="input" value={form.assigned_to} onChange={e => setForm(f => ({ ...f, assigned_to: e.target.value }))}>
              <option value="">Unassigned</option>
              {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
            <select className="input" value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <input className="input" type="date" value={form.due_date} onChange={e => setForm(f => ({ ...f, due_date: e.target.value }))} />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">Cancel</button>
            <button type="submit" className="btn-primary flex-1" disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function Tasks() {
  const [tasks,    setTasks]    = useState([])
  const [projects, setProjects] = useState([])
  const [members,  setMembers]  = useState([])
  const [loading,  setLoading]  = useState(true)
  const [modal,    setModal]    = useState(null)
  const [filter,   setFilter]   = useState('all')
  const { isManager }           = useAuth()

  async function load() {
    const [t, p, m] = await Promise.all([
      api.get('/tasks'),
      api.get('/projects'),
      isManager ? api.get('/team/members') : Promise.resolve({ data: [] }),
    ])
    setTasks(t.data)
    setProjects(p.data)
    setMembers(m.data)
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function handleDelete(id) {
    if (!confirm('Delete this task?')) return
    await api.delete(`/tasks/${id}`)
    toast.success('Task deleted')
    load()
  }

  const filtered = filter === 'all' ? tasks : tasks.filter(t => t.status === filter)

  if (loading) return <div className="p-8 text-slate-400">Loading tasks...</div>

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Tasks</h1>
          <p className="text-slate-500 text-sm mt-0.5">{filtered.length} task{filtered.length !== 1 ? 's' : ''}</p>
        </div>
        {isManager && <button className="btn-primary" onClick={() => setModal('create')}>+ New Task</button>}
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {['all', 'todo', 'in_progress', 'done'].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize ${filter === s ? 'bg-blue-600 text-white' : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'}`}>
            {s.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="card overflow-hidden p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Task</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Project</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Assignee</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Priority</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Status</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Due</th>
              {isManager && <th className="px-4 py-3"></th>}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="text-center py-10 text-slate-400">No tasks found</td></tr>
            )}
            {filtered.map(task => (
              <tr key={task.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-medium text-slate-800">{task.title}</td>
                <td className="px-4 py-3 text-slate-500">{task.project?.name}</td>
                <td className="px-4 py-3 text-slate-500">{task.assignee?.name || '—'}</td>
                <td className="px-4 py-3"><span className={`badge-${task.priority}`}>{task.priority}</span></td>
                <td className="px-4 py-3"><span className={`badge-${task.status}`}>{task.status.replace('_', ' ')}</span></td>
                <td className="px-4 py-3 text-slate-400 text-xs">{task.due_date ? new Date(task.due_date).toLocaleDateString() : '—'}</td>
                {isManager && (
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <button onClick={() => setModal(task)} className="text-xs text-blue-600 hover:underline">Edit</button>
                      <button onClick={() => handleDelete(task.id)} className="text-xs text-red-500 hover:underline">Delete</button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <TaskModal
          task={modal === 'create' ? null : modal}
          projects={projects}
          members={members}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); load() }}
        />
      )}
    </div>
  )
}
