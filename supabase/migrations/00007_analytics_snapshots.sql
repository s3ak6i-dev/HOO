-- supabase/migrations/00007_analytics_snapshots.sql
-- HOO Analytics Snapshots Schema
-- Phase 9: Insights & Analytics Dashboard

-- ============================================
-- ANALYTICS SNAPSHOTS TABLE
-- ============================================
-- Pre-computed analytics snapshots for household insights
-- Generated daily by Edge Function for performant retrieval

CREATE TABLE public.analytics_snapshots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  household_id UUID REFERENCES public.households(id) ON DELETE CASCADE NOT NULL,
  snapshot_date DATE NOT NULL,
  snapshot_type TEXT CHECK (snapshot_type IN ('daily', 'weekly', 'monthly')) NOT NULL,

  -- Aggregated metrics JSONB
  -- Expected structure: {
  --   total_completed, my_completed, partner_completed,
  --   total_created, completion_velocity, balance_percentage,
  --   streak_days, avg_completion_time_hours
  -- }
  metrics JSONB NOT NULL DEFAULT '{}',

  -- Category breakdown JSONB
  -- Expected: { logistics: {completed, avg_time_hours, my_share, partner_share}, ... }
  category_breakdown JSONB DEFAULT '{}',

  -- Trend data JSONB
  -- Expected: { velocity_change, balance_shift, week_over_week }
  trends JSONB DEFAULT '{}',

  -- AI-generated insights JSONB
  -- Expected: { patterns: [], recommendations: [], burnout_risk, overall_health }
  ai_insights JSONB DEFAULT '{}',

  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,

  -- Ensure one snapshot per household per date per type
  UNIQUE(household_id, snapshot_date, snapshot_type)
);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================

-- Primary query pattern: get recent snapshots for a household
CREATE INDEX idx_analytics_household_date
  ON public.analytics_snapshots(household_id, snapshot_date DESC);

-- Filter by snapshot type (daily/weekly/monthly views)
CREATE INDEX idx_analytics_type
  ON public.analytics_snapshots(snapshot_type);

-- Order by creation for admin/cleanup queries
CREATE INDEX idx_analytics_created_at
  ON public.analytics_snapshots(created_at DESC);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

ALTER TABLE public.analytics_snapshots ENABLE ROW LEVEL SECURITY;

-- Users can view their own household's analytics
CREATE POLICY "Users can view household analytics"
  ON public.analytics_snapshots FOR SELECT
  TO authenticated
  USING (
    household_id IN (
      SELECT household_id FROM public.profiles
      WHERE id = (SELECT auth.uid())
    )
  );

-- Only service role can insert/update/delete (Edge Functions)
CREATE POLICY "Service role can manage analytics"
  ON public.analytics_snapshots FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- ============================================
-- COMMENTS FOR DOCUMENTATION
-- ============================================

COMMENT ON TABLE public.analytics_snapshots IS
  'Pre-computed analytics snapshots for household insights. Generated daily by Edge Function.';

COMMENT ON COLUMN public.analytics_snapshots.metrics IS
  'Aggregated task completion metrics: totals, velocity, balance, streaks';

COMMENT ON COLUMN public.analytics_snapshots.category_breakdown IS
  'Per-category completion stats with partner distribution';

COMMENT ON COLUMN public.analytics_snapshots.trends IS
  'Trend indicators: velocity change, balance shift, week-over-week comparison';

COMMENT ON COLUMN public.analytics_snapshots.ai_insights IS
  'AI-generated patterns, recommendations, burnout risk, and overall health score';
