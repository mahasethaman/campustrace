import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, BookOpen, MapPin, Calendar } from 'lucide-react'
import { campusTraceService } from '@/services/campusTraceService'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EmptyState } from '@/components/ui/EmptyState'
import type { Opportunity, Priority } from '@/types/domain'

const categories: Array<Opportunity['category'] | 'All'> = [
  'All',
  'Fellowship',
  'Research',
  'Internship',
  'Scholarship',
  'Conference',
]

export default function OpportunitiesPage() {
  const [opportunities] = useState<Opportunity[]>(() => campusTraceService.getOpportunities())
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<Opportunity['category'] | 'All'>('All')
  const [priority, setPriority] = useState<Priority | 'all'>('all')

  const filtered = opportunities.filter((opp) => {
    const matchesCategory = category === 'All' || opp.category === category
    const matchesPriority = priority === 'all' || opp.priority === priority
    const matchesSearch =
      !search.trim() ||
      opp.title.toLowerCase().includes(search.toLowerCase()) ||
      opp.organization.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesPriority && matchesSearch
  })

  return (
    <section className="space-y-6">
      <header className="space-y-1 border-b border-border pb-5">
        <p className="font-mono text-xs tracking-wider text-text-muted uppercase">
          Confirmed Library · Sample Preview
        </p>
        <h1 className="font-serif text-3xl text-text-primary">Opportunities</h1>
        <p className="text-sm text-text-secondary">
          Browse confirmed fellowships, research programs, and internships.
        </p>
      </header>

      {/* Search & Filters */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title or organization..."
            className="h-9 w-full rounded-md border border-border bg-surface pr-3 pl-9 text-sm text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  category === cat
                    ? 'border-primary bg-secondary text-on-secondary'
                    : 'border-border bg-surface text-text-secondary hover:text-text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority | 'all')}
            aria-label="Filter by priority"
            className="h-8 rounded-md border border-border bg-surface px-2.5 text-xs text-text-primary focus:border-primary focus:outline-none"
          >
            <option value="all">All priorities</option>
            <option value="high">High priority</option>
            <option value="medium">Medium priority</option>
            <option value="low">Low priority</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No opportunities match your filters"
          description="Adjust your category, priority, or search query."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((opp) => (
            <Link
              key={opp.id}
              to={`/opportunities/${opp.id}`}
              className="flex flex-col justify-between rounded-lg border border-border bg-surface p-5 transition-colors hover:border-border-strong"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-text-muted uppercase">
                    {opp.category}
                  </span>
                  <StatusBadge
                    label={opp.eligibilitySummary}
                    tone={opp.eligibilitySummary === 'Eligible' ? 'primary' : 'warm'}
                  />
                </div>
                <h2 className="font-serif text-xl text-text-primary">{opp.title}</h2>
                <p className="text-xs font-medium text-text-secondary">{opp.organization}</p>
                <p className="line-clamp-2 text-sm text-text-secondary">{opp.description}</p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-text-muted">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {opp.location}
                </span>
                <span className="inline-flex items-center gap-1 font-mono">
                  <Calendar className="h-3.5 w-3.5" />
                  {opp.deadline}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}
