import { useEffect, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabaseDataService } from '@/services/supabase/dataService'
import type { UserSettings } from '@/types/domain'

export default function SettingsPage() {
  const { user } = useAuth()
  const [settings, setSettings] = useState<UserSettings>({
    emailNotifications: true,
    deadlineReminderDays: 7,
    weeklyDigest: true,
    compactCalendar: false,
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!user) return
    let active = true
    supabaseDataService
      .getProfile(user.id)
      .then((data) => {
        if (!active) return
        setSettings({
          emailNotifications: data.emailNotifications,
          deadlineReminderDays: data.deadlineReminderDays,
          weeklyDigest: data.weeklyDigest,
          compactCalendar: data.compactCalendar,
        })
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
  }, [user])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    setSaving(true)
    setError(null)
    setSaved(false)
    try {
      await supabaseDataService.saveSettings(user.id, settings)
      setSaved(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save preferences')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="space-y-6">
      <header className="space-y-1 border-b border-border pb-5">
        <p className="font-mono text-xs tracking-wider text-text-muted uppercase">Preferences</p>
        <h1 className="font-serif text-3xl text-text-primary">Settings</h1>
        <p className="text-sm text-text-secondary">
          Configure reminder timing, notification preferences, and workspace behavior.
        </p>
      </header>

      {loading ? (
        <div className="rounded-lg border border-border bg-surface p-6 text-sm text-text-secondary">
          Loading preferences...
        </div>
      ) : (
        <form
          onSubmit={handleSave}
          className="max-w-xl space-y-5 rounded-lg border border-border bg-surface p-6"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-text-primary">Email Deadline Reminders</p>
              <p className="text-xs text-text-secondary">
                Receive email alerts before opportunity deadlines.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={(e) => {
                setSettings({ ...settings, emailNotifications: e.target.checked })
                setSaved(false)
              }}
              className="h-4 w-4 accent-primary"
            />
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
            <div>
              <p className="text-sm font-medium text-text-primary">Reminder Lead Time</p>
              <p className="text-xs text-text-secondary">
                Days before a deadline to trigger a reminder.
              </p>
            </div>
            <select
              value={settings.deadlineReminderDays}
              onChange={(e) => {
                setSettings({ ...settings, deadlineReminderDays: Number(e.target.value) })
                setSaved(false)
              }}
              className="rounded-md border border-border bg-background px-2.5 py-1.5 font-mono text-xs text-text-primary focus:border-primary focus:outline-none"
            >
              <option value={3}>3 days</option>
              <option value={7}>7 days</option>
              <option value={14}>14 days</option>
            </select>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
            <div>
              <p className="text-sm font-medium text-text-primary">Weekly Summary Digest</p>
              <p className="text-xs text-text-secondary">
                Receive a weekly overview of open tasks and deadlines.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.weeklyDigest}
              onChange={(e) => {
                setSettings({ ...settings, weeklyDigest: e.target.checked })
                setSaved(false)
              }}
              className="h-4 w-4 accent-primary"
            />
          </div>

          {error && (
            <p className="rounded-md border border-error/30 bg-error-subtle px-3 py-2 text-xs text-error">
              {error}
            </p>
          )}

          {saved && (
            <p className="rounded-md border border-secondary bg-secondary px-3 py-2 text-xs text-on-secondary">
              Preferences saved to Supabase.
            </p>
          )}

          <div className="flex justify-end border-t border-border pt-4">
            <button
              type="submit"
              disabled={saving}
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-on-primary hover:bg-primary-hover disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Preferences'}
            </button>
          </div>
        </form>
      )}
    </section>
  )
}
