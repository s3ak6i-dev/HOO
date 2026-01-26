-- HOO Tasks Schema
-- Phase 2: Core Task System

-- ============================================
-- TASKS TABLE
-- ============================================
CREATE TABLE public.tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  household_id UUID REFERENCES public.households(id) ON DELETE CASCADE NOT NULL,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  assigned_to UUID REFERENCES auth.users(id) ON DELETE SET NULL,

  -- Task content
  title TEXT NOT NULL,
  description TEXT,

  -- Task metadata
  due_date TIMESTAMPTZ,
  priority TEXT CHECK (priority IN ('low', 'medium', 'high', 'urgent')) DEFAULT 'medium',
  category TEXT CHECK (category IN ('logistics', 'sustenance', 'facilities', 'finance', 'other')) DEFAULT 'other',
  status TEXT CHECK (status IN ('pending', 'completed')) DEFAULT 'pending',

  -- Timestamps
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable RLS on tasks
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

-- Apply updated_at trigger
CREATE TRIGGER set_tasks_updated_at
  BEFORE UPDATE ON public.tasks
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- ============================================
-- ROW LEVEL SECURITY POLICIES
-- ============================================

-- Users can view tasks in their household
CREATE POLICY "Users can view household tasks"
  ON public.tasks FOR SELECT
  TO authenticated
  USING (
    household_id IN (
      SELECT household_id FROM public.profiles
      WHERE id = (SELECT auth.uid())
    )
  );

-- Users can create tasks in their household
CREATE POLICY "Users can create household tasks"
  ON public.tasks FOR INSERT
  TO authenticated
  WITH CHECK (
    household_id IN (
      SELECT household_id FROM public.profiles
      WHERE id = (SELECT auth.uid())
    )
    AND created_by = (SELECT auth.uid())
  );

-- Users can update tasks in their household
CREATE POLICY "Users can update household tasks"
  ON public.tasks FOR UPDATE
  TO authenticated
  USING (
    household_id IN (
      SELECT household_id FROM public.profiles
      WHERE id = (SELECT auth.uid())
    )
  );

-- Users can delete tasks in their household
CREATE POLICY "Users can delete household tasks"
  ON public.tasks FOR DELETE
  TO authenticated
  USING (
    household_id IN (
      SELECT household_id FROM public.profiles
      WHERE id = (SELECT auth.uid())
    )
  );

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================
CREATE INDEX idx_tasks_household_id ON public.tasks(household_id);
CREATE INDEX idx_tasks_assigned_to ON public.tasks(assigned_to);
CREATE INDEX idx_tasks_status ON public.tasks(status);
CREATE INDEX idx_tasks_due_date ON public.tasks(due_date);
CREATE INDEX idx_tasks_created_at ON public.tasks(created_at DESC);

-- Composite index for common queries
CREATE INDEX idx_tasks_household_status ON public.tasks(household_id, status);
