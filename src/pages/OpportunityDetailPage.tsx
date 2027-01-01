import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, MapPin, ExternalLink, Trash2 } from 'lucide-react'
import { supabaseDataService } from '@/services/supabase/dataService'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { ApplicationStatus, Opportunity } from '@/types/domain'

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
  const navigate = useNavigate()
  const [opportunity, setOpportunity] = useState<Opportunity | null>(null)
  const [loading, setLoading] = useState(Boolean(id))
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    let active = true
    supabaseDataService
      .getOpportunityById(id)
      .then((data) => {
        if (active) setOpportunity(data)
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
  }, [id])

  if (loading) {
    return (
      <div className="rounded-lg border border-border bg-surface p-6 text-sm text-text-secondary">
        Loading opportunity...
      </div>
    )
  }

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

  const handleStatusChange = async (nextStatus: ApplicationStatus) => {
    setError(null)
    try {
      await supabaseDataService.updateOpportunityStatus(opportunity.id, nextStatus)
      setOpportunity({ ...opportunity, applicationStatus: nextStatus })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status')
    }
  }

  const handleDelete = async () => {
    setError(null)
    try {
      await supabaseDataService.deleteOpportunity(opportunity.id)
      navigate('/opportunities', { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete opportunity')
    }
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
            <button
              type="button"
              onClick={handleDelete}
              aria-label="Delete opportunity"
              className="rounded-md border border-border bg-surface p-1.5 text-text-muted hover:bg-error-subtle hover:text-error"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {error && (
        <p className="rounded-md border border-error/30 bg-error-subtle px-3 py-2 text-xs text-error">
          {error}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="rounded-lg border border-border bg-surface p-6">
            <h2 className="font-serif text-xl text-text-primary">Overview</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {opportunity.description || 'No description provided.'}
            </p>

            <div className="mt-5 grid gap-4 border-t border-border pt-4 sm:grid-cols-3">
              <div>
                <p className="text-xs text-text-muted">Deadline</p>
                <p className="mt-0.5 flex items-center gap-1.5 font-mono text-sm text-text-primary">
                  <Calendar className="h-3.5 w-3.5 text-text-muted" />
                  {opportunity.deadline || 'Not set'}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-muted">Location</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-sm text-text-primary">
                  <MapPin className="h-3.5 w-3.5 text-text-muted" />
                  {opportunity.location || 'Not specified'}
                </p>
              </div>
              <div>
                <p className="text-xs text-text-muted">Funding</p>
                <p className="mt-0.5 text-sm text-text-primary">
                  {opportunity.funding || 'Not specified'}
                </p>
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
            {opportunity.timeline.length === 0 ? (
              <p className="mt-2 text-xs text-text-muted">No timeline events yet.</p>
            ) : (
              <ul className="mt-3 space-y-3">
                {opportunity.timeline.map((item) => (
                  <li key={item.id} className="border-l-2 border-border pl-3">
                    <p className="font-mono text-[11px] text-text-muted">{item.date}</p>
                    <p className="text-xs text-text-primary">{item.event}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {opportunity.sourceUrl && (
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
          )}
        </div>
      </div>
    </section>
  )
}
