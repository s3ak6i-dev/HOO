# Requirements: HOO

**Defined:** January 2026
**Core Value:** Make invisible household mental load visible, shareable, and manageable

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Authentication

- [x] **AUTH-01**: User can sign up with email and password
- [x] **AUTH-02**: User can log in and stay logged in across sessions
- [x] **AUTH-03**: User can log out from any screen
- [x] **AUTH-04**: User can reset password via email link
- [x] **AUTH-05**: User session persists across app restart

### Household

- [x] **HOUSE-01**: User can create a household with name
- [x] **HOUSE-02**: User profile is created automatically on signup
- [x] **HOUSE-03**: User can update their profile (name, avatar)
- [x] **HOUSE-04**: User can view household settings

### Partner

- [x] **PARTNER-01**: User can invite partner via email
- [x] **PARTNER-02**: User can invite partner via SMS
- [x] **PARTNER-03**: User can share invite link
- [x] **PARTNER-04**: Partner can accept invitation and join household
- [x] **PARTNER-05**: Both partners are linked in the system
- [x] **PARTNER-06**: User can view partner's profile
- [x] **PARTNER-07**: Partner invitation expires after 7 days

### Tasks

- [x] **TASK-01**: User can create task with title
- [x] **TASK-02**: User can add description to task
- [x] **TASK-03**: User can set due date on task
- [x] **TASK-04**: User can set priority (low/medium/high/urgent)
- [x] **TASK-05**: User can set category (logistics/sustenance/facilities/finance)
- [x] **TASK-06**: User can assign task to self or partner
- [x] **TASK-07**: User can mark task as complete
- [x] **TASK-08**: User can edit existing task
- [x] **TASK-09**: User can delete task
- [x] **TASK-10**: User can view all tasks in a list
- [x] **TASK-11**: User can filter tasks by status (pending/completed)
- [x] **TASK-12**: User can filter tasks by assignee (me/partner/all)
- [x] **TASK-13**: Tasks sync in real-time between partners

### Voice Capture

- [x] **VOICE-01**: User can tap mic button to start recording
- [x] **VOICE-02**: User sees visual feedback while recording
- [x] **VOICE-03**: User can stop recording by tapping again
- [x] **VOICE-04**: Voice is transcribed to text (Indian English)
- [x] **VOICE-05**: Transcribed text is parsed into task fields by AI
- [x] **VOICE-06**: User sees parsed task preview before saving
- [x] **VOICE-07**: User can edit parsed fields before saving
- [x] **VOICE-08**: User can save parsed task with one tap

### Dashboard

- [x] **DASH-01**: User sees today's tasks on home screen
- [x] **DASH-02**: User sees partner's tasks summary
- [x] **DASH-03**: User can quick-add task from home screen
- [x] **DASH-04**: User sees home status indicator (calm/busy/hectic)
- [x] **DASH-05**: Dashboard updates in real-time

### Notifications

- [x] **NOTIF-01**: User receives push notification for task reminders
- [x] **NOTIF-02**: User receives notification when partner completes task
- [x] **NOTIF-03**: User receives notification when assigned a task
- [x] **NOTIF-04**: User can configure notification preferences
- [x] **NOTIF-05**: All reminders come from system, not partner (No-Nag)

### Briefings

- [x] **BRIEF-01**: User receives morning briefing notification
- [x] **BRIEF-02**: Morning briefing shows today's priorities
- [x] **BRIEF-03**: Morning briefing shows partner's tasks
- [x] **BRIEF-04**: User receives evening handoff notification
- [x] **BRIEF-05**: Evening handoff shows what partner accomplished
- [x] **BRIEF-06**: Briefing times are configurable

### Load Balance

- [x] **LOAD-01**: User sees task distribution visualization (you vs partner)
- [x] **LOAD-02**: Dashboard shows balance meter
- [x] **LOAD-03**: User can view weekly summary
- [x] **LOAD-04**: Weekly summary shows tasks completed by each partner

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Calendar Integration

- **CAL-01**: User can connect Google Calendar
- **CAL-02**: User can connect Outlook Calendar
- **CAL-03**: Events sync from external calendars
- **CAL-04**: Calendar shows tasks and events together
- **CAL-05**: User can create events in app

### Advanced Voice

- **VOICE-10**: User can speak in Hindi
- **VOICE-11**: User can speak in Hinglish (mixed)
- **VOICE-12**: Voice command to complete task

### Power Hour

- **POWER-01**: User can start Power Hour session
- **POWER-02**: Power Hour queues tasks by time available
- **POWER-03**: Power Hour shows timer and current task
- **POWER-04**: User can share Power Hour results with partner

### Wind-Down Mode

- **WIND-01**: User can activate wind-down mode
- **WIND-02**: Wind-down hides non-urgent tasks
- **WIND-03**: Wind-down silences notifications
- **WIND-04**: Both partners in wind-down shows "Home Resting"

### Recurring Tasks

- [x] **RECUR-01**: User can set daily recurring pattern
- [x] **RECUR-02**: User can set weekly recurring pattern
- [x] **RECUR-03**: User can set monthly recurring pattern
- [x] **RECUR-04**: Recurring tasks auto-create on schedule

