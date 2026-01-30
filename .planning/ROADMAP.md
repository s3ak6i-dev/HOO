# HOO Roadmap

**Milestone:** v1.0 MVP (Complete) → v2.0 Post-MVP
**Phases:** 9
**Requirements:** 63 (54 v1 + 4 v2 Phase 8 + 5 v2 Phase 9)

## Progress Overview

| Phase | Name | Status | Requirements | Progress |
|-------|------|--------|--------------|----------|
| 1 | Foundation & Auth | ✓ Complete | AUTH-01 to AUTH-05, HOUSE-01 to HOUSE-04 | 100% |
| 2 | Core Task System | ✓ Complete | TASK-01 to TASK-12 | 100% |
| 3 | Voice Capture & AI | ✓ Complete | VOICE-01 to VOICE-08 | 100% |
| 4 | Partner System | ✓ Complete | PARTNER-01 to PARTNER-07, TASK-13 | 100% |
| 5 | Dashboard & Views | ✓ Complete | DASH-01 to DASH-05 | 100% |
| 6 | Notifications & Briefings | ✓ Complete | NOTIF-01 to NOTIF-05, BRIEF-01 to BRIEF-06 | 100% |
| 7 | Load Balance & Polish | ✓ Complete | LOAD-01 to LOAD-04 | 100% |
| 8 | Recurring Tasks & Automation | ✓ Complete | RECUR-01 to RECUR-04 | 100% |
| 9 | Insights & Analytics Dashboard | ✓ Complete | INSIGHT-01 to INSIGHT-05 | 100% |

**Total Progress:** 63/63 requirements (100%)

---

## Phase 1: Foundation & Auth

**Goal:** Project setup, authentication, and household creation working end-to-end.

**Plans:** 5 plans in 3 waves

Plans:
- [x] 01-01-PLAN.md — Project setup, dependencies, Supabase client (Wave 1)
- [x] 01-02-PLAN.md — Database schema, RLS policies, triggers (Wave 1)
- [x] 01-03-PLAN.md — Auth store, navigation shell, protected routes (Wave 2)
- [x] 01-04-PLAN.md — Auth screens: sign-in, sign-up, password reset (Wave 3)
- [x] 01-05-PLAN.md — Household creation, profile editing, settings (Wave 3)

**Requirements:**
- ✓ AUTH-01: User can sign up with email and password
- ✓ AUTH-02: User can log in and stay logged in across sessions
- ✓ AUTH-03: User can log out from any screen
- ✓ AUTH-04: User can reset password via email link
- ✓ AUTH-05: User session persists across app restart
- ✓ HOUSE-01: User can create a household with name
- ✓ HOUSE-02: User profile is created automatically on signup
- ✓ HOUSE-03: User can update their profile (name, avatar)
- ✓ HOUSE-04: User can view household settings

**Success Criteria:**
✓ 1. User can complete signup → login → logout cycle
✓ 2. User stays logged in after closing and reopening app
✓ 3. User can reset password and log in with new password
✓ 4. Household is created with user as owner
✓ 5. Profile displays user's name and avatar

---

## Phase 2: Core Task System

**Goal:** Complete task CRUD with assignment, filtering, and list views.

**Requirements:**
- ✓ TASK-01: User can create task with title
- ✓ TASK-02: User can add description to task
- ✓ TASK-03: User can set due date on task
- ✓ TASK-04: User can set priority (low/medium/high/urgent)
- ✓ TASK-05: User can set category (logistics/sustenance/facilities/finance)
- ✓ TASK-06: User can assign task to self or partner
- ✓ TASK-07: User can mark task as complete
- ✓ TASK-08: User can edit existing task
- ✓ TASK-09: User can delete task
- ✓ TASK-10: User can view all tasks in a list
- ✓ TASK-11: User can filter tasks by status (pending/completed)
- ✓ TASK-12: User can filter tasks by assignee (me/partner/all)

**Success Criteria:**
✓ 1. User can create task with all fields
✓ 2. Task appears in list immediately
✓ 3. User can complete task with swipe or tap
✓ 4. Filters correctly show/hide tasks
✓ 5. Edit and delete work correctly

**Estimated Plans:** 4-5

---

## Phase 3: Voice Capture & AI

**Goal:** Voice-first task capture with AI parsing working end-to-end.

