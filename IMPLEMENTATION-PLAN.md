# HOO Implementation Plan

## Complete Phase-by-Phase Development Roadmap

**Project**: HOO - Household Operations Platform
**Target**: Dual-income couples (India-first, global expansion)
**Core Value**: Make invisible household mental load visible, shareable, and manageable
**Tagline**: "Run your home together"

---

## Progress Overview

| Phase | Name | Status | Progress |
|-------|------|--------|----------|
| 1 | Foundation & Auth | ○ Pending | 0/15 |
| 2 | Core Task System | ○ Pending | 0/18 |
| 3 | Voice Capture & AI | ○ Pending | 0/14 |
| 4 | Partner System | ○ Pending | 0/16 |
| 5 | Dashboard & Views | ○ Pending | 0/17 |
| 6 | Notifications & Briefings | ○ Pending | 0/15 |
| 7 | Calendar Integration | ○ Pending | 0/12 |
| 8 | Load Balance & Analytics | ○ Pending | 0/13 |
| 9 | Power Hour & Relations | ○ Pending | 0/14 |
| 10 | Polish & Beta | ○ Pending | 0/16 |

**Total Tasks**: 150
**Completed**: 0
**Remaining**: 150

---

# Phase 1: Foundation & Auth

**Goal**: Project setup, authentication, and core infrastructure
**Requirements Covered**: AUTH-01 to AUTH-05, INFRA-01 to INFRA-03

## 1.1 Project Setup

- [ ] Initialize React Native + Expo project
- [ ] Configure TypeScript with strict mode
- [ ] Set up Tailwind CSS / NativeWind
- [ ] Configure ESLint + Prettier
- [ ] Set up folder structure:
  ```
  src/
  ├── components/
  ├── screens/
  ├── services/
  ├── hooks/
  ├── store/
  ├── utils/
  ├── types/
  └── constants/
  ```

## 1.2 Backend Setup

- [ ] Initialize Supabase project
- [ ] Configure PostgreSQL database
- [ ] Set up Row Level Security (RLS) policies
- [ ] Create base API structure
- [ ] Configure environment variables (.env)

## 1.3 Authentication

- [ ] Create User table schema:
  ```sql
  users (
    id UUID PRIMARY KEY,
    email TEXT UNIQUE,
    name TEXT,
    avatar_url TEXT,
    household_id UUID,
    partner_id UUID,
    preferences JSONB,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
  )
  ```
- [ ] Implement email/password signup
- [ ] Implement email/password login
- [ ] Implement logout functionality
- [ ] Add email verification flow
- [ ] Implement password reset flow
- [ ] Add session persistence (AsyncStorage)
- [ ] Create auth context/provider

## 1.4 Navigation Shell

- [ ] Set up React Navigation
- [ ] Create auth stack (Login, Signup, ForgotPassword)
- [ ] Create main tab navigator shell
- [ ] Implement auth state routing

**Phase 1 Completion Criteria**:
- [ ] User can sign up with email/password
- [ ] User can log in and stay logged in
- [ ] User can log out
- [ ] User can reset password via email
- [ ] Session persists across app restart

---

# Phase 2: Core Task System

**Goal**: Complete task CRUD with assignment and status management
**Requirements Covered**: TASK-01 to TASK-12

## 2.1 Task Data Model

- [ ] Create Task table schema:
  ```sql
  tasks (
    id UUID PRIMARY KEY,
    household_id UUID REFERENCES households(id),
    title TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'pending',
    priority TEXT DEFAULT 'medium',
    category TEXT,
    assigned_to UUID REFERENCES users(id),
    created_by UUID REFERENCES users(id),
    due_date TIMESTAMP,
    due_time TIME,
    estimated_minutes INTEGER,
    actual_minutes INTEGER,
    context TEXT,
    recurring_pattern JSONB,
    completed_at TIMESTAMP,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
  )
  ```
- [ ] Set up RLS policies for tasks
- [ ] Create task categories enum

