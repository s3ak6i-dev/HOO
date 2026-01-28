-- supabase/migrations/00005_recurring_tasks.sql
-- HOO Recurring Tasks Schema
-- Phase 8: Recurring Tasks & Automation

-- ============================================
-- ADD RECURRING COLUMNS TO TASKS TABLE
-- ============================================

-- Flag to identify recurring task templates
ALTER TABLE public.tasks
ADD COLUMN IF NOT EXISTS is_recurring BOOLEAN DEFAULT FALSE;

-- JSONB column to store recurrence pattern (rrule format)
-- Example: { "rrule": "FREQ=WEEKLY;BYDAY=SU", "timezone": "Asia/Kolkata", "dtstart": "2026-02-01T09:00:00", "generate_ahead_days": 7 }
ALTER TABLE public.tasks
ADD COLUMN IF NOT EXISTS recurring_pattern JSONB;

-- Self-referential FK: instances point to their template
-- NULL for templates, populated for instances
ALTER TABLE public.tasks
ADD COLUMN IF NOT EXISTS parent_task_id UUID REFERENCES public.tasks(id) ON DELETE CASCADE;

-- Add archived_at for soft-delete of old instances
ALTER TABLE public.tasks
ADD COLUMN IF NOT EXISTS archived_at TIMESTAMPTZ;

-- ============================================
-- RECURRING EXCEPTIONS TABLE
-- ============================================
-- Track skipped or modified instances (EXDATE pattern from iCalendar)
CREATE TABLE IF NOT EXISTS public.recurring_exceptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  parent_task_id UUID REFERENCES public.tasks(id) ON DELETE CASCADE NOT NULL,
  exception_date TIMESTAMPTZ NOT NULL,
  reason TEXT CHECK (reason IN ('skipped', 'modified')) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

  -- Prevent duplicate exceptions for same date
  UNIQUE(parent_task_id, exception_date)
);

-- Enable RLS on recurring_exceptions
ALTER TABLE public.recurring_exceptions ENABLE ROW LEVEL SECURITY;

-- ============================================
-- INDEXES FOR RECURRING TASK QUERIES
-- ============================================

-- Index for finding recurring templates
CREATE INDEX IF NOT EXISTS idx_tasks_is_recurring
ON public.tasks(is_recurring)
WHERE is_recurring = TRUE;

-- Index for finding instances of a template
CREATE INDEX IF NOT EXISTS idx_tasks_parent_task_id
ON public.tasks(parent_task_id)
WHERE parent_task_id IS NOT NULL;

-- Index for recurring exceptions lookup
CREATE INDEX IF NOT EXISTS idx_recurring_exceptions_parent
ON public.recurring_exceptions(parent_task_id);

CREATE INDEX IF NOT EXISTS idx_recurring_exceptions_date
ON public.recurring_exceptions(exception_date);

-- Composite index for instance generation query
CREATE INDEX IF NOT EXISTS idx_tasks_recurring_pending
ON public.tasks(household_id, is_recurring, status)
WHERE is_recurring = TRUE AND status = 'pending';

-- Index for archived tasks cleanup
CREATE INDEX IF NOT EXISTS idx_tasks_archived
ON public.tasks(archived_at)
WHERE archived_at IS NOT NULL;

-- ============================================
-- ROW LEVEL SECURITY FOR RECURRING_EXCEPTIONS
-- ============================================

-- Users can view exceptions for tasks in their household
CREATE POLICY "Users can view household recurring exceptions"
  ON public.recurring_exceptions FOR SELECT
  TO authenticated
  USING (
    parent_task_id IN (
      SELECT id FROM public.tasks
      WHERE household_id IN (
        SELECT household_id FROM public.profiles
        WHERE id = (SELECT auth.uid())
      )
    )
  );

-- Users can create exceptions for tasks in their household
CREATE POLICY "Users can create household recurring exceptions"
  ON public.recurring_exceptions FOR INSERT
  TO authenticated
  WITH CHECK (
    parent_task_id IN (
      SELECT id FROM public.tasks
      WHERE household_id IN (
        SELECT household_id FROM public.profiles
        WHERE id = (SELECT auth.uid())
      )
    )
  );

-- Users can delete exceptions for tasks in their household
CREATE POLICY "Users can delete household recurring exceptions"
  ON public.recurring_exceptions FOR DELETE
  TO authenticated
  USING (
    parent_task_id IN (
      SELECT id FROM public.tasks
      WHERE household_id IN (
        SELECT household_id FROM public.profiles
        WHERE id = (SELECT auth.uid())
      )
    )
  );

-- ============================================
-- HELPER FUNCTION: Get next occurrence date
-- ============================================
-- Note: Complex rrule parsing done in Edge Function with rrule.js
-- This is a simple helper for basic queries
CREATE OR REPLACE FUNCTION public.get_recurring_template_info(task_id UUID)
RETURNS TABLE (
  template_id UUID,
  pattern JSONB,
  instance_count BIGINT,
  pending_count BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    t.id as template_id,
    t.recurring_pattern as pattern,
    COUNT(i.id) as instance_count,
    COUNT(i.id) FILTER (WHERE i.status = 'pending') as pending_count
  FROM public.tasks t
  LEFT JOIN public.tasks i ON i.parent_task_id = t.id
  WHERE t.id = task_id AND t.is_recurring = TRUE
  GROUP BY t.id, t.recurring_pattern;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- CONSTRAINT: Recurring pattern validation
-- ============================================
-- Ensure recurring_pattern is set when is_recurring is true
ALTER TABLE public.tasks
ADD CONSTRAINT check_recurring_pattern
CHECK (
  (is_recurring = FALSE) OR
  (is_recurring = TRUE AND recurring_pattern IS NOT NULL)
);

-- Ensure templates don't have parent_task_id
ALTER TABLE public.tasks
ADD CONSTRAINT check_template_no_parent
CHECK (
  (is_recurring = FALSE) OR
  (is_recurring = TRUE AND parent_task_id IS NULL)
);

-- Ensure instances have parent_task_id and not is_recurring
-- (instances can have parent_task_id but should not be templates themselves)
ALTER TABLE public.tasks
ADD CONSTRAINT check_instance_not_template
CHECK (
  (parent_task_id IS NULL) OR
  (parent_task_id IS NOT NULL AND is_recurring = FALSE)
);

-- ============================================
-- COMMENTS FOR DOCUMENTATION
-- ============================================
COMMENT ON COLUMN public.tasks.is_recurring IS
  'True for recurring task templates, false for one-time tasks and instances';

COMMENT ON COLUMN public.tasks.recurring_pattern IS
  'JSONB containing rrule string, timezone, dtstart, and generation config';

COMMENT ON COLUMN public.tasks.parent_task_id IS
  'References parent template for recurring instances, NULL for templates and one-time tasks';

COMMENT ON COLUMN public.tasks.archived_at IS
  'Soft-delete timestamp for old completed instances';

COMMENT ON TABLE public.recurring_exceptions IS
  'Tracks skipped or modified occurrences of recurring tasks (iCalendar EXDATE pattern)';
