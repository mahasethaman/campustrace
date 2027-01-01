import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Inbox, ClipboardList, BookOpen } from 'lucide-react'
import { supabaseDataService } from '@/services/supabase/dataService'
import type { InboxItem, Opportunity, TaskItem } from '@/types/domain'

export default function DashboardPage() {
  const [inboxItems, setInboxItems] = useState<InboxItem[]>([])
  const [opportunities, setOpportunities] = useState<Opportunity[]>([])
  const [tasks, setTasks] = useState<TaskItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    Promise.all([
      supabaseDataService.getInboxItems(),
      supabaseDataService.getOpportunities(),
      supabaseDataService.getTasks(),
    ])
      .then(([inb, opps, tsks]) => {
        if (!active) return
        setInboxItems(inb)
        setOpportunities(opps)
        setTasks(tsks)
      })
      .catch((err: Error) => {
        if (active) setError(err.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const pendingInboxCount = inboxItems.filter((i) => i.status !== 'reviewed').length
  const activeAppsCount = opportunities.filter(
    (o) => !['saved', 'rejected', 'withdrawn', 'expired'].includes(o.applicationStatus)
  ).length
  const openTasksCount = tasks.filter((t) => !t.completed).length

  const summaryMetrics = [
    {
      label: 'Inbox Items',
      value: String(pendingInboxCount),
      hint: 'Queued or awaiting review',
      to: '/inbox',
      icon: Inbox,
    },
    {
      label: 'Active Applications',
      value: String(activeAppsCount),
      hint: 'In progress or submitted',
      to: '/applications',
      icon: ClipboardList,
    },
    {
      label: 'Open Tasks',
      value: String(openTasksCount),
      hint: 'Pending action items',
      to: '/tasks',
      icon: Calendar,
    },
    {
      label: 'Saved Opportunities',
      value: String(opportunities.length),
      hint: 'Confirmed in library',
      to: '/opportunities',
      icon: BookOpen,
    },
  ]

  const upcomingDeadlines = opportunities
    .filter((o) => Boolean(o.deadline))
    .slice(0, 5)

  const recentApplications = opportunities.slice(0, 4)

  return (
    <section className="space-y-8">
      <header className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <p className="font-mono text-xs tracking-wider text-text-muted uppercase">
            Academic Desk
          </p>
          <h1 className="font-serif text-3xl text-text-primary">Overview</h1>
          <p className="text-sm text-text-secondary">
            Review captured opportunities, monitor deadlines, and keep your applications on track.
          </p>
        </div>

        <Link
          to="/inbox"
          className="inline-flex items-center gap-2 self-start rounded-md border border-border bg-surface px-3.5 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-background sm:self-auto"
        >
          <span>Review Inbox</span>
          <ArrowRight className="h-4 w-4 text-text-muted" />
        </Link>
      </header>

      {error && (
        <p className="rounded-md border border-error/30 bg-error-subtle px-3 py-2 text-xs text-error">
          {error}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryMetrics.map((metric) => {
          const Icon = metric.icon
          return (
            <Link
              key={metric.label}
              to={metric.to}
              className="group rounded-lg border border-border bg-surface p-5 transition-colors hover:border-border-strong"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-text-secondary">{metric.label}</span>
                <Icon className="h-4 w-4 text-text-muted group-hover:text-primary" />
              </div>
              <p className="mt-3 font-serif text-3xl text-text-primary">
                {loading ? '—' : metric.value}
              </p>
              <p className="mt-1 text-xs text-text-muted">{metric.hint}</p>
            </Link>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-lg border border-border bg-surface lg:col-span-2">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="font-serif text-lg text-text-primary">Upcoming Deadlines</h2>
            <Link
              to="/tasks"
              className="text-xs font-medium text-primary hover:text-primary-hover"
            >
              View all tasks
            </Link>
          </div>
          {loading ? (
            <p className="p-5 text-sm text-text-muted">Loading deadlines...</p>
          ) : upcomingDeadlines.length === 0 ? (
            <p className="p-5 text-sm text-text-muted">
              No opportunity deadlines yet. Add an opportunity to track its deadline.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {upcomingDeadlines.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-0.5">
                    <Link
                      to={`/opportunities/${item.id}`}
                      className="text-sm font-medium text-text-primary hover:text-primary"
                    >
                      {item.title}
                    </Link>
                    <p className="text-xs text-text-muted">{item.category}</p>
                  </div>
                  <span className="font-mono text-xs text-text-secondary">{item.deadline}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-lg border border-border bg-surface">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="font-serif text-lg text-text-primary">Recent Opportunities</h2>
            <Link
              to="/applications"
              className="text-xs font-medium text-primary hover:text-primary-hover"
            >
              Tracker
            </Link>
          </div>
          {loading ? (
            <p className="p-5 text-sm text-text-muted">Loading...</p>
          ) : recentApplications.length === 0 ? (
            <p className="p-5 text-sm text-text-muted">No opportunities saved yet.</p>
          ) : (
            <ul className="divide-y divide-border">
              {recentApplications.map((app) => (
                <li key={app.id} className="space-y-1.5 px-5 py-4">
                  <Link
                    to={`/opportunities/${app.id}`}
                    className="block text-sm font-medium text-text-primary hover:text-primary"
                  >
                    {app.title}
                  </Link>
                  <span className="inline-block rounded bg-secondary px-2 py-0.5 text-xs font-medium capitalize text-on-secondary">
                    {app.applicationStatus.replace(/_/g, ' ')}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