## 2.2 Task Service Layer

- [ ] Create task API service:
  - [ ] `createTask(task: TaskInput): Promise<Task>`
  - [ ] `getTasks(filters: TaskFilters): Promise<Task[]>`
  - [ ] `getTask(id: string): Promise<Task>`
  - [ ] `updateTask(id: string, updates: Partial<Task>): Promise<Task>`
  - [ ] `deleteTask(id: string): Promise<void>`
  - [ ] `completeTask(id: string, notes?: string): Promise<Task>`
- [ ] Add real-time subscription for task updates

## 2.3 Task UI Components

- [ ] TaskCard component (shows title, due date, assignee, priority)
- [ ] TaskList component (scrollable list with sections)
- [ ] TaskDetail screen (full task view with edit)
- [ ] TaskForm component (create/edit task)
- [ ] TaskQuickAdd component (minimal input, expandable)
- [ ] PriorityPicker component
- [ ] CategoryPicker component
- [ ] DueDatePicker component

## 2.4 Task Screens

- [ ] Tasks list screen with filters (Today, Upcoming, All)
- [ ] Task detail/edit screen
- [ ] Create task screen
- [ ] Swipe actions (complete, snooze, delete)

**Phase 2 Completion Criteria**:
- [ ] User can create a task with title
- [ ] User can add description, due date, priority
- [ ] User can view all tasks in a list
- [ ] User can mark task as complete
- [ ] User can edit existing tasks
- [ ] User can delete tasks
- [ ] Tasks persist across sessions

---

# Phase 3: Voice Capture & AI

**Goal**: Voice-first task capture with AI parsing
**Requirements Covered**: VOICE-01 to VOICE-06, AI-01 to AI-04

## 3.1 Voice Recording

- [ ] Set up expo-av for audio recording
- [ ] Create VoiceButton component (tap to record)
- [ ] Add recording indicator UI (animated)
- [ ] Implement audio file storage (temp)
- [ ] Add haptic feedback on start/stop

## 3.2 Speech-to-Text

- [ ] Integrate OpenAI Whisper API
- [ ] Create transcription service:
  - [ ] `transcribeAudio(audioUri: string): Promise<string>`
- [ ] Handle Indian English accents
- [ ] Support Hindi/Hinglish (post-MVP note)
- [ ] Add loading state during transcription

## 3.3 AI Task Parsing

- [ ] Create task parsing prompt template:
  ```
  Extract task details from: "{transcription}"

  Return JSON:
  {
    "title": "concise task title",
    "description": "additional context",
    "due_date": "ISO date if mentioned",
    "priority": "low|medium|high",
    "category": "logistics|sustenance|facilities|finance",
    "assignee_hint": "self|partner|either"
  }
  ```
- [ ] Integrate OpenAI GPT-4 API for parsing
- [ ] Create parseTaskFromText service
- [ ] Handle parsing errors gracefully
- [ ] Add confirmation UI before saving

## 3.4 Voice Capture Flow

- [ ] Voice capture modal/screen
- [ ] Show transcription result
- [ ] Show parsed task preview
- [ ] Allow user to edit before saving
- [ ] Quick save with single tap

**Phase 3 Completion Criteria**:
- [ ] User can tap mic button to record
- [ ] Voice is transcribed to text
- [ ] Text is parsed into task fields
- [ ] User can confirm/edit parsed task
- [ ] Task is saved to database
- [ ] Works with Indian English accents

---

# Phase 4: Partner System

**Goal**: Household creation, partner invitation, and task sharing
**Requirements Covered**: PARTNER-01 to PARTNER-08, HOUSEHOLD-01 to HOUSEHOLD-04

## 4.1 Household Data Model

- [ ] Create Household table:
  ```sql
  households (
    id UUID PRIMARY KEY,
    name TEXT,
    created_by UUID REFERENCES users(id),
    settings JSONB,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
  )
  ```
