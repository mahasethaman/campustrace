import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, BookOpen, MapPin, Calendar, Plus } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { supabaseDataService } from '@/services/supabase/dataService'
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
  const { user } = useAuth()
  const [opportunities, setOpportunities] = useState<Opportunity[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<Opportunity['category'] | 'All'>('All')
  const [priority, setPriority] = useState<Priority | 'all'>('all')

  const [showCreate, setShowCreate] = useState(false)
  const [creating, setCreating] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newOrg, setNewOrg] = useState('')
  const [newCategory, setNewCategory] = useState<Opportunity['category']>('Fellowship')
  const [newDeadline, setNewDeadline] = useState('')
  const [newLocation, setNewLocation] = useState('')

  useEffect(() => {
    let active = true
    supabaseDataService
      .getOpportunities()
      .then((data) => {
        if (active) setOpportunities(data)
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

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !newTitle.trim() || creating) return
    setCreating(true)
    setError(null)
    try {
      const created = await supabaseDataService.createOpportunity(user.id, {
        title: newTitle.trim(),
        organization: newOrg.trim(),
        category: newCategory,
        deadline: newDeadline,
        location: newLocation.trim(),
        funding: '',
        priority: 'medium',
        description: '',
        sourceUrl: '',
      })
      setOpportunities((prev) => [created, ...prev])
      setNewTitle('')
      setNewOrg('')
      setNewDeadline('')
      setNewLocation('')
      setShowCreate(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create opportunity')
    } finally {
      setCreating(false)
    }
  }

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
      <header className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <p className="font-mono text-xs tracking-wider text-text-muted uppercase">
            Confirmed Library
          </p>
          <h1 className="font-serif text-3xl text-text-primary">Opportunities</h1>
          <p className="text-sm text-text-secondary">
            Browse confirmed fellowships, research programs, and internships.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate((prev) => !prev)}
          className="inline-flex items-center gap-1.5 self-start rounded-md bg-primary px-3.5 py-2 text-sm font-medium text-on-primary hover:bg-primary-hover sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Add Opportunity</span>
        </button>
      </header>

      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="grid gap-3 rounded-lg border border-border bg-surface p-5 sm:grid-cols-2"
        >
          <input
            type="text"
            required
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Opportunity title"
            className="rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none sm:col-span-2"
          />
          <input
            type="text"
            value={newOrg}
            onChange={(e) => setNewOrg(e.target.value)}
            placeholder="Organization"
            className="rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none"
          />
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value as Opportunity['category'])}
            className="rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none"
          >
            {categories
              .filter((c) => c !== 'All')
              .map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
          </select>
          <input
            type="date"
            value={newDeadline}
            onChange={(e) => setNewDeadline(e.target.value)}
            className="rounded-md border border-border bg-background px-3 py-2 font-mono text-sm text-text-primary focus:border-primary focus:outline-none"
          />
          <input
            type="text"
            value={newLocation}
            onChange={(e) => setNewLocation(e.target.value)}
            placeholder="Location (e.g. Remote, Germany)"
            className="rounded-md border border-border bg-background px-3 py-2 text-sm text-text-primary focus:border-primary focus:outline-none"
          />
          <div className="flex justify-end gap-2 sm:col-span-2">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="rounded-md border border-border px-3 py-1.5 text-xs font-medium text-text-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creating}
              className="rounded-md bg-primary px-4 py-1.5 text-xs font-medium text-on-primary hover:bg-primary-hover disabled:opacity-60"
            >
              {creating ? 'Saving...' : 'Save Opportunity'}
            </button>
          </div>
        </form>
      )}

      {error && (
        <p className="rounded-md border border-error/30 bg-error-subtle px-3 py-2 text-xs text-error">
          {error}
        </p>
      )}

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

      {loading ? (
        <div className="rounded-lg border border-border bg-surface p-6 text-sm text-text-secondary">
          Loading opportunities...
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No opportunities found"
          description="Add your first opportunity above or adjust your search filters."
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
                {opp.description && (
                  <p className="line-clamp-2 text-sm text-text-secondary">{opp.description}</p>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-text-muted">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {opp.location || 'Location not specified'}
                </span>
                <span className="inline-flex items-center gap-1 font-mono">
                  <Calendar className="h-3.5 w-3.5" />
                  {opp.deadline || 'No deadline'}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}
