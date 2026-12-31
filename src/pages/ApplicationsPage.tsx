import { useState } from 'react'
import { Link } from 'react-router-dom'
import { campusTraceService } from '@/services/campusTraceService'
import { StatusBadge } from '@/components/ui/StatusBadge'
import type { ApplicationStatus, Opportunity } from '@/types/domain'

const allStatuses: ApplicationStatus[] = [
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

export default function ApplicationsPage() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>(() =>
    campusTraceService.getOpportunities()
  )
  const [selectedStatus, setSelectedStatus] = useState<ApplicationStatus | 'all'>('all')

  const handleStatusChange = (id: string, status: ApplicationStatus) => {
    campusTraceService.updateOpportunityStatus(id, status)
    setOpportunities(campusTraceService.getOpportunities())
  }

  const filtered = opportunities.filter(
    (opp) => selectedStatus === 'all' || opp.applicationStatus === selectedStatus
  )

  return (
    <section className="space-y-6">
      <header className="space-y-1 border-b border-border pb-5">
        <p className="font-mono text-xs tracking-wider text-text-muted uppercase">
          Application Tracker · Sample Preview
        </p>
        <h1 className="font-serif text-3xl text-text-primary">Applications</h1>
        <p className="text-sm text-text-secondary">
          Track submission stages, deadlines, and progress across your active opportunities.
        </p>
      </header>

      {/* Status Filter */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setSelectedStatus('all')}
          className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
            selectedStatus === 'all'
              ? 'border-primary bg-secondary text-on-secondary'
              : 'border-border bg-surface text-text-secondary hover:text-text-primary'
          }`}
        >
          All ({opportunities.length})
        </button>
        {(['researching', 'application_started', 'awaiting_documents', 'submitted'] as const).map(
          (status) => (
            <button
              key={status}
              type="button"
              onClick={() => setSelectedStatus(status)}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                selectedStatus === status
                  ? 'border-primary bg-secondary text-on-secondary'
                  : 'border-border bg-surface text-text-secondary hover:text-text-primary'
              }`}
            >
              {status.replace(/_/g, ' ')}
            </button>
          )
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-border bg-surface">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-background text-xs font-medium text-text-secondary">
            <tr>
              <th className="px-4 py-3">Opportunity</th>
              <th className="px-4 py-3">Deadline</th>
              <th className="px-4 py-3">Priority</th>
              <th className="px-4 py-3">Stage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((opp) => (
              <tr key={opp.id} className="hover:bg-background/50">
                <td className="px-4 py-3.5">
                  <Link
                    to={`/opportunities/${opp.id}`}
                    className="font-medium text-text-primary hover:text-primary"
                  >
                    {opp.title}
                  </Link>
                  <p className="text-xs text-text-muted">{opp.organization}</p>
                </td>
                <td className="px-4 py-3.5 font-mono text-xs text-text-secondary">
                  {opp.deadline}
                </td>
                <td className="px-4 py-3.5">
                  <StatusBadge
                    label={opp.priority}
                    tone={opp.priority === 'high' ? 'warm' : 'neutral'}
                  />
                </td>
                <td className="px-4 py-3.5">
                  <select
                    value={opp.applicationStatus}
                    onChange={(e) =>
                      handleStatusChange(opp.id, e.target.value as ApplicationStatus)
                    }
                    aria-label={`Update status for ${opp.title}`}
                    className="rounded-md border border-border bg-background px-2.5 py-1 text-xs text-text-primary focus:border-primary focus:outline-none"
                  >
                    {allStatuses.map((s) => (
                      <option key={s} value={s}>
                        {s.replace(/_/g, ' ')}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