- [ ] Create Invitation table:
  ```sql
  invitations (
    id UUID PRIMARY KEY,
    household_id UUID REFERENCES households(id),
    inviter_id UUID REFERENCES users(id),
    email TEXT,
    phone TEXT,
    status TEXT DEFAULT 'pending',
    token TEXT UNIQUE,
    expires_at TIMESTAMP,
    created_at TIMESTAMP
  )
  ```
- [ ] Set up RLS policies

## 4.2 Household Service

- [ ] `createHousehold(name: string): Promise<Household>`
- [ ] `getHousehold(id: string): Promise<Household>`
- [ ] `updateHousehold(id: string, updates): Promise<Household>`
- [ ] `getHouseholdMembers(id: string): Promise<User[]>`

## 4.3 Invitation System

- [ ] `createInvitation(email: string): Promise<Invitation>`
- [ ] `sendInviteEmail(invitation: Invitation): Promise<void>`
- [ ] `sendInviteSMS(invitation: Invitation): Promise<void>`
- [ ] `acceptInvitation(token: string): Promise<void>`
- [ ] `declineInvitation(token: string): Promise<void>`
- [ ] Generate shareable invite link
- [ ] Generate QR code for invite

## 4.4 Partner UI

- [ ] Partner invitation screen
- [ ] Invite method selector (Email, SMS, QR, Link)
- [ ] Pending invitation status
- [ ] Partner profile view
- [ ] Household settings screen

## 4.5 Task Assignment

- [ ] AssigneePicker component
- [ ] Update task assignment logic
- [ ] Filter tasks by assignee
- [ ] "My Tasks" vs "Partner's Tasks" views

**Phase 4 Completion Criteria**:
- [ ] User can create a household
- [ ] User can invite partner via email
- [ ] User can invite partner via SMS
- [ ] User can share invite link
- [ ] Partner can accept invitation
- [ ] Partner joins same household
- [ ] Tasks can be assigned to either partner
- [ ] Both partners see shared tasks

---

# Phase 5: Dashboard & Views

**Goal**: Main dashboard with today view, quick actions, and task organization
**Requirements Covered**: DASH-01 to DASH-08, UI-01 to UI-06

## 5.1 Dashboard Components

