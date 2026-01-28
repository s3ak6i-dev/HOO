-- supabase/migrations/00006_pg_cron_recurring.sql
-- pg_cron setup for automatic recurring task instance generation
-- Phase 8: Recurring Tasks & Automation

-- ============================================
-- ENABLE PG_CRON EXTENSION
-- ============================================
-- Note: pg_cron is already available in Supabase, just needs enabling
CREATE EXTENSION IF NOT EXISTS pg_cron;

-- Grant usage to postgres user (required for cron jobs)
GRANT USAGE ON SCHEMA cron TO postgres;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA cron TO postgres;

-- ============================================
-- ENABLE PG_NET FOR HTTP CALLS (if not already enabled)
-- ============================================
CREATE EXTENSION IF NOT EXISTS pg_net;

-- ============================================
-- SCHEDULE DAILY RECURRING TASK GENERATION
-- ============================================
-- Runs daily at 00:00 UTC (5:30 AM IST)
-- Calls the generate-recurring-tasks Edge Function

-- First, remove existing job if any (for idempotent migrations)
SELECT cron.unschedule('generate-recurring-tasks')
WHERE EXISTS (
  SELECT 1 FROM cron.job WHERE jobname = 'generate-recurring-tasks'
);

-- Schedule the job
-- NOTE: Replace YOUR_PROJECT_REF with your actual Supabase project reference
-- Replace YOUR_SERVICE_ROLE_KEY with your service role key
-- These should be set via environment variables in production
SELECT cron.schedule(
  'generate-recurring-tasks',  -- job name
  '0 0 * * *',                 -- cron expression: daily at midnight UTC
  $$
  SELECT net.http_post(
    url := 'https://YOUR_PROJECT_REF.supabase.co/functions/v1/generate-recurring-tasks',
    headers := jsonb_build_object(
      'Authorization', 'Bearer YOUR_SERVICE_ROLE_KEY',
      'Content-Type', 'application/json'
    ),
    body := jsonb_build_object('generate_ahead_days', 7)
  ) as request_id;
  $$
);

-- ============================================
-- MONITORING: View cron job status
-- ============================================
-- You can check job status with:
-- SELECT * FROM cron.job;
-- SELECT * FROM cron.job_run_details ORDER BY start_time DESC LIMIT 10;

-- ============================================
-- ARCHIVE OLD INSTANCES (Monthly cleanup)
-- ============================================
-- Archive completed instances older than 30 days
-- This prevents database bloat while preserving history

SELECT cron.schedule(
  'archive-old-recurring-instances',
  '0 0 1 * *',  -- First day of each month at midnight UTC
  $$
  UPDATE public.tasks
  SET archived_at = NOW()
  WHERE parent_task_id IS NOT NULL
    AND status = 'completed'
    AND completed_at < NOW() - INTERVAL '30 days'
    AND archived_at IS NULL;
  $$
);

-- ============================================
-- HARD DELETE ARCHIVED INSTANCES (Quarterly cleanup)
-- ============================================
-- Permanently delete archived instances older than 90 days
-- Respects DPDP Act data retention requirements

SELECT cron.schedule(
  'delete-archived-recurring-instances',
  '0 0 1 */3 *',  -- First day of every 3rd month at midnight UTC
  $$
  DELETE FROM public.tasks
  WHERE parent_task_id IS NOT NULL
    AND archived_at IS NOT NULL
    AND archived_at < NOW() - INTERVAL '90 days';
  $$
);

-- ============================================
-- COMMENTS FOR DOCUMENTATION
-- ============================================
COMMENT ON EXTENSION pg_cron IS
  'Job scheduler for PostgreSQL - used for recurring task instance generation';

-- ============================================
-- ALTERNATIVE: Manual trigger function
-- ============================================
-- For testing or manual triggering without Edge Function
CREATE OR REPLACE FUNCTION public.trigger_recurring_generation(
  p_household_id UUID DEFAULT NULL,
  p_generate_ahead_days INTEGER DEFAULT 7
)
RETURNS TEXT AS $$
DECLARE
  v_result TEXT;
BEGIN
  -- This is a placeholder for direct database generation
  -- The actual generation is done via Edge Function for rrule support
  -- This function just triggers the Edge Function

  PERFORM net.http_post(
    url := 'https://YOUR_PROJECT_REF.supabase.co/functions/v1/generate-recurring-tasks',
    headers := jsonb_build_object(
      'Authorization', 'Bearer YOUR_SERVICE_ROLE_KEY',
      'Content-Type', 'application/json'
    ),
    body := jsonb_build_object(
      'generate_ahead_days', p_generate_ahead_days,
      'household_id', p_household_id
    )
  );

  RETURN 'Generation triggered';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant execute to authenticated users (for manual trigger)
GRANT EXECUTE ON FUNCTION public.trigger_recurring_generation TO authenticated;
