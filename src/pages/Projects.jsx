import { useEffect, useState } from 'react'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const STATUS_COLORS = { active: 'bg-green-100 text-green-700', completed: 'bg-blue-100 text-blue-700', on_hold: 'bg-amber-100 text-amber-700' }

function ProjectModal({ project, onClose, onSaved }) {
  const [form, setForm] = useState(project || { name: '', description: '', status: 'active', color: '#2563eb', deadline: '' })
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      if (project) { await api.put(`/projects/${project.id}`, form) }
      else          { await api.post('/projects', form) }
      toast.success(project ? 'Project updated' : 'Project created')
      onSaved()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving project')
    } finally { setLoading(false) }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
        <h2 className="text-lg font-semibold mb-4">{project ? 'Edit Project' : 'New Project'}</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input className="input" placeholder="Project name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
          <textarea className="input resize-none" rows={2} placeholder="Description (optional)" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
          <div className="grid grid-cols-2 gap-3">
            <select className="input" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="on_hold">On Hold</option>
            </select>
            <input className="input" type="date" value={form.deadline} onChange={e => setForm(f => ({ ...f, deadline: e.target.value }))} />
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

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading]   = useState(true)
  const [modal, setModal]       = useState(null) // null | 'create' | project object
  const { isManager }           = useAuth()

  async function load() {
    const { data } = await api.get('/projects')
    setProjects(data)
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function handleDelete(id) {
    if (!confirm('Delete this project and all its tasks?')) return
    await api.delete(`/projects/${id}`)
    toast.success('Project deleted')
    load()
  }

  if (loading) return <div className="p-8 text-slate-400">Loading projects...</div>

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Projects</h1>
          <p className="text-slate-500 text-sm mt-0.5">{projects.length} project{projects.length !== 1 ? 's' : ''}</p>
        </div>
        {isManager && (
          <button className="btn-primary" onClick={() => setModal('create')}>+ New Project</button>
        )}
      </div>

      {projects.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-slate-400 text-lg">No projects yet</p>
          {isManager && <button className="btn-primary mt-4" onClick={() => setModal('create')}>Create your first project</button>}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map(p => (
            <div key={p.id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="w-3 h-3 rounded-full mt-1" style={{ background: p.color }} />
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${STATUS_COLORS[p.status]}`}>{p.status.replace('_', ' ')}</span>
              </div>
              <h3 className="font-semibold text-slate-800 mb-1">{p.name}</h3>
              {p.description && <p className="text-xs text-slate-500 mb-3 line-clamp-2">{p.description}</p>}

              {/* Task progress */}
              <div className="mb-3">
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>{p.task_counts?.done || 0} / {p.task_counts?.total || 0} tasks done</span>
                  <span>{p.task_counts?.total > 0 ? Math.round((p.task_counts.done / p.task_counts.total) * 100) : 0}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-blue-500 transition-all"
                    style={{ width: `${p.task_counts?.total > 0 ? (p.task_counts.done / p.task_counts.total) * 100 : 0}%` }} />
                </div>
              </div>

              {p.deadline && <p className="text-xs text-slate-400 mb-3">Due {new Date(p.deadline).toLocaleDateString()}</p>}

              {isManager && (
                <div className="flex gap-2 pt-2 border-t border-slate-100">
                  <button onClick={() => setModal(p)} className="text-xs text-blue-600 hover:underline">Edit</button>
                  <button onClick={() => handleDelete(p.id)} className="text-xs text-red-500 hover:underline ml-auto">Delete</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {modal && (
        <ProjectModal
          project={modal === 'create' ? null : modal}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); load() }}
        />
      )}
    </div>
  )
}
