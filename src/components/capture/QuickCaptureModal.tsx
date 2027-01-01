import { useState } from 'react'
import { X, Link as LinkIcon, FileText } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { supabaseDataService } from '@/services/supabase/dataService'

interface QuickCaptureModalProps {
  isOpen: boolean
  onClose: () => void
}

type CaptureKind = 'url' | 'text'

export function QuickCaptureModal({ isOpen, onClose }: QuickCaptureModalProps) {
  const { user } = useAuth()
  const [kind, setKind] = useState<CaptureKind>('url')
  const [value, setValue] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [savedNotice, setSavedNotice] = useState(false)

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !value.trim() || saving) return
    setSaving(true)
    setError(null)
    setSavedNotice(false)

    try {
      const title =
        kind === 'url'
          ? value.trim().replace(/^https?:\/\//, '').slice(0, 60)
          : value.trim().slice(0, 60)
      await supabaseDataService.addInboxItem(user.id, {
        title,
        sourceType: kind,
        sourceValue: value.trim(),
      })
      setSavedNotice(true)
      setValue('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save to inbox')
    } finally {
      setSaving(false)
    }
  }

  const handleClose = () => {
    setSavedNotice(false)
    setError(null)
    setValue('')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-text-primary/30 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-capture-title"
    >
      <div className="w-full max-w-lg rounded-lg border border-border bg-surface p-6">
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div>
            <h2 id="quick-capture-title" className="font-serif text-xl text-text-primary">
              Quick Capture
            </h2>
            <p className="mt-0.5 text-sm text-text-secondary">
              Save an opportunity link or raw note to your Universal Inbox.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded p-1 text-text-muted hover:bg-background hover:text-text-primary"
            aria-label="Close Quick Capture"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setKind('url')
                setSavedNotice(false)
              }}
              className={`flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
                kind === 'url'
                  ? 'border-primary bg-secondary text-on-secondary'
                  : 'border-border bg-background text-text-secondary hover:text-text-primary'
              }`}
            >
              <LinkIcon className="h-3.5 w-3.5" />
              <span>Link / URL</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setKind('text')
                setSavedNotice(false)
              }}
              className={`flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
                kind === 'text'
                  ? 'border-primary bg-secondary text-on-secondary'
                  : 'border-border bg-background text-text-secondary hover:text-text-primary'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Raw Note</span>
            </button>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="capture-input" className="block text-sm font-medium text-text-primary">
              {kind === 'url' ? 'Opportunity URL' : 'Paste announcement or notes'}
            </label>
            {kind === 'url' ? (
              <input
                id="capture-input"
                type="url"
                value={value}
                onChange={(e) => {
                  setValue(e.target.value)
                  setSavedNotice(false)
                }}
                placeholder="https://example.edu/fellowship"
                required
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none"
              />
            ) : (
              <textarea
                id="capture-input"
                rows={4}
                value={value}
                onChange={(e) => {
                  setValue(e.target.value)
                  setSavedNotice(false)
                }}
                placeholder="Paste details from an email, poster, or department notice..."
                required
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none"
              />
            )}
          </div>

          {error && (
            <p className="rounded-md border border-error/30 bg-error-subtle px-3 py-2 text-xs text-error">
              {error}
            </p>
          )}

          {savedNotice && (
            <div className="rounded-md border border-secondary bg-secondary px-3 py-2.5 text-xs text-on-secondary">
              Saved to your Universal Inbox in Supabase.
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-text-secondary hover:bg-background hover:text-text-primary"
            >
              Close
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-on-primary hover:bg-primary-hover disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save to Inbox'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
