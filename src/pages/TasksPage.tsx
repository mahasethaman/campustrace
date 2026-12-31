import { useState } from 'react'
import { CheckSquare, Plus, Trash2, Check } from 'lucide-react'
import { campusTraceService } from '@/services/campusTraceService'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import type { Priority, TaskItem } from '@/types/domain'

export default function TasksPage() {
  const [tasks, setTasks] = useState<TaskItem[]>(() => campusTraceService.getTasks())
  const [filter, setFilter] = useState<'all' | 'open' | 'completed'>('all')
  const [title, setTitle] = useState('')
  const [dueDate, setDueDate] = useState('2027-01-15')
  const [priority, setPriority] = useState<Priority>('medium')

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    campusTraceService.addTask({
      title: title.trim(),
      dueDate,
      priority,
    })
    setTasks(campusTraceService.getTasks())
    setTitle('')
  }

  const handleToggle = (id: string) => {
    campusTraceService.toggleTask(id)
    setTasks(campusTraceService.getTasks())
  }

  const handleDelete = (id: string) => {
    campusTraceService.deleteTask(id)
    setTasks(campusTraceService.getTasks())
  }

  const filtered = tasks.filter((t) => {
    if (filter === 'open') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  return (
    <section className="space-y-6">
      <header className="space-y-1 border-b border-border pb-5">
        <p className="font-mono text-xs tracking-wider text-text-muted uppercase">
          Action Items · Sample Preview
        </p>
        <h1 className="font-serif text-3xl text-text-primary">Tasks &amp; Deadlines</h1>
        <p className="text-sm text-text-secondary">
          Manage application checklists, document requests, and upcoming submission dates.
        </p>
      </header>

      {/* Add Task Form */}
      <form
        onSubmit={handleAdd}
        className="flex flex-col gap-3 rounded-lg border border-border bg-surface p-4 sm:flex-row sm:items-end"
      >
        <div className="flex-1 space-y-1">
          <label htmlFor="task-title" className="block text-xs font-medium text-text-secondary">
            New task
          </label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Request official transcript from registrar"
            className="h-9 w-full rounded-md border border-border bg-background px-3 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="task-due" className="block text-xs font-medium text-text-secondary">
            Due date
          </label>
          <input
            id="task-due"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="h-9 rounded-md border border-border bg-background px-3 font-mono text-xs text-text-primary focus:border-primary focus:outline-none"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="task-priority" className="block text-xs font-medium text-text-secondary">
            Priority
          </label>
          <select
            id="task-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="h-9 rounded-md border border-border bg-background px-2.5 text-xs text-text-primary focus:border-primary focus:outline-none"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <button
          type="submit"
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-primary px-4 text-sm font-medium text-on-primary hover:bg-primary-hover"
        >
          <Plus className="h-4 w-4" />
          <span>Add</span>
        </button>
      </form>

      {/* Filter Tabs */}
      <div className="flex gap-1.5">
        {(['all', 'open', 'completed'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`rounded-md border px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
              filter === tab
                ? 'border-primary bg-secondary text-on-secondary'
                : 'border-border bg-surface text-text-secondary hover:text-text-primary'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Task List */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={CheckSquare}
          title="No tasks in this view"
          description="Add a new task above or switch filters."
        />
      ) : (
        <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
          {filtered.map((task) => (
            <li
              key={task.id}
              className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => handleToggle(task.id)}
                  aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                    task.completed
                      ? 'border-primary bg-primary text-on-primary'
                      : 'border-border-strong bg-background hover:border-primary'
                  }`}
                >
                  {task.completed && <Check className="h-3.5 w-3.5" />}
                </button>

                <div>
                  <p
                    className={`text-sm font-medium ${
                      task.completed ? 'text-text-muted line-through' : 'text-text-primary'
                    }`}
                  >
                    {task.title}
                  </p>
                  {task.opportunityTitle && (
                    <p className="text-xs text-text-secondary">{task.opportunityTitle}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-auto">
                <span className="font-mono text-xs text-text-muted">{task.dueDate}</span>
                <StatusBadge
                  label={task.priority}
                  tone={task.priority === 'high' ? 'warm' : 'neutral'}
                />
                <button
                  type="button"
                  onClick={() => handleDelete(task.id)}
                  aria-label={`Delete ${task.title}`}
                  className="rounded p-1 text-text-muted hover:bg-error-subtle hover:text-error"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
