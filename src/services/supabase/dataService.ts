import { supabase } from '@/lib/supabase'
import type {
  ApplicationStatus,
  InboxItem,
  InboxSourceType,
  Opportunity,
  OpportunityDraft,
  Priority,
  StudentProfile,
  TaskItem,
  UserSettings,
} from '@/types/domain'

function requireClient() {
  if (!supabase) throw new Error('Supabase is not configured')
  return supabase
}

export const supabaseDataService = {
  // ── Profiles & Settings ─────────────────────────────────────
  async getProfile(userId: string): Promise<StudentProfile & UserSettings> {
    const client = requireClient()
    const { data, error } = await client
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle()

    if (error) throw new Error(error.message)

    return {
      fullName: data?.full_name ?? '',
      email: data?.email ?? '',
      nationality: data?.nationality ?? '',
      university: data?.university ?? '',
      degree: data?.degree ?? '',
      branch: data?.branch ?? '',
      graduationYear: data?.graduation_year ?? '',
      gpa: data?.gpa ?? '',
      interests: data?.interests ?? [],
      emailNotifications: data?.email_notifications ?? true,
      deadlineReminderDays: data?.deadline_reminder_days ?? 7,
      weeklyDigest: data?.weekly_digest ?? true,
      compactCalendar: false,
    }
  },

  async saveProfile(userId: string, profile: StudentProfile): Promise<void> {
    const client = requireClient()
    const { error } = await client.from('profiles').upsert({
      id: userId,
      full_name: profile.fullName,
      email: profile.email,
      nationality: profile.nationality,
      university: profile.university,
      degree: profile.degree,
      branch: profile.branch,
      graduation_year: profile.graduationYear,
      gpa: profile.gpa,
      interests: profile.interests,
      updated_at: new Date().toISOString(),
    })
    if (error) throw new Error(error.message)
  },

  async saveSettings(userId: string, settings: UserSettings): Promise<void> {
    const client = requireClient()
    const { error } = await client.from('profiles').upsert({
      id: userId,
      email_notifications: settings.emailNotifications,
      deadline_reminder_days: settings.deadlineReminderDays,
      weekly_digest: settings.weeklyDigest,
      updated_at: new Date().toISOString(),
    })
    if (error) throw new Error(error.message)
  },

  // ── Inbox Items ─────────────────────────────────────────────
  async getInboxItems(): Promise<InboxItem[]> {
    const client = requireClient()
    const { data, error } = await client
      .from('inbox_items')
      .select('*, opportunity_drafts(id)')
      .order('created_at', { ascending: false })

    if (error) throw new Error(error.message)
    return (data ?? []).map((row) => {
      const drafts = row.opportunity_drafts as Array<{ id: string }> | null
      return {
        id: row.id,
        title: row.title,
        sourceType: row.source_type as InboxSourceType,
        sourceValue: row.source_value,
        capturedAt: String(row.created_at).slice(0, 10),
        status: row.status,
        draftId: drafts?.[0]?.id,
      }
    })
  },

  async addInboxItem(
    userId: string,
    input: { title: string; sourceType: InboxSourceType; sourceValue: string }
  ): Promise<InboxItem> {
    const client = requireClient()
    const { data, error } = await client
      .from('inbox_items')
      .insert({
        user_id: userId,
        title: input.title,
        source_type: input.sourceType,
        source_value: input.sourceValue,
        status: 'queued',
      })
      .select()
      .single()

    if (error) throw new Error(error.message)
    return {
      id: data.id,
      title: data.title,
      sourceType: data.source_type,
      sourceValue: data.source_value,
      capturedAt: String(data.created_at).slice(0, 10),
      status: data.status,
    }
  },

  async deleteInboxItem(id: string): Promise<void> {
    const client = requireClient()
    const { error } = await client.from('inbox_items').delete().eq('id', id)
    if (error) throw new Error(error.message)
  },

  // ── Drafts ──────────────────────────────────────────────────
  async getDraftById(id: string): Promise<OpportunityDraft | null> {
    const client = requireClient()
    const { data, error } = await client
      .from('opportunity_drafts')
      .select('*')
      .eq('id', id)
      .maybeSingle()

    if (error) throw new Error(error.message)
    if (!data) return null

    return {
      id: data.id,
      inboxItemId: data.inbox_item_id,
      reviewStatus: data.review_status,
      originalExtraction: data.original_extraction,
      userEdits: data.user_edits ?? {},
      eligibility: data.eligibility ?? [],
      missingInformation: data.missing_information ?? [],
      overallConfidence: data.overall_confidence ?? 0,
      createdAt: String(data.created_at).slice(0, 10),
    }
  },

  async rejectDraft(draftId: string): Promise<void> {
    const client = requireClient()
    const { error } = await client
      .from('opportunity_drafts')
      .update({
        review_status: 'rejected',
        reviewed_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq('id', draftId)
    if (error) throw new Error(error.message)
  },

  async deleteDraft(draftId: string): Promise<void> {
    const client = requireClient()
    const { error } = await client.from('opportunity_drafts').delete().eq('id', draftId)
    if (error) throw new Error(error.message)
  },
  async approveDraft(draftId: string): Promise<string> {
    const client = requireClient()
    const { data, error } = await client.rpc('approve_opportunity_draft', {
      p_draft_id: draftId,
    })
    if (error) throw new Error(error.message)
    return data as string
  },

  async updateDraftEdits(
    draftId: string,
    edits: Partial<OpportunityDraft['originalExtraction']>
  ): Promise<void> {
    const client = requireClient()
    const { error } = await client
      .from('opportunity_drafts')
      .update({ user_edits: edits, updated_at: new Date().toISOString() })
      .eq('id', draftId)
    if (error) throw new Error(error.message)
  },

  // ── Opportunities & Applications ────────────────────────────
  async getOpportunities(): Promise<Opportunity[]> {
    const client = requireClient()
    const { data, error } = await client
      .from('opportunities')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw new Error(error.message)
    return (data ?? []).map((row) => ({
      id: row.id,
      draftId: row.draft_id,
      title: row.title,
      organization: row.organization,
      category: row.category,
      deadline: row.deadline ?? '',
      location: row.location,
      funding: row.funding,
      priority: row.priority,
      applicationStatus: row.application_status,
      eligibilitySummary: row.eligibility_summary,
      description: row.description,
      sourceUrl: row.source_url,
      eligibility: row.eligibility ?? [],
      timeline: row.timeline ?? [],
    }))
  },

  async getOpportunityById(id: string): Promise<Opportunity | null> {
    const client = requireClient()
    const { data, error } = await client
      .from('opportunities')
      .select('*')
      .eq('id', id)
      .maybeSingle()

    if (error) throw new Error(error.message)
    if (!data) return null

    return {
      id: data.id,
      draftId: data.draft_id,
      title: data.title,
      organization: data.organization,
      category: data.category,
      deadline: data.deadline ?? '',
      location: data.location,
      funding: data.funding,
      priority: data.priority,
      applicationStatus: data.application_status,
      eligibilitySummary: data.eligibility_summary,
      description: data.description,
      sourceUrl: data.source_url,
      eligibility: data.eligibility ?? [],
      timeline: data.timeline ?? [],
    }
  },

  async createOpportunity(
    userId: string,
    input: {
      title: string
      organization: string
      category: Opportunity['category']
      deadline: string
      location: string
      funding: string
      priority: Priority
      description: string
      sourceUrl: string
    }
  ): Promise<Opportunity> {
    const client = requireClient()
    const timeline = [
      {
        id: crypto.randomUUID(),
        date: new Date().toISOString().slice(0, 10),
        event: 'Added to Opportunity Library',
      },
    ]
    const { data, error } = await client
      .from('opportunities')
      .insert({
        user_id: userId,
        title: input.title,
        organization: input.organization,
        category: input.category,
        deadline: input.deadline || null,
        location: input.location,
        funding: input.funding,
        priority: input.priority,
        application_status: 'saved',
        description: input.description,
        source_url: input.sourceUrl,
        timeline,
      })
      .select()
      .single()

    if (error) throw new Error(error.message)
    return {
      id: data.id,
      draftId: data.draft_id,
      title: data.title,
      organization: data.organization,
      category: data.category,
      deadline: data.deadline ?? '',
      location: data.location,
      funding: data.funding,
      priority: data.priority,
      applicationStatus: data.application_status,
      eligibilitySummary: data.eligibility_summary,
      description: data.description,
      sourceUrl: data.source_url,
      eligibility: data.eligibility ?? [],
      timeline: data.timeline ?? [],
    }
  },

  async deleteOpportunity(id: string): Promise<void> {
    const client = requireClient()
    const { error } = await client.from('opportunities').delete().eq('id', id)
    if (error) throw new Error(error.message)
  },

  async updateOpportunityStatus(id: string, status: ApplicationStatus): Promise<void> {
    const client = requireClient()
    const { error } = await client
      .from('opportunities')
      .update({ application_status: status, updated_at: new Date().toISOString() })
      .eq('id', id)
    if (error) throw new Error(error.message)
  },

  // ── Tasks ───────────────────────────────────────────────────
  async getTasks(): Promise<TaskItem[]> {
    const client = requireClient()
    const { data, error } = await client
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw new Error(error.message)
    return (data ?? []).map((row) => ({
      id: row.id,
      title: row.title,
      opportunityId: row.opportunity_id ?? undefined,
      dueDate: row.due_date ?? '',
      priority: row.priority,
      completed: row.completed,
      source: row.source,
    }))
  },

  async addTask(
    userId: string,
    input: { title: string; dueDate: string; priority: Priority; opportunityId?: string }
  ): Promise<TaskItem> {
    const client = requireClient()
    const { data, error } = await client
      .from('tasks')
      .insert({
        user_id: userId,
        title: input.title,
        due_date: input.dueDate || null,
        priority: input.priority,
        opportunity_id: input.opportunityId ?? null,
        source: 'user',
      })
      .select()
      .single()

    if (error) throw new Error(error.message)
    return {
      id: data.id,
      title: data.title,
      opportunityId: data.opportunity_id ?? undefined,
      dueDate: data.due_date ?? '',
      priority: data.priority,
      completed: data.completed,
      source: data.source,
    }
  },

  async toggleTask(id: string, completed: boolean): Promise<void> {
    const client = requireClient()
    const { error } = await client
      .from('tasks')
      .update({ completed, updated_at: new Date().toISOString() })
      .eq('id', id)
    if (error) throw new Error(error.message)
  },

  async deleteTask(id: string): Promise<void> {
    const client = requireClient()
    const { error } = await client.from('tasks').delete().eq('id', id)
    if (error) throw new Error(error.message)
  },
}