### Advanced Features

- **ADV-01**: Email forwarding to capture tasks
- **ADV-02**: Receipt scanning (OCR)
- **ADV-03**: Geofenced task reminders
- **ADV-04**: Bank sync for expense tracking
- **ADV-05**: Predictive task suggestions

## Out of Scope

Explicitly excluded. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| Multi-child profiles | Complexity, focus on couple first |
| Bill pay integration | Regulatory complexity |
| Smart home integration | Nice to have, not core value |
| Multi-household support | Edge case, adds complexity |
| Social sharing | Private family data |
| Gamification/points | Adult app, not kid chores |
| Public profiles | Privacy-first |
| Web app (v1) | Mobile-first, web later |
| Apple Watch (v1) | Post-MVP enhancement |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| AUTH-01 | Phase 1 | ✓ Complete |
| AUTH-02 | Phase 1 | ✓ Complete |
| AUTH-03 | Phase 1 | ✓ Complete |
| AUTH-04 | Phase 1 | ✓ Complete |
| AUTH-05 | Phase 1 | ✓ Complete |
| HOUSE-01 | Phase 1 | ✓ Complete |
| HOUSE-02 | Phase 1 | ✓ Complete |
| HOUSE-03 | Phase 1 | ✓ Complete |
| HOUSE-04 | Phase 1 | ✓ Complete |
| TASK-01 | Phase 2 | ✓ Complete |
| TASK-02 | Phase 2 | ✓ Complete |
| TASK-03 | Phase 2 | ✓ Complete |
| TASK-04 | Phase 2 | ✓ Complete |
| TASK-05 | Phase 2 | ✓ Complete |
| TASK-06 | Phase 2 | ✓ Complete |
| TASK-07 | Phase 2 | ✓ Complete |
| TASK-08 | Phase 2 | ✓ Complete |
| TASK-09 | Phase 2 | ✓ Complete |
| TASK-10 | Phase 2 | ✓ Complete |
| TASK-11 | Phase 2 | ✓ Complete |
| TASK-12 | Phase 2 | ✓ Complete |
| TASK-13 | Phase 4 | ✓ Complete |
| VOICE-01 | Phase 3 | ✓ Complete |
| VOICE-02 | Phase 3 | ✓ Complete |
| VOICE-03 | Phase 3 | ✓ Complete |
| VOICE-04 | Phase 3 | ✓ Complete |
| VOICE-05 | Phase 3 | ✓ Complete |
| VOICE-06 | Phase 3 | ✓ Complete |
| VOICE-07 | Phase 3 | ✓ Complete |
| VOICE-08 | Phase 3 | ✓ Complete |
| PARTNER-01 | Phase 4 | ✓ Complete |
| PARTNER-02 | Phase 4 | ✓ Complete |
| PARTNER-03 | Phase 4 | ✓ Complete |
| PARTNER-04 | Phase 4 | ✓ Complete |
| PARTNER-05 | Phase 4 | ✓ Complete |
| PARTNER-06 | Phase 4 | ✓ Complete |
| PARTNER-07 | Phase 4 | ✓ Complete |
| DASH-01 | Phase 5 | ✓ Complete |
| DASH-02 | Phase 5 | ✓ Complete |
| DASH-03 | Phase 5 | ✓ Complete |
| DASH-04 | Phase 5 | ✓ Complete |
| DASH-05 | Phase 5 | ✓ Complete |
| NOTIF-01 | Phase 6 | ✓ Complete |
| NOTIF-02 | Phase 6 | ✓ Complete |
| NOTIF-03 | Phase 6 | ✓ Complete |
| NOTIF-04 | Phase 6 | ✓ Complete |
| NOTIF-05 | Phase 6 | ✓ Complete |
| BRIEF-01 | Phase 6 | ✓ Complete |
| BRIEF-02 | Phase 6 | ✓ Complete |
| BRIEF-03 | Phase 6 | ✓ Complete |
| BRIEF-04 | Phase 6 | ✓ Complete |
| BRIEF-05 | Phase 6 | ✓ Complete |
| BRIEF-06 | Phase 6 | ✓ Complete |
| LOAD-01 | Phase 7 | ✓ Complete |
| LOAD-02 | Phase 7 | ✓ Complete |
| LOAD-03 | Phase 7 | ✓ Complete |
| LOAD-04 | Phase 7 | ✓ Complete |
| RECUR-01 | Phase 8 | ✓ Complete |
| RECUR-02 | Phase 8 | ✓ Complete |
| RECUR-03 | Phase 8 | ✓ Complete |
| RECUR-04 | Phase 8 | ✓ Complete |

**Coverage:**
- v1 requirements: 54 total (Phases 1-7)
- v2 requirements: 4 total (Phase 8)
- Mapped to phases: 58
- Unmapped: 0 ✓
- **Completed: 58 (100%)**

---
*Requirements defined: January 2025*
*Last updated: January 28, 2026 - All v1 + Phase 8 requirements completed*
