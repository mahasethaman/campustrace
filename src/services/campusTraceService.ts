import {
  initialInboxItems,
  initialDrafts,
  initialOpportunities,
  initialTasks,
  initialProfile,
  initialSettings,
} from './mockData'
import type {
  InboxItem,
  InboxSourceType,
  OpportunityDraft,
  Opportunity,
  ApplicationStatus,
  Priority,
  TaskItem,
  StudentProfile,
  UserSettings,
} from '@/types/domain'

/**
 * Service interface for CampusTrace data operations.
 * Currently backed by in-memory sample data; designed to be replaced
 * with Supabase queries and Edge Function calls in Phase 2+.
 */
class CampusTraceMockService {
  private inboxItems: InboxItem[] = [...initialInboxItems]
  private drafts: OpportunityDraft[] = [...initialDrafts]
  private opportunities: Opportunity[] = [...initialOpportunities]
  private tasks: TaskItem[] = [...initialTasks]
  private profile: StudentProfile = { ...initialProfile }
  private settings: UserSettings = { ...initialSettings }

  getInboxItems(): InboxItem[] {
    return [...this.inboxItems]
  }

  addInboxItem(input: {
    title: string
    sourceType: InboxSourceType
    sourceValue: string
  }): InboxItem {
    const newItem: InboxItem = {
      id: `inb-${Date.now()}`,
      title: input.title,
      sourceType: input.sourceType,
      sourceValue: input.sourceValue,
      capturedAt: new Date().toISOString().slice(0, 10),
      status: 'queued',
    }
    this.inboxItems = [newItem, ...this.inboxItems]
    return newItem
  }

  getDraftById(id: string): OpportunityDraft | undefined {
    return this.drafts.find((d) => d.id === id)
  }

  updateDraftEdits(
    draftId: string,
    edits: Partial<OpportunityDraft['originalExtraction']>
  ): OpportunityDraft | undefined {
    const idx = this.drafts.findIndex((d) => d.id === draftId)
    if (idx === -1) return undefined
    const updated: OpportunityDraft = {
      ...this.drafts[idx],
      userEdits: { ...this.drafts[idx].userEdits, ...edits },
    }
    this.drafts[idx] = updated
    return updated
  }

  approveDraft(draftId: string): Opportunity | undefined {
    const idx = this.drafts.findIndex((d) => d.id === draftId)
    if (idx === -1) return undefined
    const draft = this.drafts[idx]
    if (draft.reviewStatus === 'approved') return undefined

    const merged = { ...draft.originalExtraction, ...draft.userEdits }
    const newOpp: Opportunity = {
      id: `opp-${Date.now()}`,
      draftId: draft.id,
      title: merged.title,
      organization: merged.organization,
      category:
        (merged.category as Opportunity['category']) || 'Fellowship',
      deadline: merged.deadline ?? '2027-02-01',
      location: merged.location,
      funding: merged.stipendOrFunding,
      priority: 'medium',
      applicationStatus: 'saved',
      eligibilitySummary: 'Partially Unknown',
      description: merged.summary,
      sourceUrl: merged.sourceUrl,
      eligibility: draft.eligibility,
      timeline: [
        {
          id: `t-${Date.now()}`,
          date: new Date().toISOString().slice(0, 10),
          event: 'Approved from Universal Inbox draft',
        },
      ],
    }

    this.drafts[idx] = { ...draft, reviewStatus: 'approved' }
    this.inboxItems = this.inboxItems.map((item) =>
      item.id === draft.inboxItemId ? { ...item, status: 'reviewed' } : item
    )
    this.opportunities = [newOpp, ...this.opportunities]
    return newOpp
  }

  rejectDraft(draftId: string): void {
    this.drafts = this.drafts.map((d) =>
      d.id === draftId ? { ...d, reviewStatus: 'rejected' } : d
    )
  }

  getOpportunities(): Opportunity[] {
    return [...this.opportunities]
  }

  getOpportunityById(id: string): Opportunity | undefined {
    return this.opportunities.find((o) => o.id === id)
  }

  updateOpportunityStatus(id: string, status: ApplicationStatus): void {
    this.opportunities = this.opportunities.map((opp) =>
      opp.id === id
        ? {
            ...opp,
            applicationStatus: status,
            timeline: [
              {
                id: `t-${Date.now()}`,
                date: new Date().toISOString().slice(0, 10),
                event: `Status updated to ${status.replace(/_/g, ' ')}`,
              },
              ...opp.timeline,
            ],
          }
        : opp
    )
  }

  getTasks(): TaskItem[] {
    return [...this.tasks]
  }

  addTask(input: {
    title: string
    dueDate: string
    priority: Priority
    opportunityTitle?: string
  }): TaskItem {
    const newTask: TaskItem = {
      id: `tsk-${Date.now()}`,
      title: input.title,
      dueDate: input.dueDate,
      priority: input.priority,
      opportunityTitle: input.opportunityTitle,
      completed: false,
      source: 'user',
    }
    this.tasks = [newTask, ...this.tasks]
    return newTask
  }

  toggleTask(id: string): void {
    this.tasks = this.tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    )
  }

  deleteTask(id: string): void {
    this.tasks = this.tasks.filter((t) => t.id !== id)
  }

  getProfile(): StudentProfile {
    return { ...this.profile }
  }

  saveProfile(updated: StudentProfile): StudentProfile {
    this.profile = { ...updated }
    return { ...this.profile }
  }

  getSettings(): UserSettings {
    return { ...this.settings }
  }

  saveSettings(updated: UserSettings): UserSettings {
    this.settings = { ...updated }
    return { ...this.settings }
  }
}

export const campusTraceService = new CampusTraceMockService()
