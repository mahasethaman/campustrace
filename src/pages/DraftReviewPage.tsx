import { useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowLeft, Check, X, AlertCircle, ExternalLink } from 'lucide-react'
import { campusTraceService } from '@/services/campusTraceService'
import { StatusBadge } from '@/components/ui/StatusBadge'

export default function DraftReviewPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const initialDraft = id ? campusTraceService.getDraftById(id) : undefined

  const [draft, setDraft] = useState(initialDraft)
  const [title, setTitle] = useState(
    initialDraft ? (initialDraft.userEdits.title ?? initialDraft.originalExtraction.title) : ''
  )
  const [organization, setOrganization] = useState(
    initialDraft
      ? (initialDraft.userEdits.organization ?? initialDraft.originalExtraction.organization)
      : ''
  )
  const [deadline, setDeadline] = useState(
    initialDraft
      ? (initialDraft.userEdits.deadline ?? initialDraft.originalExtraction.deadline ?? '')
      : ''
  )
  const [location, setLocation] = useState(
    initialDraft
      ? (initialDraft.userEdits.location ?? initialDraft.originalExtraction.location)
      : ''
  )
  const [funding, setFunding] = useState(
    initialDraft
      ? (initialDraft.userEdits.stipendOrFunding ??
          initialDraft.originalExtraction.stipendOrFunding)
      : ''
  )

  if (!draft) {
    return (
      <section className="space-y-4">
        <Link
          to="/inbox"
          className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Inbox</span>
        </Link>
        <div className="rounded-lg border border-border bg-surface p-6">
          <h1 className="font-serif text-2xl text-text-primary">Draft not found</h1>
          <p className="mt-1 text-sm text-text-secondary">
            The requested draft could not be located.
          </p>
        </div>
      </section>
    )
  }

  const handleApprove = () => {
    campusTraceService.updateDraftEdits(draft.id, {
      title,
      organization,
      deadline: deadline || null,
      location,
      stipendOrFunding: funding,
    })
    const created = campusTraceService.approveDraft(draft.id)
    if (created) {
      navigate(`/opportunities/${created.id}`)
    }
  }

  const handleReject = () => {
    campusTraceService.rejectDraft(draft.id)
    setDraft(campusTraceService.getDraftById(draft.id))
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <Link
            to="/inbox"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Inbox</span>
          </Link>
          <h1 className="font-serif text-3xl text-text-primary">Draft Review</h1>
          <p className="font-mono text-xs text-text-muted">
            Confidence: {draft.overallConfidence}% · Original extraction preserved
          </p>
        </div>

        <div className="flex items-center gap-2">
          <StatusBadge
            label={draft.reviewStatus}
            tone={
              draft.reviewStatus === 'approved'
                ? 'primary'
                : draft.reviewStatus === 'rejected'
                  ? 'error'
                  : 'warm'
            }
          />
          {draft.reviewStatus === 'pending_review' && (
            <>
              <button
                type="button"
                onClick={handleReject}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-2 text-sm font-medium text-text-secondary hover:bg-error-subtle hover:text-error"
              >
                <X className="h-4 w-4" />
                <span>Reject</span>
              </button>
              <button
                type="button"
                onClick={handleApprove}
                className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-on-primary hover:bg-primary-hover"
              >
                <Check className="h-4 w-4" />
                <span>Approve &amp; Save</span>
              </button>
            </>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Editable Extracted Fields */}
        <div className="space-y-5 rounded-lg border border-border bg-surface p-6 lg:col-span-2">
          <h2 className="font-serif text-xl text-text-primary">Extracted Opportunity Details</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1 sm:col-span-2">
              <label className="block text-xs font-medium text-text-secondary">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-text-secondary">Organization</label>
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-text-secondary">Deadline</label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-sm text-text-primary focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-text-secondary">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-text-secondary">
                Stipend / Funding
              </label>
              <input
                type="text"
                value={funding}
                onChange={(e) => setFunding(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          {/* Eligibility & Evidence */}
          <div className="space-y-3 border-t border-border pt-5">
            <h3 className="font-serif text-lg text-text-primary">Eligibility &amp; Evidence</h3>
            {draft.eligibility.map((crit) => (
              <div
                key={crit.id}
                className="space-y-1.5 rounded-md border border-border bg-background p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-text-primary">{crit.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-text-muted">{crit.confidence}%</span>
                    <StatusBadge
                      label={crit.status}
                      tone={crit.status === 'explicit' ? 'primary' : 'warm'}
                    />
                  </div>
                </div>
                <p className="text-xs text-text-secondary">{crit.normalizedInterpretation}</p>
                <p className="font-mono text-[11px] text-text-muted">Evidence: {crit.evidence}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Source & Missing Information */}
        <div className="space-y-5">
          <div className="rounded-lg border border-border bg-surface p-5">
            <h2 className="font-serif text-lg text-text-primary">Source Material</h2>
            <p className="mt-2 text-xs text-text-secondary">{draft.originalExtraction.summary}</p>
            <p className="mt-3 flex items-center gap-1.5 font-mono text-xs text-primary">
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{draft.originalExtraction.sourceUrl}</span>
            </p>
          </div>

          {draft.missingInformation.length > 0 && (
            <div className="rounded-lg border border-warm/30 bg-warm-subtle p-5">
              <div className="flex items-center gap-2 text-warm">
                <AlertCircle className="h-4 w-4" />
                <h2 className="font-serif text-lg">Missing Information</h2>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-text-primary">
                {draft.missingInformation.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