- [ ] DashboardHeader (greeting, date, weather optional)
- [ ] QuickAddButton (floating action button)
- [ ] TodayTasks widget (priority tasks for today)
- [ ] PartnerStatus widget (partner's current tasks)
- [ ] UpcomingEvents widget (next 3 calendar items)
- [ ] HomeStatus indicator (Calm/Busy/Hectic)

## 5.2 Dashboard Screen

- [ ] Main dashboard layout
- [ ] Pull-to-refresh
- [ ] Real-time updates via subscription
- [ ] Empty states with helpful prompts
- [ ] Loading skeletons

## 5.3 Task Views

- [ ] Today view (due today + overdue)
- [ ] Upcoming view (next 7 days)
- [ ] All tasks view (filterable)
- [ ] Completed tasks view
- [ ] By Category view (4 departments)

## 5.4 Filtering & Sorting

- [ ] Filter by status (pending, completed)
- [ ] Filter by assignee (me, partner, all)
- [ ] Filter by category
- [ ] Filter by priority
- [ ] Sort by due date, priority, created date

## 5.5 Search

- [ ] Task search functionality
- [ ] Search by title, description
- [ ] Recent searches

**Phase 5 Completion Criteria**:
- [ ] Dashboard shows today's priorities
- [ ] Dashboard shows partner's tasks
- [ ] User can filter tasks by various criteria
- [ ] User can search tasks
- [ ] Views update in real-time
- [ ] Empty states guide user action

---

# Phase 6: Notifications & Briefings

**Goal**: Push notifications, task reminders, and shift-change briefings
**Requirements Covered**: NOTIF-01 to NOTIF-06, BRIEF-01 to BRIEF-05

## 6.1 Push Notification Setup

- [ ] Configure Firebase Cloud Messaging
- [ ] Request notification permissions
- [ ] Store device tokens in database
- [ ] Create notification service

## 6.2 Task Reminders

- [ ] Schedule reminder for due tasks
- [ ] Configure reminder timing (30min, 1hr, 1day before)
- [ ] Reminder preferences in settings
- [ ] Snooze functionality

## 6.3 Notification Types

- [ ] Task assigned to you
- [ ] Task completed by partner
- [ ] Task overdue
- [ ] Partner invited you
- [ ] Morning briefing ready
- [ ] Evening handoff ready

## 6.4 Morning Briefing

- [ ] Create briefing generation service
- [ ] Briefing content:
  - Today's tasks (yours)
  - Partner's tasks
  - Calendar events
  - Home status assessment
- [ ] Morning briefing screen
- [ ] Configurable briefing time
- [ ] Audio briefing option (TTS)

## 6.5 Evening Handoff

- [ ] Create handoff generation service
- [ ] Handoff content:
  - What partner accomplished today
  - What still needs attention
  - Partner's energy level
  - Suggested focus areas
- [ ] Evening handoff screen
- [ ] Trigger: time-based or geofence

**Phase 6 Completion Criteria**:
- [ ] User receives push notifications
- [ ] User gets task reminders before due
- [ ] User gets notified of partner actions
- [ ] Morning briefing summarizes the day
- [ ] Evening handoff shows partner's work
- [ ] Notifications are non-intrusive

---

# Phase 7: Calendar Integration

**Goal**: Sync external calendars and unified schedule view
**Requirements Covered**: CAL-01 to CAL-06

## 7.1 Calendar Data Model

- [ ] Create Event table:
  ```sql
  events (
    id UUID PRIMARY KEY,
    household_id UUID,
    title TEXT,
    description TEXT,
    start_time TIMESTAMP,
    end_time TIMESTAMP,
    location TEXT,
    attendees JSONB,
    source TEXT,
    external_id TEXT,
    user_id UUID,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
  )
  ```

## 7.2 Calendar Sync Service

- [ ] Google Calendar OAuth integration
- [ ] Microsoft Outlook OAuth integration
- [ ] Fetch events from external calendars
- [ ] Sync events to local database
- [ ] Handle sync conflicts
- [ ] Background sync scheduling

## 7.3 Calendar UI

- [ ] Calendar view (month view)
- [ ] Day view with events + tasks
- [ ] Week view
- [ ] Event detail view
- [ ] Quick event creation

## 7.4 Unified Schedule

- [ ] Merge tasks and events in timeline
- [ ] Conflict detection (overlapping events)
- [ ] Family calendar view (all members)

**Phase 7 Completion Criteria**:
- [ ] User can connect Google Calendar
- [ ] User can connect Outlook Calendar
- [ ] Events sync automatically
- [ ] Calendar shows tasks and events together
- [ ] Conflicts are highlighted
- [ ] Family view shows all schedules

---

# Phase 8: Load Balance & Analytics

**Goal**: Visualize task distribution and track equity
**Requirements Covered**: EQUITY-01 to EQUITY-05, ANALYTICS-01 to ANALYTICS-04

## 8.1 Load Tracking

- [ ] Track tasks completed per user
- [ ] Track time spent per user
- [ ] Track tasks by category per user
- [ ] Historical data aggregation

## 8.2 Balance Visualization

- [ ] LoadBalanceMeter component (50/50 gauge)
- [ ] Weekly contribution chart
- [ ] Category breakdown per partner
- [ ] Trend over time chart

## 8.3 Weekly Report

- [ ] Generate weekly summary data
- [ ] Weekly report screen:
  - Tasks completed (you vs partner)
  - Load balance percentage
  - Time saved estimate
  - Patterns noticed
  - Upcoming week preview
- [ ] Sunday evening notification

## 8.4 Insights

- [ ] Pattern detection (who does what)
- [ ] Suggestions for rebalancing
- [ ] Celebrate balanced weeks
- [ ] Gentle nudges for imbalance

**Phase 8 Completion Criteria**:
- [ ] User sees load balance visualization
- [ ] User sees who did what this week
- [ ] Weekly report summarizes household
- [ ] Insights suggest improvements
- [ ] Data is accurate and real-time

---

# Phase 9: Power Hour & Relations

**Goal**: Gamified task completion and relationship-protective features
**Requirements Covered**: POWER-01 to POWER-04, RELATIONS-01 to RELATIONS-05

## 9.1 Power Hour Mode

- [ ] Power Hour entry screen:
  - How much time? (15/30/60 min)
  - Focus area? (calls, errands, admin, mix)
- [ ] Power Hour active screen:
  - Countdown timer
  - Current task (large)
  - Context and quick actions
  - "Done" / "Skip" / "Break" buttons
  - Up next preview
- [ ] Task queue management
- [ ] Completion celebration
- [ ] Share results with partner

## 9.2 No-Nag System

- [ ] All reminders come from "HOO" not partner
- [ ] Neutral, professional tone
- [ ] No blame language
- [ ] Configurable reminder frequency

## 9.3 Wind-Down Mode

- [ ] Wind-down trigger (time or manual)
- [ ] Hide non-urgent tasks
- [ ] Silence notifications
- [ ] Calming UI theme
- [ ] "Tomorrow's first task" preview
- [ ] Both partners in wind-down = "Home Resting"

## 9.4 Connection Prompts (Optional)

- [ ] Conversation starter database
- [ ] Surface during low-stress moments
- [ ] Categories: appreciation, dreams, memories, fun
- [ ] Dismissible, not intrusive

**Phase 9 Completion Criteria**:
- [ ] User can start Power Hour session
- [ ] Tasks queue up during Power Hour
- [ ] Timer tracks session progress
- [ ] Celebration on completion
- [ ] Wind-down mode hides tasks
- [ ] Reminders never come from partner

---

# Phase 10: Polish & Beta

**Goal**: UI polish, bug fixes, performance, and beta testing
**Requirements Covered**: QUALITY-01 to QUALITY-10

## 10.1 UI Polish

- [ ] Consistent spacing and typography
- [ ] Smooth animations (react-native-reanimated)
- [ ] Loading states everywhere
- [ ] Error states with retry
- [ ] Empty states with guidance
- [ ] Haptic feedback on actions

## 10.2 Ollie & Opal Integration

- [ ] Add mascot illustrations to key screens
- [ ] Onboarding with mascot introduction
- [ ] Mascot reactions to achievements
- [ ] Mascot in empty states

## 10.3 Performance

- [ ] Optimize list rendering (FlashList)
- [ ] Image optimization
- [ ] Reduce bundle size
- [ ] Lazy load screens
- [ ] Cache API responses

## 10.4 Error Handling

- [ ] Global error boundary
- [ ] API error handling
- [ ] Offline mode detection
- [ ] Retry mechanisms
- [ ] Error reporting (Sentry)

## 10.5 Testing

- [ ] Unit tests for services
- [ ] Component tests
- [ ] E2E tests (Detox)
- [ ] Manual QA checklist

## 10.6 Beta Launch

- [ ] Internal testing (team)
- [ ] Private beta (10-20 households)
- [ ] Feedback collection mechanism
- [ ] Bug tracking and prioritization
- [ ] Iterate based on feedback

**Phase 10 Completion Criteria**:
- [ ] App feels polished and professional
- [ ] No critical bugs
- [ ] Performance is smooth
- [ ] Beta users can sign up
- [ ] Feedback is collected and actioned
- [ ] Ready for public launch

---

# Post-MVP Phases (Future)

## Phase 11: Email Forwarding
- [ ] Set up dedicated email domain (@hoo.ai)
- [ ] Email parsing service
- [ ] Extract dates, events, action items
- [ ] Auto-create tasks from emails

## Phase 12: Grocery & Shopping
- [ ] Grocery list feature
- [ ] Store mode with aisle optimization
- [ ] Receipt scanning
- [ ] Price tracking

## Phase 13: Predictive Features
- [ ] Predictive inventory (learn patterns)
- [ ] Suggested tasks
- [ ] Smart scheduling

## Phase 14: Bank Integration
- [ ] Plaid integration
- [ ] Expense tracking
- [ ] Budget alerts
- [ ] Subscription detection

## Phase 15: Advanced Features
- [ ] Geofenced task reminders
- [ ] Web app
- [ ] Tablet optimization
- [ ] Apple Watch app
- [ ] Alexa/Google Assistant skills

---

# Appendix A: Tech Stack Summary

| Layer | Technology |
|-------|------------|
| Mobile | React Native + Expo |
| UI | NativeWind (Tailwind) |
| State | Zustand or Redux Toolkit |
| Backend | Supabase |
| Database | PostgreSQL |
| Auth | Supabase Auth |
| Storage | Supabase Storage |
| Voice | OpenAI Whisper |
| AI | OpenAI GPT-4 |
| Notifications | Firebase Cloud Messaging |
| Analytics | Mixpanel or Amplitude |
| Errors | Sentry |

---

# Appendix B: API Endpoints

```
Authentication
POST   /auth/signup
POST   /auth/login
POST   /auth/logout
POST   /auth/forgot-password
POST   /auth/reset-password
GET    /auth/me

Households
POST   /households
GET    /households/:id
PUT    /households/:id
GET    /households/:id/members

Invitations
POST   /invitations
GET    /invitations/:token
POST   /invitations/:token/accept
POST   /invitations/:token/decline

Tasks
GET    /tasks
POST   /tasks
GET    /tasks/:id
PUT    /tasks/:id
DELETE /tasks/:id
POST   /tasks/:id/complete

Events
GET    /events
POST   /events
GET    /events/:id
PUT    /events/:id
DELETE /events/:id

Briefings
GET    /briefings/morning
GET    /briefings/evening

Analytics
GET    /analytics/load-balance
GET    /analytics/weekly-report
```

---

# Appendix C: Data Models

```typescript
interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  householdId?: string;
  partnerId?: string;
  preferences: UserPreferences;
  createdAt: Date;
  updatedAt: Date;
}

interface Household {
  id: string;
  name: string;
  createdBy: string;
  settings: HouseholdSettings;
  createdAt: Date;
  updatedAt: Date;
}

interface Task {
  id: string;
  householdId: string;
  title: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: 'logistics' | 'sustenance' | 'facilities' | 'finance';
  assignedTo?: string;
  createdBy: string;
  dueDate?: Date;
  dueTime?: string;
  estimatedMinutes?: number;
  actualMinutes?: number;
  context?: string;
  recurringPattern?: RecurringPattern;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

interface Event {
  id: string;
  householdId: string;
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  location?: string;
  attendees: string[];
  source: 'manual' | 'google' | 'outlook';
  externalId?: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}
```

---

# Appendix D: Key Screens

1. **Auth Screens**
   - Welcome/Landing
   - Sign Up
   - Log In
   - Forgot Password
   - Email Verification

2. **Onboarding Screens**
   - Partner Setup (Solo/Partner mode)
   - Quick Profile
   - Connection Setup (optional integrations)
   - First Capture

3. **Main Screens**
   - Dashboard (Home)
   - Tasks List
   - Calendar
   - Profile/Settings

4. **Task Screens**
   - Task Detail
   - Create/Edit Task
   - Voice Capture Modal

5. **Partner Screens**
   - Invite Partner
   - Partner Profile
   - Household Settings

6. **Briefing Screens**
   - Morning Briefing
   - Evening Handoff
   - Weekly Report

7. **Feature Screens**
   - Power Hour
   - Wind-Down Mode
   - Load Balance View

---

*Last Updated: January 2025*
*Version: 1.0*
