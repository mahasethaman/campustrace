import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, Search, Bell, User, ChevronDown, Plus, Settings, LogOut } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

interface TopHeaderProps {
  onMenuClick: () => void
  onQuickCaptureClick: () => void
}

const sampleNotifications = [
  {
    id: '1',
    title: 'Sample: Deadline approaching',
    detail: 'Rhodes Scholarship — 5 days remaining',
  },
  {
    id: '2',
    title: 'Sample: Inbox item ready',
    detail: '1 captured link awaiting review',
  },
]

/**
 * TopHeader
 *
 * Sticky 64px top bar containing the mobile menu trigger, search input,
 * Quick Capture button, notifications popover, and profile dropdown.
 */
export function TopHeader({ onMenuClick, onQuickCaptureClick }: TopHeaderProps) {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const handleSignOut = async () => {
    setProfileOpen(false)
    await signOut()
    navigate('/login', { replace: true })
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border bg-surface px-4 sm:px-6 lg:px-8">
      {/* Left: Mobile menu button + Search */}
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-md p-2 text-text-secondary hover:bg-background hover:text-text-primary lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="relative w-full max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search opportunities, applications, or tasks..."
            aria-label="Search CampusTrace"
            className="h-9 w-full rounded-md border border-border bg-background pr-3 pl-9 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Right: Quick Capture + Notifications + Profile menu */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onQuickCaptureClick}
          className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-on-primary transition-colors hover:bg-primary-hover"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Quick Capture</span>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotificationsOpen((prev) => !prev)
              setProfileOpen(false)
            }}
            className="relative rounded-md p-2 text-text-secondary hover:bg-background hover:text-text-primary"
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
          >
            <Bell className="h-4 w-4" />
          </button>

          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-72 rounded-lg border border-border bg-surface p-3 shadow-sm">
              <div className="mb-2 flex items-center justify-between border-b border-border pb-2">
                <span className="text-xs font-semibold tracking-wide text-text-primary uppercase">
                  Notifications
                </span>
                <span className="font-mono text-[11px] text-text-muted">Sample UI</span>
              </div>
              <ul className="space-y-2">
                {sampleNotifications.map((item) => (
                  <li key={item.id} className="rounded-md bg-background p-2.5">
                    <p className="text-xs font-medium text-text-primary">{item.title}</p>
                    <p className="mt-0.5 text-xs text-text-secondary">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="h-5 w-px bg-border" aria-hidden="true" />

        {/* Profile menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((prev) => !prev)
              setNotificationsOpen(false)
            }}
            className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-sm font-medium text-text-primary hover:bg-background"
            aria-label="Profile menu"
            aria-expanded={profileOpen}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-secondary text-on-secondary">
              <User className="h-3.5 w-3.5" />
            </span>
            <span className="hidden sm:inline">
              {user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Student'}
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-text-muted" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-48 rounded-lg border border-border bg-surface py-1.5 shadow-sm">
              <Link
                to="/profile"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 text-sm text-text-secondary hover:bg-background hover:text-text-primary"
              >
                <User className="h-4 w-4" />
                <span>Student Profile</span>
              </Link>
              <Link
                to="/settings"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 text-sm text-text-secondary hover:bg-background hover:text-text-primary"
              >
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </Link>
              <div className="my-1 border-t border-border" />
              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm text-text-secondary hover:bg-background hover:text-text-primary"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
