import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, MapPin, ExternalLink } from 'lucide-react'
import { campusTraceService } from '@/services/campusTraceService'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { ApplicationStatus } from '@/types/domain'

const statuses: ApplicationStatus[] = [
  'saved',
  'interested',
  'researching',
  'application_started',
  'awaiting_documents',
  'ready_to_submit',
  'submitted',
  'interview',
  'accepted',
  'rejected',
  'withdrawn',
]

export default function OpportunityDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [opportunity, setOpportunity] = useState(() =>
    id ? campusTraceService.getOpportunityById(id) : undefined
  )

  if (!opportunity) {
    return (
      <section className="space-y-4">
        <Link
          to="/opportunities"
          className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Opportunities</span>
        </Link>
        <div className="rounded-lg border border-border bg-surface p-6">
          <h1 className="font-serif text-2xl text-text-primary">Opportunity not found</h1>
        </div>
      </section>
    )
  }

  const handleStatusChange = (nextStatus: ApplicationStatus) => {
    campusTraceService.updateOpportunityStatus(opportunity.id, nextStatus)
    setOpportunity(campusTraceService.getOpportunityById(opportunity.id))
  }

  return (
    <section className="space-y-6">
      <div className="space-y-2 border-b border-border pb-5">
        <Link
          to="/opportunities"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Opportunities</span>
        </Link>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <p className="font-mono text-xs text-text-muted uppercase">
              {opportunity.category} · {opportunity.organization}
            </p>
            <h1 className="font-serif text-3xl text-text-primary">{opportunity.title}</h1>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="opp-status" className="text-xs text-text-secondary">
              Status:
            </label>
            <select
              id="opp-status"
              value={opportunity.applicationStatus}
              onChange={(e) => handleStatusChange(e.target.value as ApplicationStatus)}
              className="rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-text-primary focus:border-primary focus:outline-none"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s.replace(/_/g, ' ')}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="rounded-lg border border-border bg-surface p-6">
            <h2 className="font-serif text-xl text-text-primary">Overview</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {opportunity.description}
            </p>

            <div className="mt-5 grid gap-4 border-t border-border pt-4 sm:grid-cols-3">
              <div>
                <p className="text-xs text-text-muted">Deadline</p>
                <p className="mt-0.5 flex items-center gap-1.5 font-mono text-sm text-text-primary">
                  <Calendar className="h-3.5 w-3.5 text-text-muted" />
                  {opportunity.deadline}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-muted">Location</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-sm text-text-primary">
                  <MapPin className="h-3.5 w-3.5 text-text-muted" />
                  {opportunity.location}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-muted">Funding</p>
                <p className="mt-0.5 text-sm text-text-primary">{opportunity.funding}</p>
              </div>
            </div>
          </div>

          {opportunity.eligibility.length > 0 && (
            <div className="rounded-lg border border-border bg-surface p-6">
              <h2 className="font-serif text-xl text-text-primary">Eligibility Criteria</h2>
              <div className="mt-3 space-y-3">
                {opportunity.eligibility.map((crit) => (
                  <div
                    key={crit.id}
                    className="rounded-md border border-border bg-background p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-text-primary">{crit.label}</span>
                      <StatusBadge label={crit.status} tone="primary" />
                    </div>
                    <p className="mt-1 text-xs text-text-secondary">
                      {crit.normalizedInterpretation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div className="rounded-lg border border-border bg-surface p-5">
            <h2 className="font-serif text-lg text-text-primary">Activity Timeline</h2>
            <ul className="mt-3 space-y-3">
              {opportunity.timeline.map((item) => (
                <li key={item.id} className="border-l-2 border-border pl-3">
                  <p className="font-mono text-[11px] text-text-muted">{item.date}</p>
                  <p className="text-xs text-text-primary">{item.event}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-border bg-surface p-5">
            <h2 className="font-serif text-lg text-text-primary">Source</h2>
            <a
              href={opportunity.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-primary hover:underline"
            >
              <span>Official Page</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
