import { useEffect, useState } from 'react'
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import api from '../api/axios'
import toast from 'react-hot-toast'

const COLUMNS = [
  { id: 'todo',        label: 'To Do',       color: '#64748b' },
  { id: 'in_progress', label: 'In Progress',  color: '#2563eb' },
  { id: 'done',        label: 'Done',         color: '#16a34a' },
]

const PRIORITY_DOT = { low: '#94a3b8', medium: '#f59e0b', high: '#ef4444' }

function TaskCard({ task }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id })

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 }}
      {...attributes}
      {...listeners}
      className="bg-white border border-slate-200 rounded-lg p-3 cursor-grab active:cursor-grabbing shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="text-sm font-medium text-slate-800 leading-tight">{task.title}</p>
        <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1" style={{ background: PRIORITY_DOT[task.priority] }} title={task.priority} />
      </div>
      {task.project && <p className="text-xs text-slate-400 mb-2">{task.project.name}</p>}
      <div className="flex items-center justify-between">
        {task.assignee ? (
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">
              {task.assignee.name[0]}
            </div>
            <span className="text-xs text-slate-500">{task.assignee.name.split(' ')[0]}</span>
          </div>
        ) : <span className="text-xs text-slate-300">Unassigned</span>}
        {task.due_date && <span className="text-xs text-slate-400">{new Date(task.due_date).toLocaleDateString()}</span>}
      </div>
    </div>
  )
}

function Column({ column, tasks }) {
  return (
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: column.color }} />
        <h3 className="font-semibold text-slate-700 text-sm">{column.label}</h3>
        <span className="ml-auto text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{tasks.length}</span>
      </div>
      <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2 min-h-24">
          {tasks.map(task => <TaskCard key={task.id} task={task} />)}
          {tasks.length === 0 && (
            <div className="border-2 border-dashed border-slate-200 rounded-lg p-4 text-center text-xs text-slate-300">
              Drop tasks here
            </div>
          )}
        </div>
      </SortableContext>
    </div>
  )
}

export default function KanbanBoard() {
  const [tasks,   setTasks]   = useState([])
  const [loading, setLoading] = useState(true)

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  useEffect(() => {
    api.get('/tasks').then(r => setTasks(r.data)).finally(() => setLoading(false))
  }, [])

  function getColumnTasks(status) {
    return tasks.filter(t => t.status === status)
  }

  async function handleDragEnd(event) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    // Determine which column the task was dropped into
    const task    = tasks.find(t => t.id === active.id)
    const overTask = tasks.find(t => t.id === over.id)
    if (!task || !overTask || task.status === overTask.status) return

    const newStatus = overTask.status

    // Optimistic update
    setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: newStatus } : t))

    try {
      await api.patch(`/tasks/${task.id}/status`, { status: newStatus })
      toast.success(`Moved to ${newStatus.replace('_', ' ')}`)
    } catch {
      // Revert on error
      setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: task.status } : t))
      toast.error('Failed to update task status')
    }
  }

  if (loading) return <div className="p-8 text-slate-400">Loading board...</div>

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Kanban Board</h1>
        <p className="text-slate-500 text-sm mt-0.5">Drag and drop tasks between columns to update status</p>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-3 gap-5">
          {COLUMNS.map(col => (
            <Column key={col.id} column={col} tasks={getColumnTasks(col.id)} />
          ))}
        </div>
      </DndContext>
    </div>
  )
}
