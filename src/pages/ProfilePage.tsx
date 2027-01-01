import { useEffect, useState } from 'react'
import { z } from 'zod'
import { useAuth } from '@/contexts/AuthContext'
import { supabaseDataService } from '@/services/supabase/dataService'
import type { StudentProfile } from '@/types/domain'

const profileSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Enter a valid email address'),
  nationality: z.string().min(2, 'Nationality is required'),
  university: z.string().min(2, 'University is required'),
  degree: z.string().min(2, 'Degree is required'),
  branch: z.string().min(2, 'Branch / Major is required'),
  graduationYear: z.string().regex(/^\d{4}$/, 'Enter a 4-digit year'),
  gpa: z.string().min(1, 'GPA is required'),
})

const emptyProfile: StudentProfile = {
  fullName: '',
  email: '',
  nationality: '',
  university: '',
  degree: '',
  branch: '',
  graduationYear: '',
  gpa: '',
  interests: [],
}

export default function ProfilePage() {
  const { user } = useAuth()
  const [profile, setProfile] = useState<StudentProfile>(emptyProfile)
  const [interestsText, setInterestsText] = useState('')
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
        setProfile({
          fullName: data.fullName || (user.user_metadata?.full_name ?? ''),
          email: data.email || user.email || '',
          nationality: data.nationality,
          university: data.university,
          degree: data.degree,
          branch: data.branch,
          graduationYear: data.graduationYear,
          gpa: data.gpa,
          interests: data.interests,
        })
        setInterestsText(data.interests.join(', '))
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    setSaved(false)
    const parsed = profileSchema.safeParse(profile)
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Please check your profile fields.')
      return
    }
    setError(null)
    setSaving(true)
    try {
      const updated: StudentProfile = {
        ...profile,
        interests: interestsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      }
      await supabaseDataService.saveProfile(user.id, updated)
      setProfile(updated)
      setSaved(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save profile')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="space-y-6">
      <header className="space-y-1 border-b border-border pb-5">
        <p className="font-mono text-xs tracking-wider text-text-muted uppercase">
          Scholarly Record
        </p>
        <h1 className="font-serif text-3xl text-text-primary">Student Profile</h1>
        <p className="text-sm text-text-secondary">
          Academic background and eligibility attributes used to evaluate opportunities.
        </p>
      </header>

      {loading ? (
        <div className="rounded-lg border border-border bg-surface p-6 text-sm text-text-secondary">
          Loading profile...
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="max-w-2xl space-y-5 rounded-lg border border-border bg-surface p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-text-secondary">Full Name</label>
              <input
                type="text"
                value={profile.fullName}
                onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-text-secondary">Email</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-text-secondary">Nationality</label>
              <input
                type="text"
                value={profile.nationality}
                onChange={(e) => setProfile({ ...profile, nationality: e.target.value })}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-text-secondary">University</label>
              <input
                type="text"
                value={profile.university}
                onChange={(e) => setProfile({ ...profile, university: e.target.value })}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-text-secondary">Degree</label>
              <input
                type="text"
                value={profile.degree}
                onChange={(e) => setProfile({ ...profile, degree: e.target.value })}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-text-secondary">
                Branch / Major
              </label>
              <input
                type="text"
                value={profile.branch}
                onChange={(e) => setProfile({ ...profile, branch: e.target.value })}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-text-secondary">
                Graduation Year
              </label>
              <input
                type="text"
                value={profile.graduationYear}
                onChange={(e) => setProfile({ ...profile, graduationYear: e.target.value })}
                className="w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-sm text-text-primary focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-text-secondary">GPA / Grade</label>
              <input
                type="text"
                value={profile.gpa}
                onChange={(e) => setProfile({ ...profile, gpa: e.target.value })}
                className="w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-sm text-text-primary focus:border-primary focus:outline-none"
              />
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label className="block text-xs font-medium text-text-secondary">
                Research &amp; Career Interests (comma-separated)
              </label>
              <input
                type="text"
                value={interestsText}
                onChange={(e) => setInterestsText(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-md border border-error/30 bg-error-subtle px-3 py-2 text-xs text-error">
              {error}
            </p>
          )}

          {saved && (
            <p className="rounded-md border border-secondary bg-secondary px-3 py-2 text-xs text-on-secondary">
              Profile saved to Supabase.
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-on-primary hover:bg-primary-hover disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </form>
      )}
    </section>
  )
}