**Requirements:**
- ✓ VOICE-01: User can tap mic button to start recording
- ✓ VOICE-02: User sees visual feedback while recording
- ✓ VOICE-03: User can stop recording by tapping again
- ✓ VOICE-04: Voice is transcribed to text (Indian English)
- ✓ VOICE-05: Transcribed text is parsed into task fields by AI
- ✓ VOICE-06: User sees parsed task preview before saving
- ✓ VOICE-07: User can edit parsed fields before saving
- ✓ VOICE-08: User can save parsed task with one tap

**Success Criteria:**
✓ 1. Mic button appears on dashboard and task list
✓ 2. Recording shows visual indicator (animated)
✓ 3. Transcription completes in <5 seconds
✓ 4. AI correctly extracts title, due date, priority
✓ 5. User can confirm and save in one tap

**Estimated Plans:** 3-4

---

## Phase 4: Partner System

**Goal:** Partner invitation, linking, and real-time task sync.

**Requirements:**
- ✓ PARTNER-01: User can invite partner via email
- ✓ PARTNER-02: User can invite partner via SMS
- ✓ PARTNER-03: User can share invite link
- ✓ PARTNER-04: Partner can accept invitation and join household
- ✓ PARTNER-05: Both partners are linked in the system
- ✓ PARTNER-06: User can view partner's profile
- ✓ PARTNER-07: Partner invitation expires after 7 days
- ✓ TASK-13: Tasks sync in real-time between partners

**Success Criteria:**
✓ 1. Invite sent via email/SMS/link
✓ 2. Partner clicks link and completes signup
✓ 3. Both users see same household
✓ 4. Tasks created by one appear for other in <2 seconds
✓ 5. Partner profile shows name and avatar

**Estimated Plans:** 3-4

---

## Phase 5: Dashboard & Views

**Goal:** Main dashboard with today view, quick actions, and partner status.

**Requirements:**
- ✓ DASH-01: User sees today's tasks on home screen
- ✓ DASH-02: User sees partner's tasks summary
- ✓ DASH-03: User can quick-add task from home screen
- ✓ DASH-04: User sees home status indicator (calm/busy/hectic)
- ✓ DASH-05: Dashboard updates in real-time

**Success Criteria:**
✓ 1. Dashboard loads in <2 seconds
✓ 2. Today's tasks sorted by priority/due time
✓ 3. Partner section shows their task count
✓ 4. Quick add opens voice or text input
✓ 5. Status indicator reflects task load

**Estimated Plans:** 2-3

---

## Phase 6: Notifications & Briefings

**Goal:** Push notifications, reminders, and daily briefings.

**Requirements:**
- ✓ NOTIF-01: User receives push notification for task reminders
- ✓ NOTIF-02: User receives notification when partner completes task
- ✓ NOTIF-03: User receives notification when assigned a task
- ✓ NOTIF-04: User can configure notification preferences
- ✓ NOTIF-05: All reminders come from system, not partner (No-Nag)
- ✓ BRIEF-01: User receives morning briefing notification
- ✓ BRIEF-02: Morning briefing shows today's priorities
- ✓ BRIEF-03: Morning briefing shows partner's tasks
- ✓ BRIEF-04: User receives evening handoff notification
- ✓ BRIEF-05: Evening handoff shows what partner accomplished
- ✓ BRIEF-06: Briefing times are configurable

**Success Criteria:**
✓ 1. Push notifications delivered reliably
✓ 2. Reminder notifications arrive before due time
✓ 3. Morning briefing summarizes the day ahead
✓ 4. Evening handoff shows partner's accomplishments
✓ 5. User can adjust notification times in settings

**Estimated Plans:** 3-4

---

## Phase 7: Load Balance & Polish

**Goal:** Load balance visualization, weekly reports, and final polish.

**Requirements:**
- ✓ LOAD-01: User sees task distribution visualization (you vs partner)
- ✓ LOAD-02: Dashboard shows balance meter
- ✓ LOAD-03: User can view weekly summary
- ✓ LOAD-04: Weekly summary shows tasks completed by each partner

**Success Criteria:**
✓ 1. Balance meter shows accurate distribution
✓ 2. Weekly report accessible from dashboard
✓ 3. Report shows breakdown by partner
✓ 4. UI polish complete (animations, loading states)
✓ 5. No critical bugs

**Estimated Plans:** 2-3

---

## Phase 8: Recurring Tasks & Automation

**Goal:** Implement recurring task patterns (daily, weekly, monthly) with automatic instance generation, skip/bulk actions, and recurrence editing.

