-- supabase/migrations/00008_pg_cron_analytics.sql
-- pg_cron setup for automatic daily analytics snapshot generation
-- Phase 9: Insights & Analytics Dashboard

-- ============================================
-- NOTE ON EXTENSIONS
-- ============================================
-- pg_cron and pg_net are already enabled from 00006_pg_cron_recurring.sql
-- No need to re-enable them here

-- ============================================
-- SCHEDULE DAILY ANALYTICS GENERATION
-- ============================================
-- Runs daily at 19:30 UTC (1:00 AM IST next day)
-- Generates analytics snapshots for all households

-- First, remove existing job if any (for idempotent migrations)
SELECT cron.unschedule('generate-daily-analytics')
WHERE EXISTS (
  SELECT 1 FROM cron.job WHERE jobname = 'generate-daily-analytics'
);

-- Schedule the job
-- Updated with actual project credentials
SELECT cron.schedule(
  'generate-daily-analytics',  -- job name
  '30 19 * * *',               -- cron expression: daily at 19:30 UTC (1:00 AM IST)
  $$
  SELECT net.http_post(
    url := 'https://rwsftqjlvgloqlxgjcbd.supabase.co/functions/v1/generate-analytics-snapshot',
    headers := jsonb_build_object(
      'Authorization', 'Bearer REDACTED_ROTATE_THIS_KEY_USE_VAULT',
      'Content-Type', 'application/json'
    ),
    body := jsonb_build_object('snapshot_type', 'daily')
  ) as request_id;
  $$
);

-- ============================================
-- MONITORING: View cron job status
-- ============================================
-- You can check job status with:
-- SELECT * FROM cron.job WHERE jobname LIKE '%analytics%';
-- SELECT * FROM cron.job_run_details WHERE jobid IN (
--   SELECT jobid FROM cron.job WHERE jobname = 'generate-daily-analytics'
-- ) ORDER BY start_time DESC LIMIT 10;

-- ============================================
-- CLEANUP: Delete old analytics snapshots (Monthly)
-- ============================================
-- Keep only last 90 days of daily snapshots to prevent database bloat
-- Weekly and monthly snapshots are kept longer (1 year)

SELECT cron.unschedule('cleanup-old-analytics-snapshots')
WHERE EXISTS (
  SELECT 1 FROM cron.job WHERE jobname = 'cleanup-old-analytics-snapshots'
);

SELECT cron.schedule(
  'cleanup-old-analytics-snapshots',
  '0 0 1 * *',  -- First day of each month at midnight UTC
  $$
  DELETE FROM public.analytics_snapshots
  WHERE snapshot_type = 'daily'
    AND snapshot_date < CURRENT_DATE - INTERVAL '90 days';
  $$
);

-- ============================================
-- COMMENTS FOR DOCUMENTATION
-- ============================================
COMMENT ON TABLE public.analytics_snapshots IS
  'Pre-computed analytics snapshots for household insights. Generated daily at 1am IST by pg_cron job.';

-- ============================================
-- MANUAL TRIGGER FUNCTION
-- ============================================
-- For testing or manual triggering without waiting for cron
CREATE OR REPLACE FUNCTION public.trigger_analytics_generation(
  p_household_id UUID DEFAULT NULL,
  p_force_refresh BOOLEAN DEFAULT FALSE
)
RETURNS TEXT AS $$
BEGIN
  PERFORM net.http_post(
    url := 'https://rwsftqjlvgloqlxgjcbd.supabase.co/functions/v1/generate-analytics-snapshot',
    headers := jsonb_build_object(
      'Authorization', 'Bearer REDACTED_ROTATE_THIS_KEY_USE_VAULT',
      'Content-Type', 'application/json'
    ),
    body := jsonb_build_object(
      'household_id', p_household_id,
      'force_refresh', p_force_refresh,
      'snapshot_type', 'daily'
    )
  );

  RETURN 'Analytics generation triggered';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant execute to authenticated users (for manual trigger)
GRANT EXECUTE ON FUNCTION public.trigger_analytics_generation TO authenticated;
