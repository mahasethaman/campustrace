export type InboxSourceType = 'url' | 'pdf' | 'image' | 'qr' | 'text'
export type InboxStatus = 'queued' | 'extracted' | 'reviewed' | 'archived'
export type DraftReviewStatus = 'pending_review' | 'approved' | 'rejected'

export type Priority = 'low' | 'medium' | 'high'

export type ApplicationStatus =
  | 'saved'
  | 'interested'
  | 'researching'
  | 'application_started'
  | 'awaiting_documents'
  | 'ready_to_submit'
  | 'submitted'
  | 'interview'
  | 'accepted'
  | 'rejected'
  | 'withdrawn'
  | 'expired'

export type EligibilityMatchStatus = 'explicit' | 'inferred' | 'unknown'

export interface EligibilityCriterion {
  id: string
  category: 'nationality' | 'degree' | 'branch' | 'year' | 'gpa' | 'other'
  label: string
  originalWording: string
  normalizedInterpretation: string
  evidence: string
  status: EligibilityMatchStatus
  confidence: number // 0 to 100
}

export interface InboxItem {
  id: string
  title: string
  sourceType: InboxSourceType
  sourceValue: string
  capturedAt: string
  status: InboxStatus
  draftId?: string
}

export interface OpportunityDraft {
  id: string
  inboxItemId: string
  reviewStatus: DraftReviewStatus
  originalExtraction: {
    title: string
    organization: string
    category: string
    deadline: string | null
    location: string
    stipendOrFunding: string
    summary: string
    sourceUrl: string
  }
  userEdits: Partial<OpportunityDraft['originalExtraction']>
  eligibility: EligibilityCriterion[]
  missingInformation: string[]
  overallConfidence: number
  createdAt: string
}

export interface Opportunity {
  id: string
  draftId?: string | null
  title: string
  organization: string
  category: 'Fellowship' | 'Research' | 'Internship' | 'Scholarship' | 'Conference'
  deadline: string
  location: string
  funding: string
  priority: Priority
  applicationStatus: ApplicationStatus
  eligibilitySummary: 'Eligible' | 'Partially Unknown' | 'Check Required'
  description: string
  sourceUrl: string
  eligibility: EligibilityCriterion[]
  timeline: { id: string; date: string; event: string }[]
}

export interface TaskItem {
  id: string
  title: string
  opportunityId?: string
  opportunityTitle?: string
  dueDate: string
  priority: Priority
  completed: boolean
  source: 'user' | 'ai_suggested'
}

export interface StudentProfile {
  fullName: string
  email: string
  nationality: string
  university: string
  degree: string
  branch: string
  graduationYear: string
  gpa: string
  interests: string[]
}

export interface UserSettings {
  emailNotifications: boolean
  deadlineReminderDays: number
  weeklyDigest: boolean
  compactCalendar: boolean
}