**Depends on:** Phase 2 (Core Task System)
**Plans:** 5 plans in 3 waves

Plans:
- [x] 08-01-PLAN.md — Database schema: recurring columns, exceptions table, RLS (Wave 1)
- [x] 08-02-PLAN.md — Rrule utilities and recurring store for pattern management (Wave 1)
- [x] 08-03-PLAN.md — RecurrencePicker UI component, task form integration (Wave 2)
- [x] 08-04-PLAN.md — Edge Function for instance generation, pg_cron setup (Wave 2)
- [x] 08-05-PLAN.md — Edit/skip recurring instances, edit mode modal (Wave 3)

**Requirements:**
- ✓ RECUR-01: User can set daily recurring pattern
- ✓ RECUR-02: User can set weekly recurring pattern
- ✓ RECUR-03: User can set monthly recurring pattern
- ✓ RECUR-04: Recurring tasks auto-create on schedule

**Success Criteria:**
✓ 1. User can create recurring tasks with daily/weekly/monthly patterns
✓ 2. Instances auto-generate 7 days ahead via scheduled job
✓ 3. User can skip single occurrences
✓ 4. User can edit "this instance" vs "all future instances"
✓ 5. Timezone handling works correctly across DST transitions

**Research:** ✅ Complete (.planning/phases/08-recurring-tasks/08-RESEARCH.md)
**Verification:** ✅ Passed (5/5 must-haves verified)

---

## Phase 9: Insights & Analytics Dashboard

**Goal:** AI-powered analytics dashboard with pre-computed snapshots, trend charts, and actionable recommendations.

**Depends on:** Phase 8 (Recurring Tasks)
**Plans:** 5 plans in 3 waves

Plans:
- [x] 09-01-PLAN.md — Analytics snapshots database schema, TypeScript types (Wave 1)
- [x] 09-02-PLAN.md — Edge Function for analytics computation, pg_cron job (Wave 1)
- [x] 09-03-PLAN.md — Insights store, Victory Native trend charts (Wave 2)
- [x] 09-04-PLAN.md — InsightCard, BurnoutRiskCard, RecommendationCard components (Wave 2)
- [x] 09-05-PLAN.md — Main Insights screen with progressive disclosure (Wave 3)

**Requirements:**
- ✓ INSIGHT-01: Pre-computed daily analytics snapshots per household
- ✓ INSIGHT-02: AI-generated insights with patterns and recommendations
- ✓ INSIGHT-03: Balance trend visualization over 30 days
- ✓ INSIGHT-04: Category breakdown with per-category trends
- ✓ INSIGHT-05: Burnout risk indicator with supportive messaging (No-Nag)

**Success Criteria:**
✓ 1. Analytics snapshots generated daily via pg_cron
✓ 2. AI insights show patterns with severity and confidence
✓ 3. Burnout risk card uses neutral, supportive language
✓ 4. Victory Native charts render at 60fps on mobile
✓ 5. Progressive disclosure keeps dashboard scannable

**Research:** ✅ Complete (.planning/phases/09-insights-analytics-dashboard/09-RESEARCH.md)
**Verification:** ✅ Passed (9/9 must-haves verified)

---

## Phase Dependencies

```
Phase 1: Foundation ─────────────────────────────────┐
    │                                                │
    ▼                                                │
Phase 2: Tasks ──────────────────────────────────────┤
    │                                                │
    ├───────────────┐                                │
    ▼               ▼                                │
Phase 3: Voice   Phase 4: Partner ───────────────────┤
    │               │                                │
    └───────┬───────┘                                │
            ▼                                        │
    Phase 5: Dashboard ──────────────────────────────┤
            │                                        │
            ▼                                        │
    Phase 6: Notifications ──────────────────────────┤
            │                                        │
            ▼                                        │
    Phase 7: Load Balance & Polish ──────────────────┘
```

---

## Milestone Completion Criteria

**MVP is complete when:**
- [x] All 54 v1 requirements implemented
- [x] All v1 phases verified (Phases 1-7)
- [x] All 58 total requirements implemented (v1 + Phase 8)
- [x] Phase 8 verified (Recurring Tasks)
- [ ] No P0 bugs (to be tested)
- [ ] Beta tested with 5-10 households (pending launch)
- [ ] App Store / Play Store ready (pending deployment)

---

*Roadmap created: January 2026*
*Last updated: January 30, 2026 (Phase 9 complete - all 63 requirements implemented, v2.0 Post-MVP milestone complete)*
