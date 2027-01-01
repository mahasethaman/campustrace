import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ClipboardList } from 'lucide-react'
import { supabaseDataService } from '@/services/supabase/dataService'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EmptyState } from '@/components/ui/EmptyState'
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
  const [opportunities, setOpportunities] = useState<Opportunity[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedStatus, setSelectedStatus] = useState<ApplicationStatus | 'all'>('all')

  useEffect(() => {
    let active = true
    supabaseDataService
      .getOpportunities()
      .then((data) => {
        if (active) setOpportunities(data)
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

  const handleStatusChange = async (id: string, status: ApplicationStatus) => {
    setError(null)
    try {
      await supabaseDataService.updateOpportunityStatus(id, status)
      setOpportunities((prev) =>
        prev.map((opp) => (opp.id === id ? { ...opp, applicationStatus: status } : opp))
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status')
    }
  }

  const filtered = opportunities.filter(
    (opp) => selectedStatus === 'all' || opp.applicationStatus === selectedStatus
  )

  return (
    <section className="space-y-6">
      <header className="space-y-1 border-b border-border pb-5">
        <p className="font-mono text-xs tracking-wider text-text-muted uppercase">
          Application Tracker
        </p>
        <h1 className="font-serif text-3xl text-text-primary">Applications</h1>
        <p className="text-sm text-text-secondary">
          Track submission stages, deadlines, and progress across your active opportunities.
        </p>
      </header>

      {error && (
        <p className="rounded-md border border-error/30 bg-error-subtle px-3 py-2 text-xs text-error">
          {error}
        </p>
      )}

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

      {loading ? (
        <div className="rounded-lg border border-border bg-surface p-6 text-sm text-text-secondary">
          Loading applications...
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title="No applications in this stage"
          description="Add opportunities to your library or switch status filters."
        />
      ) : (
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
                    {opp.deadline || 'Not set'}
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
      )}
    </section>
  )
}
