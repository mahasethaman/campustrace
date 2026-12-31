/**
 * SignupPage
 *
 * Unauthenticated screen shown at /signup.
 * Renders outside the main app shell (no sidebar/header).
 *
 * This is a placeholder shell — authentication is not wired yet.
 * Supabase Auth will be connected in a later phase.
 */
export default function SignupPage() {
  return (
    <div
      style={{ minHeight: '100svh', backgroundColor: 'var(--color-background)' }}
      className="flex items-center justify-center p-6"
    >
      <div
        className="w-full max-w-sm rounded-lg p-8"
        style={{
          backgroundColor: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
        }}
      >
        {/* Brand */}
        <h1
          className="mb-1 text-2xl"
          style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-primary)' }}
        >
          Join CampusTrace
        </h1>
        <p className="mb-8 text-sm" style={{ color: 'var(--color-text-muted)' }}>
          Start tracking your opportunities
        </p>

        {/* Form shell — not wired */}
        <div className="space-y-4">
          <div className="space-y-1">
            <label
              className="block text-sm font-medium"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              Full name
            </label>
            <input
              type="text"
              disabled
              placeholder="Your name"
              className="w-full rounded px-3 py-2 text-sm"
              style={{
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-background)',
                color: 'var(--color-text-primary)',
                fontFamily: 'var(--font-sans)',
              }}
            />
          </div>

          <div className="space-y-1">
            <label
              className="block text-sm font-medium"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              Email
            </label>
            <input
              type="email"
              disabled
              placeholder="you@university.edu"
              className="w-full rounded px-3 py-2 text-sm"
              style={{
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-background)',
                color: 'var(--color-text-primary)',
                fontFamily: 'var(--font-sans)',
              }}
            />
          </div>

          <div className="space-y-1">
            <label
              className="block text-sm font-medium"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              Password
            </label>
            <input
              type="password"
              disabled
              placeholder="••••••••"
              className="w-full rounded px-3 py-2 text-sm"
              style={{
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-background)',
                color: 'var(--color-text-primary)',
                fontFamily: 'var(--font-sans)',
              }}
            />
          </div>

          <button
            disabled
            className="w-full rounded py-2 text-sm font-medium"
            style={{
              backgroundColor: 'var(--color-primary)',
              color: 'var(--color-on-primary)',
              opacity: 0.6,
            }}
          >
            Create account — coming soon
          </button>
        </div>

        <p className="mt-6 text-center text-sm" style={{ color: 'var(--color-text-muted)' }}>
          Already have an account?{' '}
          <span style={{ color: 'var(--color-primary)' }}>Sign in</span>
        </p>
      </div>
    </div>
  )
}
