---
phase: 09-insights-analytics-dashboard
plan: 02
subsystem: analytics-backend
tags: [edge-function, pg_cron, openai, ai-insights]

dependency_graph:
  requires: [09-01]
  provides: [analytics-snapshot-generation, ai-insights-generation, daily-cron-job]
  affects: [09-03, 09-04, 09-05]

tech_stack:
  added:
    - openai@4 (via esm.sh)
  patterns:
    - Edge Function for server-side computation
    - GPT-4o with JSON mode for structured AI output
    - pg_cron for scheduled background jobs
    - Graceful fallback when external services unavailable

key_files:
  created:
    - supabase/functions/generate-analytics-snapshot/index.ts
    - supabase/migrations/00008_pg_cron_analytics.sql

decisions:
  - decision: "Use GPT-4o with JSON mode for AI insights"
    rationale: "Structured output ensures consistent parsing; GPT-4o provides high quality analysis"
  - decision: "Graceful fallback for missing OPENAI_API_KEY"
    rationale: "App should work without AI features; enables local development without API key"
  - decision: "Combine regular tasks and recurring instances for metrics"
    rationale: "Completed recurring instances represent real work done; excluding them would undercount"
  - decision: "Schedule at 1am IST (19:30 UTC)"
    rationale: "Low activity period for Indian users; allows fresh data for morning briefings"

metrics:
  duration: 8 minutes
  completed: 2026-01-29
---

# Phase 09 Plan 02: Analytics Snapshot Edge Function Summary

Edge Function computes daily analytics from task data and generates AI-powered insights using GPT-4o with HOO's No-Nag principle.

## Tasks Completed

| # | Task | Commit | Key Changes |
|---|------|--------|-------------|
| 1 | Create generate-analytics-snapshot Edge Function | `51baaa5` | index.ts with metrics computation, AI insights |
| 2 | Create pg_cron job for daily analytics | `0e1e133` | 00008_pg_cron_analytics.sql |

## Implementation Details

### Edge Function Architecture

The `generate-analytics-snapshot` Edge Function:

1. **Metrics Computation** (`computeMetrics` function):
   - Calculates total/user/partner completed tasks over 30 days
   - Computes completion velocity (tasks/day)
   - Calculates balance percentage (50 = perfect balance)
   - Tracks average completion time with outlier filtering
   - Generates per-category breakdown with distribution

2. **AI Insights Generation** (`generateAIInsights` function):
   - Uses GPT-4o with JSON response format
   - Follows HOO No-Nag principle (neutral language)
   - Identifies patterns: imbalance, specialization, velocity
   - Generates actionable recommendations
   - Calculates burnout risk and overall health score
   - Falls back to computed insights if no API key

3. **Main Handler**:
   - Processes all households or specific household
   - Checks for existing snapshot to avoid duplicates
   - Upserts with conflict handling on unique constraint
   - Returns detailed processing summary

### pg_cron Configuration

```sql
-- Daily analytics at 1am IST
cron.schedule('generate-daily-analytics', '30 19 * * *', ...)

-- Monthly cleanup of old snapshots (90 day retention)
cron.schedule('cleanup-old-analytics-snapshots', '0 0 1 * *', ...)
```

### AI Prompt Design

The AI prompt embeds HOO's No-Nag principle:
- Never blames either partner
- Uses neutral, supportive language
- Frames imbalances as opportunities
- Celebrates what's working
- Focuses on systems, not individuals

## Technical Decisions

### OpenAI Integration

```typescript
const openai = new OpenAI({ apiKey: openaiKey });
const response = await openai.chat.completions.create({
  model: 'gpt-4o',
  response_format: { type: 'json_object' },
  // ...
});
```

Using JSON mode ensures structured output that matches our TypeScript types.

### Fallback Strategy

When OPENAI_API_KEY is not set:
- Log warning but continue processing
- Calculate basic patterns from metrics (imbalance detection)
- Compute burnout risk from balance percentage
- Return reasonable defaults for health score

### Task Filtering for Metrics

```typescript
// Regular tasks (non-recurring)
.is('parent_task_id', null)
.or('is_recurring.eq.false,is_recurring.is.null')

// Plus completed recurring instances
.eq('status', 'completed')
.not('parent_task_id', 'is', null)
```

This ensures recurring task templates don't skew metrics while completed instances count toward work done.

## Deviations from Plan

None - plan executed exactly as written.

## Files Changed

| File | Change |
|------|--------|
| `supabase/functions/generate-analytics-snapshot/index.ts` | Created (525 lines) |
| `supabase/migrations/00008_pg_cron_analytics.sql` | Created (104 lines) |

## Verification

- [x] Edge Function computes metrics from tasks table
- [x] AI insights generated with GPT-4o (or fallback if no key)
- [x] Snapshots upserted with conflict handling
- [x] pg_cron job scheduled for daily execution (19:30 UTC)
- [x] No-Nag language embedded in AI prompt

## Next Phase Readiness

Plan 09-02 provides the backend computation that Plan 09-03 (Zustand analytics store) will consume. The store can:
- Call the Edge Function manually via `trigger_analytics_generation()`
- Subscribe to analytics_snapshots table for real-time updates
- Use the TypeScript types from Plan 09-01 for type safety

No blockers for continuing to Plan 09-03.
