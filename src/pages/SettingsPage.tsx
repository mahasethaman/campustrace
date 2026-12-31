import { useState } from 'react'
import { campusTraceService } from '@/services/campusTraceService'
import type { UserSettings } from '@/types/domain'

export default function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings>(() => campusTraceService.getSettings())
  const [saved, setSaved] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    campusTraceService.saveSettings(settings)
    setSaved(true)
  }

  return (
    <section className="space-y-6">
      <header className="space-y-1 border-b border-border pb-5">
        <p className="font-mono text-xs tracking-wider text-text-muted uppercase">
          Preferences · Sample Preview
        </p>
        <h1 className="font-serif text-3xl text-text-primary">Settings</h1>
        <p className="text-sm text-text-secondary">
          Configure reminder timing, notification preferences, and workspace behavior.
        </p>
      </header>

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

        {saved && (
          <p className="rounded-md border border-secondary bg-secondary px-3 py-2 text-xs text-on-secondary">
            Settings saved locally. Email delivery will be enabled in a later phase.
          </p>
        )}

        <div className="flex justify-end border-t border-border pt-4">
          <button
            type="submit"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-on-primary hover:bg-primary-hover"
          >
            Save Preferences
          </button>
        </div>
      </form>
    </section>
  )
}
