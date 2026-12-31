import { Menu, Search, Bell, User, ChevronDown } from 'lucide-react'

interface TopHeaderProps {
  onMenuClick: () => void
}

/**
 * TopHeader
 *
 * Sticky 64px top bar containing the mobile menu trigger, global search field,
 * notifications trigger, and profile menu placeholder.
 */
export function TopHeader({ onMenuClick }: TopHeaderProps) {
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
            placeholder="Search opportunities, applications, or tasks..."
            aria-label="Search CampusTrace"
            className="h-9 w-full rounded-md border border-border bg-background pr-3 pl-9 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Right: Notifications + Profile menu */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="relative rounded-md p-2 text-text-secondary hover:bg-background hover:text-text-primary"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
        </button>

        <div className="h-5 w-px bg-border" aria-hidden="true" />

        <button
          type="button"
          className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-sm font-medium text-text-primary hover:bg-background"
          aria-label="Profile menu"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-secondary text-on-secondary">
            <User className="h-3.5 w-3.5" />
          </span>
          <span className="hidden sm:inline">Student</span>
          <ChevronDown className="h-3.5 w-3.5 text-text-muted" />
        </button>
      </div>
    </header>
  )
}
