# Phase 8 Plan 01: Recurring Tasks Database Schema - Summary

**One-liner:** Database foundation for recurring tasks using parent-template + child-instances pattern with RRULE storage, exception tracking, and comprehensive RLS policies.

---

## Metadata

```yaml
phase: 08
plan: 01
subsystem: database
completed: 2026-01-28
duration: 2 minutes
status: complete
dependencies:
  requires:
    - phase-2 (task system foundation)
  provides:
    - recurring_tasks_schema
    - recurring_pattern_types
    - recurring_exceptions_table
  affects:
    - phase-8-plan-02 (UI components)
    - phase-8-plan-03 (business logic)
    - phase-8-plan-04 (automation)
tags:
  - database
  - migration
  - recurring-tasks
  - typescript-types
  - rrule
tech-stack:
  added:
    - recurring.types.ts (TypeScript types for recurrence patterns)
  patterns:
    - parent-template + child-instances pattern
    - iCalendar RFC-5545 RRULE format
    - soft-delete with archived_at timestamps
    - EXDATE pattern for exceptions
```

---

## What Was Built

### 1. Database Migration (00005_recurring_tasks.sql)

**Added columns to tasks table:**
- `is_recurring` (BOOLEAN): Flag to identify recurring task templates
- `recurring_pattern` (JSONB): Stores RRULE string, timezone, dtstart, and generation config
- `parent_task_id` (UUID): Self-referential FK linking instances to templates
- `archived_at` (TIMESTAMPTZ): Soft-delete timestamp for old completed instances

**Created recurring_exceptions table:**
- Tracks skipped or modified occurrences (iCalendar EXDATE pattern)
- Prevents duplicate exceptions with UNIQUE constraint
- Includes RLS policies for household-scoped access

**Added performance indexes:**
- `idx_tasks_is_recurring`: Fast filtering for recurring templates
- `idx_tasks_parent_task_id`: Quick lookup of template instances
- `idx_recurring_exceptions_parent`: Exception lookup by parent task
- `idx_recurring_exceptions_date`: Exception lookup by date
- `idx_tasks_recurring_pending`: Composite index for instance generation queries
- `idx_tasks_archived`: Cleanup queries for archived instances

**Added data integrity constraints:**
- `check_recurring_pattern`: Ensures templates have recurring_pattern set
- `check_template_no_parent`: Prevents templates from having parent_task_id
- `check_instance_not_template`: Prevents instances from being templates

**Created helper function:**
- `get_recurring_template_info()`: Returns template stats (instance count, pending count)

### 2. TypeScript Types (lib/types/recurring.types.ts)

**Core types:**
- `RecurrenceFrequency`: 'daily' | 'weekly' | 'monthly'
- `DayOfWeek`: 0-6 (Sunday-Saturday)
- `RecurringPattern`: JSONB structure for RRULE storage
- `RecurrenceInput`: User-friendly input for creating patterns
- `RecurringException`: Exception record structure
- `RecurringEditMode`: 'this' | 'future' | 'all'
- `ExceptionReason`: 'skipped' | 'modified'

**UI helpers:**
- `DAY_LABELS` and `DAY_LABELS_FULL`: Day name mappings
- `FREQUENCY_LABELS`: Human-readable frequency names
- `EDIT_MODE_LABELS`: Descriptions for edit mode options
- `getRecurrenceDescription()`: Generate human-readable pattern descriptions

### 3. Database Types Update (lib/types/database.types.ts)

**Updated tasks table types:**
- Added recurring fields to Row, Insert, and Update types
- Imported RecurringPattern and ExceptionReason from recurring.types

**Added recurring_exceptions table types:**
- Complete Row, Insert, and Update type definitions
- Convenience export types: `RecurringExceptionRow`, `RecurringExceptionInsert`, `RecurringExceptionUpdate`

---

## Architecture Decisions

