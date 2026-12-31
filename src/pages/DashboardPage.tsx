import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Inbox, ClipboardList, BookOpen } from 'lucide-react'

interface SummaryMetric {
  label: string
  value: string
  hint: string
  to: string
  icon: typeof Inbox
}

const summaryMetrics: SummaryMetric[] = [
  {
    label: 'Pending Inbox Drafts',
    value: '3',
    hint: 'Awaiting your review',
    to: '/inbox',
    icon: Inbox,
  },
  {
    label: 'Active Applications',
    value: '4',
    hint: 'In progress or submitted',
    to: '/applications',
    icon: ClipboardList,
  },
  {
    label: 'Upcoming Deadlines',
    value: '2',
    hint: 'Due within 14 days',
    to: '/tasks',
    icon: Calendar,
  },
  {
    label: 'Saved Opportunities',
    value: '12',
    hint: 'Confirmed in library',
    to: '/opportunities',
    icon: BookOpen,
  },
]

const upcomingDeadlines = [
  {
    id: '1',
    title: 'DAAD Research Internships in Science and Engineering',
    category: 'Research',
    dueDate: '2026-12-15',
    daysLeft: '5 days left',
  },
  {
    id: '2',
    title: 'National Science Foundation Graduate Fellowship',
    category: 'Fellowship',
    dueDate: '2026-12-22',
    daysLeft: '12 days left',
  },
  {
    id: '3',
    title: 'Summer Undergraduate Research Program (SURP)',
    category: 'Internship',
    dueDate: '2027-01-10',
    daysLeft: '31 days left',
  },
]

const recentApplications = [
  {
    id: '1',
    title: 'Fulbright Postgraduate Award',
    stage: 'Awaiting Documents',
    updated: 'Updated 2d ago',
  },
  {
    id: '2',
    title: 'CERN Openlab Summer Student Programme',
    stage: 'Application Started',
    updated: 'Updated 4d ago',
  },
]

/**
 * DashboardPage
 *
 * Overview workspace showing a summary of captured drafts, active applications,
 * and upcoming deadlines. Uses clearly labeled sample preview data until
 * backend persistence is connected.
 */
export default function DashboardPage() {
  return (
    <section className="space-y-8">
      {/* Editorial Page Header */}
      <header className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <p className="font-mono text-xs tracking-wider text-text-muted uppercase">
            Academic Desk · Sample Preview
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

      {/* Summary Metrics */}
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
              <p className="mt-3 font-serif text-3xl text-text-primary">{metric.value}</p>
              <p className="mt-1 text-xs text-text-muted">{metric.hint}</p>
            </Link>
          )
        })}
      </div>

      {/* Main Two-Column Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Upcoming Deadlines (2 columns) */}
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
          <ul className="divide-y divide-border">
            {upcomingDeadlines.map((item) => (
              <li
                key={item.id}
                className="flex flex-col justify-between gap-2 px-5 py-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-0.5">
                  <Link
                    to="/opportunities"
                    className="text-sm font-medium text-text-primary hover:text-primary"
                  >
                    {item.title}
                  </Link>
                  <p className="text-xs text-text-muted">{item.category}</p>
                </div>
                <div className="flex items-center gap-3 sm:text-right">
                  <span className="font-mono text-xs text-text-secondary">{item.dueDate}</span>
                  <span className="rounded border border-border bg-warm-subtle px-2 py-0.5 font-mono text-[11px] text-warm">
                    {item.daysLeft}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Active Applications (1 column) */}
        <div className="rounded-lg border border-border bg-surface">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="font-serif text-lg text-text-primary">Active Applications</h2>
            <Link
              to="/applications"
              className="text-xs font-medium text-primary hover:text-primary-hover"
            >
              Tracker
            </Link>
          </div>
          <ul className="divide-y divide-border">
            {recentApplications.map((app) => (
              <li key={app.id} className="space-y-1.5 px-5 py-4">
                <Link
                  to="/applications"
                  className="block text-sm font-medium text-text-primary hover:text-primary"
                >
                  {app.title}
                </Link>
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded bg-secondary px-2 py-0.5 font-medium text-on-secondary">
                    {app.stage}
                  </span>
                  <span className="text-text-muted">{app.updated}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
