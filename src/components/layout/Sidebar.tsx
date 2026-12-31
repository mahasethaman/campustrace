import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Inbox,
  BookOpen,
  ClipboardList,
  CheckSquare,
  Calendar,
  User,
  Settings,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const primaryNav = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/inbox', label: 'My Inbox', icon: Inbox },
  { to: '/opportunities', label: 'Opportunities', icon: BookOpen },
  { to: '/applications', label: 'Applications', icon: ClipboardList },
  { to: '/tasks', label: 'Tasks & Deadlines', icon: CheckSquare },
  { to: '/calendar', label: 'Calendar', icon: Calendar },
]

const secondaryNav = [
  { to: '/profile', label: 'Student Profile', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings },
]

/**
 * Sidebar
 *
 * Persistent 240px navigation rail on desktop (lg+) and a slide-over drawer
 * on smaller screens. Uses React Router's NavLink for active route styling.
 */
export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-text-primary/20 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-60 flex-col border-r border-border bg-background transition-transform duration-200 ease-out lg:static lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
        aria-label="Primary navigation"
      >
        {/* Brand header */}
        <div className="flex h-16 items-center justify-between border-b border-border px-5">
          <NavLink
            to="/dashboard"
            onClick={onClose}
            className="font-serif text-xl tracking-tight text-text-primary"
          >
            CampusTrace
          </NavLink>

          <button
            type="button"
            onClick={onClose}
            className="rounded p-1.5 text-text-secondary hover:bg-border/50 hover:text-text-primary lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation sections */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
          <div>
            <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-text-muted uppercase">
              Desk &amp; Intelligence
            </p>
            <ul className="space-y-1">
              {primaryNav.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-secondary text-on-secondary'
                            : 'text-text-secondary hover:bg-border/40 hover:text-text-primary'
                        )
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>

          <div>
            <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-text-muted uppercase">
              Scholarly Record
            </p>
            <ul className="space-y-1">
              {secondaryNav.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-secondary text-on-secondary'
                            : 'text-text-secondary hover:bg-border/40 hover:text-text-primary'
                        )
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>
        </nav>

        {/* Footer note */}
        <div className="border-t border-border px-5 py-3">
          <p className="font-mono text-[11px] text-text-muted">Academic Editorial</p>
        </div>
      </aside>
    </>
  )
}
