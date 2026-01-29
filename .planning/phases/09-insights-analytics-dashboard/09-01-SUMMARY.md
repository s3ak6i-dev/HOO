---
phase: 09-insights-analytics-dashboard
plan: 01
subsystem: database
tags: [analytics, database, typescript, supabase, jsonb]

dependency-graph:
  requires:
    - Phase 1: Foundation (households table)
    - Phase 3: Tasks system (for metrics computation)
  provides:
    - analytics_snapshots table for pre-computed metrics
    - TypeScript types for analytics data structures
  affects:
    - 09-02: Analytics computation Edge Function
    - 09-03: Analytics store for client-side state
    - 09-04: Dashboard UI components

tech-stack:
  added: []
  patterns:
    - JSONB for flexible metrics storage
    - Pre-computed snapshots pattern
    - RLS for household data isolation

key-files:
  created:
    - supabase/migrations/00007_analytics_snapshots.sql
  modified:
    - lib/types/database.types.ts

decisions:
  - id: analytics-snapshot-pattern
    choice: Pre-computed daily/weekly/monthly snapshots
    rationale: Fast queries instead of client-side calculation
  - id: jsonb-metrics
    choice: JSONB columns for metrics, trends, category_breakdown, ai_insights
    rationale: Flexible schema evolution without migrations
  - id: snapshot-uniqueness
    choice: Unique constraint on (household_id, snapshot_date, snapshot_type)
    rationale: Prevent duplicate snapshots, enable upsert pattern
  - id: service-role-only-writes
    choice: Only service_role can insert/update analytics
    rationale: Analytics computed by Edge Functions, not client-side

metrics:
  duration: 5m
  completed: 2026-01-29
---

# Phase 9 Plan 01: Analytics Database Schema Summary

Pre-computed analytics snapshots table with JSONB columns for household insights, AI patterns, and TypeScript types.

## Completed Tasks

| Task | Name | Commit | Key Files |
|------|------|--------|-----------|
| 1 | Create analytics_snapshots migration | 395f75c | supabase/migrations/00007_analytics_snapshots.sql |
| 2 | Update TypeScript types | 079cb57 | lib/types/database.types.ts |

## Implementation Details

### Task 1: Analytics Snapshots Migration

Created `supabase/migrations/00007_analytics_snapshots.sql` with:

**Table Structure:**
- `id`: UUID primary key
- `household_id`: Foreign key to households with CASCADE delete
- `snapshot_date`: DATE for the snapshot period
- `snapshot_type`: Enum ('daily', 'weekly', 'monthly')
- `metrics`: JSONB with completion counts, velocity, balance, streaks
- `category_breakdown`: JSONB with per-category stats
- `trends`: JSONB with velocity/balance changes
- `ai_insights`: JSONB with patterns, recommendations, burnout risk
- `created_at`: Timestamp

**Indexes:**
- `idx_analytics_household_date`: Composite index for efficient range queries
- `idx_analytics_type`: Index for filtering by snapshot type
- `idx_analytics_created_at`: Index for admin/cleanup queries

**RLS Policies:**
- SELECT for authenticated users (own household only)
- ALL operations for service_role (Edge Functions)

### Task 2: TypeScript Types

Added to `lib/types/database.types.ts`:

```typescript
// Core metrics
interface AnalyticsMetrics {
  total_completed, my_completed, partner_completed,
  total_created, completion_velocity, balance_percentage,
  streak_days, avg_completion_time_hours
}

// Category breakdown
interface CategoryBreakdownItem { completed, avg_time_hours, my_share, partner_share }
type CategoryBreakdown = Record<string, CategoryBreakdownItem>

// AI insights
interface AIPattern { type, severity, description, confidence }
interface AIRecommendation { action, reason, impact, ease }
interface AIInsights { patterns, recommendations, burnout_risk, overall_health }

// Main snapshot type
interface AnalyticsSnapshot {
  id, household_id, snapshot_date, snapshot_type,
  metrics, category_breakdown, trends, ai_insights, created_at
}
```

## Deviations from Plan

None - plan executed exactly as written.

## Decisions Made

1. **Pre-computed snapshots**: Store daily/weekly/monthly aggregated metrics for fast retrieval
2. **JSONB storage**: Flexible schema for evolving metrics without migrations
3. **Service role writes**: Only Edge Functions can write analytics, not client-side
4. **AnalyticsTrends type**: Added explicit interface for trends field (not inline)

## Testing Notes

- Migration syntax validated (no SQL errors)
- TypeScript types compile without errors
- Pre-existing TypeScript errors in other files are unrelated to this change

## Next Phase Readiness

Ready for Plan 09-02 (Analytics Computation Edge Function):
- Database table exists with proper schema
- TypeScript types available for type-safe computation
- RLS policies allow service_role to insert/update

**Dependencies satisfied:**
- [ ] households table exists (Phase 1)
- [ ] tasks table exists with completion data (Phase 3)

**Blockers:** None
