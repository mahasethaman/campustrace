import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Inbox,
  Link as LinkIcon,
  FileText,
  Image as ImageIcon,
  QrCode,
  Search,
  ArrowRight,
  Plus,
  Trash2,
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { supabaseDataService } from '@/services/supabase/dataService'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import type { InboxItem, InboxSourceType, InboxStatus } from '@/types/domain'

const sourceIcons: Record<InboxSourceType, typeof LinkIcon> = {
  url: LinkIcon,
  pdf: FileText,
  image: ImageIcon,
  qr: QrCode,
  text: FileText,
}

export default function InboxPage() {
  const { user } = useAuth()
  const [items, setItems] = useState<InboxItem[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<InboxStatus | 'all'>('all')
  const [captureType, setCaptureType] = useState<InboxSourceType>('url')
  const [captureInput, setCaptureInput] = useState('')

  useEffect(() => {
    let active = true
    supabaseDataService
      .getInboxItems()
      .then((data) => {
        if (active) setItems(data)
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

  const handleCapture = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !captureInput.trim() || submitting) return
    setSubmitting(true)
    setError(null)
    try {
      const title =
        captureType === 'url'
          ? captureInput.trim().replace(/^https?:\/\//, '').slice(0, 60)
          : captureInput.trim().slice(0, 60)
      const created = await supabaseDataService.addInboxItem(user.id, {
        title,
        sourceType: captureType,
        sourceValue: captureInput.trim(),
      })
      setItems((prev) => [created, ...prev])
      setCaptureInput('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to capture item')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id: string) => {
    setError(null)
    try {
      await supabaseDataService.deleteInboxItem(id)
      setItems((prev) => prev.filter((item) => item.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete item')
    }
  }

  const filtered = items.filter((item) => {
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter
    const matchesSearch =
      !search.trim() ||
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.sourceValue.toLowerCase().includes(search.toLowerCase())
    return matchesStatus && matchesSearch
  })

  return (
    <section className="space-y-6">
      <header className="space-y-1 border-b border-border pb-5">
        <p className="font-mono text-xs tracking-wider text-text-muted uppercase">
          Universal Inbox
        </p>
        <h1 className="font-serif text-3xl text-text-primary">My Inbox</h1>
        <p className="text-sm text-text-secondary">
          Capture links, PDFs, screenshots, QR codes, and raw notes before reviewing AI-extracted
          drafts.
        </p>
      </header>

      <form
        onSubmit={handleCapture}
        className="space-y-4 rounded-lg border border-border bg-surface p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-medium text-text-primary">Capture New Item</span>
          <div className="flex flex-wrap gap-1.5">
            {(['url', 'text', 'pdf', 'image', 'qr'] as InboxSourceType[]).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setCaptureType(type)}
                className={`rounded-md border px-2.5 py-1 font-mono text-xs uppercase transition-colors ${
                  captureType === type
                    ? 'border-primary bg-secondary text-on-secondary'
                    : 'border-border bg-background text-text-secondary hover:text-text-primary'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={captureInput}
            onChange={(e) => setCaptureInput(e.target.value)}
            placeholder={
              captureType === 'url'
                ? 'Paste opportunity URL (https://...)'
                : captureType === 'text'
                  ? 'Paste announcement text or email snippet...'
                  : `Enter ${captureType.toUpperCase()} filename or reference...`
            }
            className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none"
          />
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-on-primary hover:bg-primary-hover disabled:opacity-60"
          >
            <Plus className="h-4 w-4" />
            <span>{submitting ? 'Saving...' : 'Add to Inbox'}</span>
          </button>
        </div>
        <p className="text-xs text-text-muted">
          Items are saved to your Supabase inbox. AI extraction will be connected in Phase 3.
        </p>
      </form>

      {error && (
        <p className="rounded-md border border-error/30 bg-error-subtle px-3 py-2 text-xs text-error">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter inbox..."
            className="h-9 w-full rounded-md border border-border bg-surface pr-3 pl-9 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['all', 'queued', 'extracted', 'reviewed'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                statusFilter === status
                  ? 'border-primary bg-secondary text-on-secondary'
                  : 'border-border bg-surface text-text-secondary hover:text-text-primary'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="rounded-lg border border-border bg-surface p-6 text-sm text-text-secondary">
          Loading inbox...
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title="No matching inbox items"
          description="Capture a new opportunity above or adjust your filters."
        />
      ) : (
        <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
          {filtered.map((item) => {
            const Icon = sourceIcons[item.sourceType]
            return (
              <li
                key={item.id}
                className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-background text-text-secondary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium text-text-primary">{item.title}</p>
                    <p className="font-mono text-xs text-text-muted">
                      {item.sourceType.toUpperCase()} · Captured {item.capturedAt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-auto">
                  <StatusBadge
                    label={item.status}
                    tone={
                      item.status === 'extracted'
                        ? 'warm'
                        : item.status === 'reviewed'
                          ? 'primary'
                          : 'neutral'
                    }
                  />
                  {item.draftId && (
                    <Link
                      to={`/inbox/${item.draftId}/review`}
                      className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-text-primary hover:border-primary hover:text-primary"
                    >
                      <span>Review Draft</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    aria-label={`Delete ${item.title}`}
                    className="rounded p-1 text-text-muted hover:bg-error-subtle hover:text-error"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
