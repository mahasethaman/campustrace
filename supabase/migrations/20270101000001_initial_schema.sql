-- CampusTrace Initial Schema Migration
-- Source of truth: docs/DATABASE_SCHEMA.md

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Student Profiles
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  nationality TEXT NOT NULL DEFAULT '',
  university TEXT NOT NULL DEFAULT '',
  degree TEXT NOT NULL DEFAULT '',
  branch TEXT NOT NULL DEFAULT '',
  graduation_year TEXT NOT NULL DEFAULT '',
  gpa TEXT NOT NULL DEFAULT '',
  interests TEXT[] NOT NULL DEFAULT '{}',
  email_notifications BOOLEAN NOT NULL DEFAULT true,
  deadline_reminder_days INTEGER NOT NULL DEFAULT 7,
  weekly_digest BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Universal Inbox Items
CREATE TABLE IF NOT EXISTS public.inbox_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  source_type TEXT NOT NULL CHECK (source_type IN ('url', 'pdf', 'image', 'qr', 'text')),
  source_value TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued', 'extracted', 'reviewed', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_inbox_items_user_id ON public.inbox_items(user_id);

-- 3. Source Materials (Private file/evidence metadata)
CREATE TABLE IF NOT EXISTS public.source_materials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  inbox_item_id UUID NOT NULL REFERENCES public.inbox_items(id) ON DELETE CASCADE,
  storage_path TEXT,
  mime_type TEXT,
  raw_text TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_source_materials_user_id ON public.source_materials(user_id);

-- 4. Opportunity Drafts (AI-generated, unapproved records; immutable original_extraction)
CREATE TABLE IF NOT EXISTS public.opportunity_drafts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  inbox_item_id UUID NOT NULL REFERENCES public.inbox_items(id) ON DELETE CASCADE,
  original_extraction JSONB NOT NULL,
  user_edits JSONB NOT NULL DEFAULT '{}'::jsonb,
  eligibility JSONB NOT NULL DEFAULT '[]'::jsonb,
  missing_information JSONB NOT NULL DEFAULT '[]'::jsonb,
  overall_confidence INTEGER NOT NULL DEFAULT 0 CHECK (overall_confidence >= 0 AND overall_confidence <= 100),
  review_status TEXT NOT NULL DEFAULT 'pending_review' CHECK (review_status IN ('pending_review', 'approved', 'rejected')),
  extraction_version TEXT NOT NULL DEFAULT 'v1',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  reviewed_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_opportunity_drafts_user_id ON public.opportunity_drafts(user_id);

-- 5. Confirmed Opportunities (Single nullable UNIQUE draft_id FK; no reverse FK on drafts)
CREATE TABLE IF NOT EXISTS public.opportunities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  draft_id UUID UNIQUE REFERENCES public.opportunity_drafts(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  organization TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Fellowship',
  deadline DATE,
  location TEXT NOT NULL DEFAULT '',
  funding TEXT NOT NULL DEFAULT '',
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  application_status TEXT NOT NULL DEFAULT 'saved' CHECK (
    application_status IN (
      'saved',
      'interested',
      'researching',
      'application_started',
      'awaiting_documents',
      'ready_to_submit',
      'submitted',
      'interview',
      'accepted',
      'rejected',
      'withdrawn',
      'expired'
    )
  ),
  eligibility_summary TEXT NOT NULL DEFAULT 'Partially Unknown',
  description TEXT NOT NULL DEFAULT '',
  source_url TEXT NOT NULL DEFAULT '',
  eligibility JSONB NOT NULL DEFAULT '[]'::jsonb,
  timeline JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_opportunities_user_id ON public.opportunities(user_id);

-- 6. Tasks
CREATE TABLE IF NOT EXISTS public.tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  opportunity_id UUID REFERENCES public.opportunities(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  due_date DATE,
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  completed BOOLEAN NOT NULL DEFAULT false,
  source TEXT NOT NULL DEFAULT 'user' CHECK (source IN ('user', 'ai_suggested')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON public.tasks(user_id);

-- 7. Reminders
CREATE TABLE IF NOT EXISTS public.reminders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  opportunity_id UUID REFERENCES public.opportunities(id) ON DELETE CASCADE,
  task_id UUID REFERENCES public.tasks(id) ON DELETE CASCADE,
  reminder_type TEXT NOT NULL CHECK (reminder_type IN ('deadline', 'task_due', 'custom')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'sent', 'failed', 'cancelled')),
  remind_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_reminders_user_id ON public.reminders(user_id);

-- Atomic & Idempotent Draft Approval Function
CREATE OR REPLACE FUNCTION public.approve_opportunity_draft(p_draft_id UUID)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_draft public.opportunity_drafts%ROWTYPE;
  v_merged JSONB;
  v_opp_id UUID;
BEGIN
  SELECT * INTO v_draft
  FROM public.opportunity_drafts
  WHERE id = p_draft_id AND user_id = auth.uid()
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Draft not found or access denied';
  END IF;

  IF v_draft.review_status = 'approved' THEN
    SELECT id INTO v_opp_id FROM public.opportunities WHERE draft_id = p_draft_id;
    RETURN v_opp_id;
  END IF;

  IF v_draft.review_status <> 'pending_review' THEN
    RAISE EXCEPTION 'Draft is not pending review';
  END IF;

  v_merged := v_draft.original_extraction || v_draft.user_edits;

  INSERT INTO public.opportunities (
    user_id,
    draft_id,
    title,
    organization,
    category,
    deadline,
    location,
    funding,
    description,
    source_url,
    eligibility,
    timeline
  ) VALUES (
    auth.uid(),
    v_draft.id,
    COALESCE(v_merged->>'title', 'Untitled Opportunity'),
    COALESCE(v_merged->>'organization', ''),
    COALESCE(v_merged->>'category', 'Fellowship'),
    NULLIF(v_merged->>'deadline', '')::DATE,
    COALESCE(v_merged->>'location', ''),
    COALESCE(v_merged->>'stipendOrFunding', ''),
    COALESCE(v_merged->>'summary', ''),
    COALESCE(v_merged->>'sourceUrl', ''),
    v_draft.eligibility,
    jsonb_build_array(
      jsonb_build_object(
        'id', gen_random_uuid()::text,
        'date', CURRENT_DATE::text,
        'event', 'Approved from Universal Inbox draft'
      )
    )
  )
  ON CONFLICT (draft_id) DO NOTHING
  RETURNING id INTO v_opp_id;

  IF v_opp_id IS NULL THEN
    SELECT id INTO v_opp_id FROM public.opportunities WHERE draft_id = p_draft_id;
  END IF;

  UPDATE public.opportunity_drafts
  SET review_status = 'approved',
      reviewed_at = now(),
      updated_at = now()
  WHERE id = p_draft_id;

  UPDATE public.inbox_items
  SET status = 'reviewed',
      updated_at = now()
  WHERE id = v_draft.inbox_item_id;

  RETURN v_opp_id;
END;
$$;