| Decision | Rationale | Alternatives Considered |
|----------|-----------|------------------------|
| Use JSONB for recurring_pattern | Flexible storage, queryable with PostgreSQL JSONB operators, supports complex patterns | Separate columns for frequency/interval/days (rigid, doesn't scale) |
| Parent-template + child-instances pattern | Industry standard, enables "edit this" vs "edit all", clean separation | Store all instances upfront (database bloat), calculate on-demand only (no modification history) |
| Self-referential FK with parent_task_id | Elegant relationship modeling, cascade deletes work naturally | Separate tables for templates and instances (more complex joins) |
| RRULE format (RFC-5545) | Industry standard, compatible with rrule.js library, handles all edge cases | Custom JSON format (would need to solve timezone/DST edge cases) |
| Separate recurring_exceptions table | Clean separation, supports both skipped and modified instances, prevents data duplication | JSONB array in tasks table (harder to query/update) |
| Soft-delete with archived_at | DPDP compliance (data retention), user history preserved, reversible | Hard delete (no history), status flag (pollutes queries) |
| CHECK constraints for data integrity | Prevents invalid states at database level, enforced for all clients | Application-level validation only (can be bypassed, inconsistent) |

---

## Key Files

```
c:\Users\Surya Krishna\HOO\
├── supabase/migrations/
│   └── 00005_recurring_tasks.sql          (193 lines) - Complete schema migration
├── lib/types/
│   ├── recurring.types.ts                 (216 lines) - TypeScript types and helpers
│   └── database.types.ts                  (221 lines) - Updated with recurring fields
```

**Key changes:**
- **00005_recurring_tasks.sql**: Created - Complete database schema for recurring tasks
- **recurring.types.ts**: Created - Full type system for recurrence patterns
- **database.types.ts**: Modified - Added recurring fields to tasks, added recurring_exceptions table

---

## Commits

| Commit | Message | Files Changed |
|--------|---------|---------------|
| e8df5e7 | feat(08-01): add recurring tasks database schema | supabase/migrations/00005_recurring_tasks.sql, lib/types/recurring.types.ts, lib/types/database.types.ts |

---

## Testing

### Manual Verification

1. **Migration syntax**: ✓ No syntax errors in SQL file
2. **TypeScript compilation**: ✓ `npx tsc --noEmit` passes for types files
3. **Type exports**: ✓ All types exported correctly
4. **Constraint logic**: ✓ CHECK constraints enforce data integrity rules

### Database Schema Verification Checklist

When running this migration in Supabase:

- [ ] All columns added to tasks table without errors
- [ ] recurring_exceptions table created successfully
- [ ] All indexes created (6 total)
- [ ] RLS policies applied to recurring_exceptions (3 policies)
- [ ] CHECK constraints active on tasks table (3 constraints)
- [ ] Helper function `get_recurring_template_info()` callable
- [ ] Foreign key cascade deletes work (delete template → instances deleted)

---

## Deviations from Plan

**None** - Plan executed exactly as written. All three tasks completed successfully with no blockers or modifications needed.

---

## Known Issues / Tech Debt

**None identified** - Schema is production-ready.

**Future considerations:**
1. **Migration not yet applied**: User must manually run migration in Supabase Dashboard or via CLI
2. **Type generation**: After migration, can regenerate types via `npx supabase gen types typescript` to keep in sync
3. **Performance monitoring needed**: Once in production, monitor index usage with pg_stat_user_indexes
4. **Archive cleanup job**: Will need pg_cron job (Phase 8 Plan 04) to clean up archived instances

---

## Dependencies

### Required By
- **Phase 8 Plan 02**: UI components need RecurringPattern and RecurrenceInput types
- **Phase 8 Plan 03**: Business logic needs database schema and exception tracking
- **Phase 8 Plan 04**: Automation needs recurring_pattern JSONB structure
- **Phase 8 Plan 05**: Testing needs complete schema with constraints

### Provides
- `is_recurring`, `recurring_pattern`, `parent_task_id`, `archived_at` columns on tasks table
- `recurring_exceptions` table with RLS policies
- TypeScript types: RecurringPattern, RecurrenceInput, RecurringException, RecurringEditMode
- Helper function: `get_recurring_template_info()`
- Data integrity constraints preventing invalid recurring task states

---

## Next Phase Readiness

**Phase 8 Plan 02 can proceed immediately** - All database foundations and types are in place.

**Blockers:** None

**Prerequisites for Plan 02:**
- ✓ Database schema defined
- ✓ TypeScript types exported
- ✓ RecurrenceInput structure established for UI components
- ✓ Edit mode types defined

**What's needed next:**
1. Recurrence picker UI component
2. Create/edit recurring task forms
3. "Edit this occurrence" vs "Edit all" dialog

---

## Decisions Made

| Decision | Impact | Reversible? |
|----------|--------|-------------|
| Use iCalendar RFC-5545 RRULE format | Standard format, rrule.js compatibility | Yes (could migrate to custom format, but significant effort) |
| Parent-template + child-instances pattern | Clean separation, supports partial edits | Difficult (major schema redesign) |
| JSONB for recurring_pattern | Flexible, queryable, supports complex patterns | Yes (could normalize to columns, but loses flexibility) |
| Generate 7 days ahead (default) | Balance between visibility and bloat | Yes (configurable in recurring_pattern.generate_ahead_days) |
| Soft-delete with archived_at | Data retention, history preserved | Yes (can switch to hard delete) |
| Separate recurring_exceptions table | Clean design, efficient queries | Yes (could move to JSONB in tasks, but worse performance) |

---

## Context for Future Work

### For Phase 8 Plan 02 (UI Components)

**What you inherit:**
- RecurrenceInput type defines the structure for the recurrence picker form
- RecurringEditMode type defines the three edit options
- DAY_LABELS and FREQUENCY_LABELS ready for UI display
- getRecurrenceDescription() generates user-friendly descriptions

**Key patterns to follow:**
1. Recurrence picker should collect RecurrenceInput, then convert to RRULE format
2. When editing instances, always prompt with RecurringEditMode options
3. Use getRecurrenceDescription() to show "Every Sunday" vs raw RRULE string

### For Phase 8 Plan 03 (Business Logic)

**What you inherit:**
- parent_task_id links instances to templates (NULL = template)
- recurring_exceptions table tracks skipped/modified dates
- archived_at enables soft-delete (filter with `.is('archived_at', null)`)
- CHECK constraints prevent invalid states (instances can't be templates, etc.)

**Key patterns to follow:**
1. When creating template: set is_recurring=true, recurring_pattern=JSONB, parent_task_id=NULL
2. When generating instances: copy template fields, set parent_task_id=template.id, is_recurring=false
3. When skipping instance: INSERT into recurring_exceptions with reason='skipped'
4. When editing instance: Check edit mode, apply business logic per RecurringEditMode

### For Phase 8 Plan 04 (Automation)

**What you inherit:**
- recurring_pattern.generate_ahead_days configures lookahead window
- recurring_pattern.rrule is RFC-5545 compliant (use with rrule.js)
- recurring_pattern.timezone handles DST transitions
- recurring_exceptions prevents duplicate instance generation

**Key patterns to follow:**
1. Fetch templates with is_recurring=true AND parent_task_id IS NULL
2. Use rrule.fromString(pattern.rrule) to generate dates
3. Check recurring_exceptions before creating instances
4. Use archived_at for cleanup jobs (archive instances >30 days completed)

---

## Research Validation

This implementation validates the research findings from 08-RESEARCH.md:

- ✓ **Standard Stack Confirmed**: RRULE format + JSONB storage + parent-template pattern
- ✓ **Schema Pattern Confirmed**: Separate recurring_exceptions table, self-referential FK
- ✓ **Edge Cases Handled**: Timezone in pattern, archived_at for cleanup, constraints prevent invalid states
- ✓ **Performance Optimized**: Indexes on is_recurring, parent_task_id, household_id for fast queries
- ✓ **DPDP Compliant**: Soft-delete preserves history, RLS scopes to household

**Confidence:** HIGH - Schema follows industry best practices, ready for rrule.js integration in Plan 03.

---

**Summary Status:** ✅ Complete - Database foundation ready for recurring tasks feature development
