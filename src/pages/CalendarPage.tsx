import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { supabaseDataService } from '@/services/supabase/dataService'
import type { Opportunity, TaskItem } from '@/types/domain'

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(() => new Date())
  const [opportunities, setOpportunities] = useState<Opportunity[]>([])
  const [tasks, setTasks] = useState<TaskItem[]>([])

  useEffect(() => {
    let active = true
    Promise.all([supabaseDataService.getOpportunities(), supabaseDataService.getTasks()]).then(
      ([opps, tsks]) => {
        if (!active) return
        setOpportunities(opps)
        setTasks(tsks)
      }
    )
    return () => {
      active = false
    }
  }, [])

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const firstDayOfMonth = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const monthLabel = currentDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })

  const cells: Array<number | null> = [
    ...Array.from({ length: firstDayOfMonth }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  const getEventsForDay = (day: number) => {
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    const oppEvents = opportunities
      .filter((o) => o.deadline === iso)
      .map((o) => ({ id: o.id, label: o.title, type: 'deadline' as const }))
    const taskEvents = tasks
      .filter((t) => t.dueDate === iso)
      .map((t) => ({ id: t.id, label: t.title, type: 'task' as const }))
    return [...oppEvents, ...taskEvents]
  }

  return (
    <section className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <p className="font-mono text-xs tracking-wider text-text-muted uppercase">Schedule</p>
          <h1 className="font-serif text-3xl text-text-primary">Calendar</h1>
          <p className="text-sm text-text-secondary">
            Monthly view of opportunity deadlines and application tasks.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
            className="rounded-md border border-border bg-surface p-2 text-text-secondary hover:bg-background hover:text-text-primary"
            aria-label="Previous month"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-36 text-center font-serif text-lg text-text-primary">
            {monthLabel}
          </span>
          <button
            type="button"
            onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
            className="rounded-md border border-border bg-surface p-2 text-text-secondary hover:bg-background hover:text-text-primary"
            aria-label="Next month"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </header>

      <div className="overflow-hidden rounded-lg border border-border bg-surface">
        <div className="grid grid-cols-7 border-b border-border bg-background">
          {weekdays.map((day) => (
            <div
              key={day}
              className="px-2 py-2.5 text-center font-mono text-[11px] font-medium text-text-muted uppercase"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 divide-x divide-y divide-border">
          {cells.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="min-h-24 bg-background/40 p-2" />
            }
            const events = getEventsForDay(day)
            return (
              <div key={day} className="min-h-24 p-2">
                <span className="font-mono text-xs text-text-secondary">{day}</span>
                <div className="mt-1 space-y-1">
                  {events.map((ev) => (
                    <div
                      key={ev.id}
                      title={ev.label}
                      className={`truncate rounded px-1.5 py-0.5 text-[11px] font-medium ${
                        ev.type === 'deadline'
                          ? 'bg-warm-subtle text-warm'
                          : 'bg-secondary text-on-secondary'
                      }`}
                    >
                      {ev.label}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
