# Requirements: HOO

**Defined:** January 2025
**Core Value:** Make invisible household mental load visible, shareable, and manageable

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Authentication

- [ ] **AUTH-01**: User can sign up with email and password
- [ ] **AUTH-02**: User can log in and stay logged in across sessions
- [ ] **AUTH-03**: User can log out from any screen
- [ ] **AUTH-04**: User can reset password via email link
- [ ] **AUTH-05**: User session persists across app restart

### Household

- [ ] **HOUSE-01**: User can create a household with name
- [ ] **HOUSE-02**: User profile is created automatically on signup
- [ ] **HOUSE-03**: User can update their profile (name, avatar)
- [ ] **HOUSE-04**: User can view household settings

### Partner

- [ ] **PARTNER-01**: User can invite partner via email
- [ ] **PARTNER-02**: User can invite partner via SMS
- [ ] **PARTNER-03**: User can share invite link
- [ ] **PARTNER-04**: Partner can accept invitation and join household
- [ ] **PARTNER-05**: Both partners are linked in the system
- [ ] **PARTNER-06**: User can view partner's profile
- [ ] **PARTNER-07**: Partner invitation expires after 7 days

### Tasks

- [ ] **TASK-01**: User can create task with title
- [ ] **TASK-02**: User can add description to task
- [ ] **TASK-03**: User can set due date on task
- [ ] **TASK-04**: User can set priority (low/medium/high/urgent)
- [ ] **TASK-05**: User can set category (logistics/sustenance/facilities/finance)
- [ ] **TASK-06**: User can assign task to self or partner
- [ ] **TASK-07**: User can mark task as complete
- [ ] **TASK-08**: User can edit existing task
- [ ] **TASK-09**: User can delete task
- [ ] **TASK-10**: User can view all tasks in a list
- [ ] **TASK-11**: User can filter tasks by status (pending/completed)
- [ ] **TASK-12**: User can filter tasks by assignee (me/partner/all)
- [ ] **TASK-13**: Tasks sync in real-time between partners

### Voice Capture

- [ ] **VOICE-01**: User can tap mic button to start recording
- [ ] **VOICE-02**: User sees visual feedback while recording
- [ ] **VOICE-03**: User can stop recording by tapping again
- [ ] **VOICE-04**: Voice is transcribed to text (Indian English)
- [ ] **VOICE-05**: Transcribed text is parsed into task fields by AI
- [ ] **VOICE-06**: User sees parsed task preview before saving
- [ ] **VOICE-07**: User can edit parsed fields before saving
- [ ] **VOICE-08**: User can save parsed task with one tap

### Dashboard

- [ ] **DASH-01**: User sees today's tasks on home screen
- [ ] **DASH-02**: User sees partner's tasks summary
- [ ] **DASH-03**: User can quick-add task from home screen
- [ ] **DASH-04**: User sees home status indicator (calm/busy/hectic)
- [ ] **DASH-05**: Dashboard updates in real-time

### Notifications

- [ ] **NOTIF-01**: User receives push notification for task reminders
- [ ] **NOTIF-02**: User receives notification when partner completes task
- [ ] **NOTIF-03**: User receives notification when assigned a task
- [ ] **NOTIF-04**: User can configure notification preferences
- [ ] **NOTIF-05**: All reminders come from system, not partner (No-Nag)

### Briefings

- [ ] **BRIEF-01**: User receives morning briefing notification
- [ ] **BRIEF-02**: Morning briefing shows today's priorities
- [ ] **BRIEF-03**: Morning briefing shows partner's tasks
- [ ] **BRIEF-04**: User receives evening handoff notification
- [ ] **BRIEF-05**: Evening handoff shows what partner accomplished
- [ ] **BRIEF-06**: Briefing times are configurable

### Load Balance

- [ ] **LOAD-01**: User sees task distribution visualization (you vs partner)
- [ ] **LOAD-02**: Dashboard shows balance meter
- [ ] **LOAD-03**: User can view weekly summary
- [ ] **LOAD-04**: Weekly summary shows tasks completed by each partner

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

- **RECUR-01**: User can set daily recurring pattern
- **RECUR-02**: User can set weekly recurring pattern
- **RECUR-03**: User can set monthly recurring pattern
- **RECUR-04**: Recurring tasks auto-create on schedule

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
| AUTH-01 | Phase 1 | Pending |
| AUTH-02 | Phase 1 | Pending |
| AUTH-03 | Phase 1 | Pending |
| AUTH-04 | Phase 1 | Pending |
| AUTH-05 | Phase 1 | Pending |
| HOUSE-01 | Phase 1 | Pending |
| HOUSE-02 | Phase 1 | Pending |
| HOUSE-03 | Phase 1 | Pending |
| HOUSE-04 | Phase 1 | Pending |
| TASK-01 | Phase 2 | Pending |
| TASK-02 | Phase 2 | Pending |
| TASK-03 | Phase 2 | Pending |
| TASK-04 | Phase 2 | Pending |
| TASK-05 | Phase 2 | Pending |
| TASK-06 | Phase 2 | Pending |
| TASK-07 | Phase 2 | Pending |
| TASK-08 | Phase 2 | Pending |
| TASK-09 | Phase 2 | Pending |
| TASK-10 | Phase 2 | Pending |
| TASK-11 | Phase 2 | Pending |
| TASK-12 | Phase 2 | Pending |
| TASK-13 | Phase 4 | Pending |
| VOICE-01 | Phase 3 | Pending |
| VOICE-02 | Phase 3 | Pending |
| VOICE-03 | Phase 3 | Pending |
| VOICE-04 | Phase 3 | Pending |
| VOICE-05 | Phase 3 | Pending |
| VOICE-06 | Phase 3 | Pending |
| VOICE-07 | Phase 3 | Pending |
| VOICE-08 | Phase 3 | Pending |
| PARTNER-01 | Phase 4 | Pending |
| PARTNER-02 | Phase 4 | Pending |
| PARTNER-03 | Phase 4 | Pending |
| PARTNER-04 | Phase 4 | Pending |
| PARTNER-05 | Phase 4 | Pending |
| PARTNER-06 | Phase 4 | Pending |
| PARTNER-07 | Phase 4 | Pending |
| DASH-01 | Phase 5 | Pending |
| DASH-02 | Phase 5 | Pending |
| DASH-03 | Phase 5 | Pending |
| DASH-04 | Phase 5 | Pending |
| DASH-05 | Phase 5 | Pending |
| NOTIF-01 | Phase 6 | Pending |
| NOTIF-02 | Phase 6 | Pending |
| NOTIF-03 | Phase 6 | Pending |
| NOTIF-04 | Phase 6 | Pending |
| NOTIF-05 | Phase 6 | Pending |
| BRIEF-01 | Phase 6 | Pending |
| BRIEF-02 | Phase 6 | Pending |
| BRIEF-03 | Phase 6 | Pending |
| BRIEF-04 | Phase 6 | Pending |
| BRIEF-05 | Phase 6 | Pending |
| BRIEF-06 | Phase 6 | Pending |
| LOAD-01 | Phase 7 | Pending |
| LOAD-02 | Phase 7 | Pending |
| LOAD-03 | Phase 7 | Pending |
| LOAD-04 | Phase 7 | Pending |

**Coverage:**
- v1 requirements: 54 total
- Mapped to phases: 54
- Unmapped: 0 ✓

---
*Requirements defined: January 2025*
*Last updated: January 2025 after initial definition*
